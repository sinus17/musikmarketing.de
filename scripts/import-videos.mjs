// Writes src/data/videos.json (6 newest videos from the transcript headers) and downloads
// local YouTube thumbnails for them and for every embedded video. Needs network; not part of the build.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import sharp from 'sharp';

const root = new URL('..', import.meta.url);
const dir = new URL('../relaunch-2027/transcripts/', root);
const all = readdirSync(dir).filter((f) => f.endsWith('.txt')).map((f) => {
  const t = readFileSync(new URL(f, dir), 'utf8');
  const get = (k) => t.match(new RegExp(`^${k}: (.*)$`, 'm'))?.[1].trim() ?? '';
  const desc = (t.split(/^DESCRIPTION: /m)[1] ?? '').split(/^---$/m)[0].replace(/\s+/g, ' ').trim();
  const d = get('DATE');
  return {
    id: get('ID'),
    title: get('TITLE'),
    seconds: parseInt(get('DURATION')) || 0,
    description: desc.length > 160 ? desc.slice(0, desc.lastIndexOf(' ', 157)) + ' ...' : desc,
    date: `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6)}`,
  };
}).sort((a, b) => b.date.localeCompare(a.date));
const videos = all.slice(0, 6).map(({ seconds, ...v }) => v);
writeFileSync(new URL('src/data/videos.json', root), JSON.stringify(videos, null, 2) + '\n');
// Facts for the VideoObject data of embedded videos. Google wants the publish time with a time zone; only YouTube has it.
const metaFile = new URL('src/data/video-meta.json', root);
const known = existsSync(metaFile) ? JSON.parse(readFileSync(metaFile, 'utf8')) : {};
for (const v of all) {
  v.published = known[v.id]?.published;
  if (v.published) continue;
  const html = await (await fetch(`https://www.youtube.com/watch?v=${v.id}`)).text();
  v.published = html.match(/itemprop="uploadDate" content="([^"]+)"/)?.[1];
  if (!/T.*([+-]\d\d:\d\d|Z)$/.test(v.published ?? '')) throw new Error(`No publish time for ${v.id}`);
}
writeFileSync(metaFile, JSON.stringify(Object.fromEntries(all.map(({ id, ...v }) => [id, v])), null, 1) + '\n');

const ids = new Set(videos.map((v) => v.id));
const scan = [new URL('src/content/blog/', root), new URL('src/content/pages/', root), new URL('src/content/hubs/', root)];
for (const s of scan) for (const f of readdirSync(s))
  for (const m of readFileSync(new URL(f, s), 'utf8').matchAll(/(?:data-yt="|youtube\.com\/(?:watch\?v=|shorts\/))([\w-]{11})|\/thumbs\/yt\/([\w-]{11})\.jpg/g)) ids.add(m[1] ?? m[2]);

mkdirSync(new URL('public/thumbs/yt/', root), { recursive: true });
for (const id of ids) {
  const file = new URL(`public/thumbs/yt/${id}.jpg`, root);
  if (existsSync(file)) continue;
  let res = await fetch(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`);
  if (!res.ok) res = await fetch(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`);
  if (!res.ok) throw new Error(`No thumbnail for ${id}`);
  await sharp(Buffer.from(await res.arrayBuffer())).resize(640, 360, { fit: 'cover' }).jpeg({ quality: 80 }).toFile(file.pathname);
}
console.log(`${videos.length} videos, ${ids.size} thumbnails.`);
