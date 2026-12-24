// Consent-gated Google Analytics and click-to-load YouTube embeds. Nothing third-party loads before a click.
(function () {
  var KEY = 'mm-consent';
  var banner = document.getElementById('consent');
  var id = banner && banner.getAttribute('data-ga');
  var loaded = false;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadAnalytics() {
    if (loaded || !id) return;
    loaded = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(s);
  }

  function removeCookies() {
    var domains = ['', location.hostname, '.' + location.hostname.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  if (banner) {
    var choice = read();
    if (choice === 'granted') loadAnalytics();
    else if (choice !== 'denied') banner.hidden = false;

    var settings = document.getElementById('consent-settings');
    var analytics = document.getElementById('consent-analytics');
    document.querySelectorAll('[data-consent-open]').forEach(function (b) {
      b.hidden = false;
      b.addEventListener('click', function () {
        analytics.checked = read() === 'granted';
        settings.showModal();
      });
    });
    settings.addEventListener('click', function (e) {
      if (e.target === settings || e.target.closest('[data-settings-close]')) settings.close();
    });
    document.querySelectorAll('[data-consent]').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-consent');
        if (v === 'save') v = analytics.checked ? 'granted' : 'denied';
        save(v);
        banner.hidden = true;
        settings.close();
        if (v === 'granted') return loadAnalytics();
        window['ga-disable-' + id] = true;
        removeCookies();
        if (loaded) location.reload();
      });
    });
  }

  // YouTube videos play on the page. Scrolled out of view, the player shrinks into the corner and keeps playing.
  // Links with a time mark jump to that second. Without JavaScript they all stay normal links.
  var YT = 'https://www.youtube-nocookie.com';
  var cur = null;
  var agreed = false; // the visitor has started a video below the Google notice on this page

  // Keep the corner player above the cookie box where the two would overlap (small screens).
  function place() {
    if (!cur) return;
    var r = banner && !banner.hidden && banner.getBoundingClientRect();
    var hit = r && r.right > innerWidth - Math.min(360, innerWidth * 0.62) - 24;
    cur.box.style.setProperty('--below', (hit ? innerHeight - r.top : 0) + 'px');
  }
  function mini(on) { cur.box.classList.toggle('mini', on); place(); }

  function stop() {
    if (!cur) return;
    var c = cur;
    cur = null;
    if (c.watch) c.watch.disconnect();
    c.box.remove();
    if (c.cover) c.cover.inert = false;
    if (c.card) { c.card.append.apply(c.card, c.stand.childNodes); c.stand.replaceWith(c.card); }
  }

  // slot: the frame the video belongs to, or null for the corner only.
  function open(id, slot, content) {
    stop();
    var box = document.createElement('div');
    box.className = 'yt-player';
    var x = document.createElement('button');
    x.type = 'button';
    x.className = 'yt-close';
    x.setAttribute('aria-label', 'Video schließen');
    x.textContent = '×';
    x.addEventListener('click', stop);
    box.append(content, x);
    cur = { id: id, box: box };
    (slot || document.body).appendChild(box);
    if (!slot) return mini(true);
    cur.cover = slot.querySelector('a.yt');
    if (cur.cover) cur.cover.inert = true;
    cur.watch = new IntersectionObserver(function (list) {
      if (cur && cur.box === box) mini(list[list.length - 1].intersectionRatio < 0.35);
    }, { rootMargin: '-64px 0px 0px', threshold: 0.35 });
    cur.watch.observe(slot);
  }

  function tell(msg) { cur.frame.contentWindow.postMessage(JSON.stringify(msg), YT); }
  function seek(t) { tell({ event: 'command', func: 'seekTo', args: [t, true] }); tell({ event: 'command', func: 'playVideo', args: [] }); }

  function play(id, start, slot) {
    agreed = true;
    if (cur && cur.id === id && cur.frame) {
      if (cur.ready) seek(start); else cur.start = start;
      return;
    }
    var f = document.createElement('iframe');
    f.src = YT + '/embed/' + id + '?autoplay=1&playsinline=1&enablejsapi=1&origin=' + encodeURIComponent(location.origin);
    f.title = 'YouTube-Video';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    f.allowFullscreen = true;
    open(id, slot, f);
    cur.frame = f;
    cur.start = start;
    f.addEventListener('load', function () { if (cur && cur.frame === f) tell({ event: 'listening', id: 1 }); });
  }

  // YouTube's own start parameter can leave the picture black, so jump once the video is running.
  window.addEventListener('message', function (e) {
    if (e.origin !== YT || !cur || !cur.frame || e.source !== cur.frame.contentWindow || cur.ready) return;
    var d;
    try { d = JSON.parse(e.data); } catch (err) { return; }
    if (!d.info || d.info.playerState !== 1) return;
    cur.ready = true;
    if (cur.start) seek(cur.start);
  });

  function cover(id, start) {
    var a = document.createElement('a');
    a.className = 'yt';
    a.href = 'https://www.youtube.com/watch?v=' + id + (start ? '&t=' + start + 's' : '');
    a.setAttribute('data-yt', id);
    a.setAttribute('data-start', start);
    a.setAttribute('aria-label', 'Video abspielen. Beim Abspielen werden Daten an Google übertragen.');
    a.innerHTML = '<img alt="" width="640" height="360"><span class="yt-note">Beim Abspielen werden Daten an Google übertragen.</span>';
    a.firstChild.onerror = function () { this.remove(); };
    a.firstChild.src = '/thumbs/yt/' + id + '.jpg';
    return a;
  }

  function slotOf(id) {
    var a = document.querySelector('.video > a[data-yt="' + id + '"]');
    return a && a.parentNode;
  }

  document.addEventListener('click', function (e) {
    place();
    var a = e.target.closest && e.target.closest('a[href*="youtube.com/watch"], a[href*="youtube.com/shorts/"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || !window.IntersectionObserver) return;
    var u = new URL(a.href);
    var id = u.searchParams.get('v') || u.pathname.split('/')[2] || '';
    if (!/^[\w-]{11}$/.test(id)) return;
    e.preventDefault();
    var start = parseInt(u.searchParams.get('t'), 10) || 0;
    if (a.classList.contains('video-card')) {
      stop();
      // An iframe must not sit inside a link, so a plain box stands in for the card while the video plays.
      var stand = document.createElement('div');
      stand.className = a.className + ' playing';
      stand.append.apply(stand, a.childNodes);
      a.replaceWith(stand);
      play(id, 0, stand.querySelector('.thumb'));
      cur.card = a;
      cur.stand = stand;
    } else if (a.hasAttribute('data-yt') || agreed) {
      play(id, start, slotOf(id));
    } else {
      // First video on this page: show the Google notice in the corner before anything loads.
      var c = cover(id, start);
      open(id, null, c);
      c.focus({ preventScroll: true });
    }
  });

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-spotify]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    var f = document.createElement('iframe');
    f.src = 'https://open.spotify.com/embed/episode/' + a.getAttribute('data-spotify');
    f.title = 'Podcast-Folge auf Spotify';
    f.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
    f.className = 'podcast-player';
    a.replaceWith(f);
    f.focus();
  });
})();
