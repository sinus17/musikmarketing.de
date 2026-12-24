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

    document.querySelectorAll('[data-consent-open]').forEach(function (b) {
      b.hidden = false;
      b.addEventListener('click', function () { banner.hidden = false; });
    });
    banner.querySelectorAll('[data-consent]').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-consent');
        save(v);
        banner.hidden = true;
        if (v === 'granted') return loadAnalytics();
        window['ga-disable-' + id] = true;
        removeCookies();
        if (loaded) location.reload();
      });
    });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-yt]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + a.getAttribute('data-yt') + '?autoplay=1' + (a.getAttribute('data-start') ? '&start=' + a.getAttribute('data-start') : '');
    f.title = 'YouTube-Video';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    f.allowFullscreen = true;
    f.className = 'yt';
    a.replaceWith(f);
  });

  // Every other link to a YouTube video opens a player on this page. Without JavaScript it stays a normal link.
  var dialog, frame, more;
  function player(href, id, start) {
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'yt-dialog';
      dialog.setAttribute('aria-label', 'Video');
      dialog.innerHTML = '<div class="yt-bar"><a target="_blank" rel="noopener noreferrer">Auf YouTube öffnen</a><button type="button">Schließen</button></div><div class="video"></div>';
      frame = dialog.querySelector('.video');
      more = dialog.querySelector('a');
      dialog.addEventListener('click', function (e) {
        if (e.target === dialog || e.target.closest('button')) dialog.close();
      });
      dialog.addEventListener('close', function () { frame.textContent = ''; });
      document.body.appendChild(dialog);
    }
    more.href = href;
    more.setAttribute('data-external', '');
    var a = document.createElement('a');
    a.className = 'yt';
    a.href = href;
    a.setAttribute('data-yt', id);
    if (start) a.setAttribute('data-start', start);
    a.setAttribute('aria-label', 'Video abspielen. Beim Abspielen werden Daten an Google übertragen.');
    a.innerHTML = '<img alt="" width="640" height="360"><span class="yt-note">Beim Abspielen werden Daten an Google übertragen.</span>';
    var img = a.firstChild;
    img.onerror = function () { img.remove(); };
    img.src = '/thumbs/yt/' + id + '.jpg';
    frame.replaceChildren(a);
    dialog.showModal();
    a.focus();
    return a;
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="youtube.com/watch"], a[href*="youtube.com/shorts/"]');
    if (!a || a.hasAttribute('data-yt') || a.hasAttribute('data-external') || e.metaKey || e.ctrlKey || e.shiftKey || !window.HTMLDialogElement) return;
    var u = new URL(a.href), q = u.searchParams, id = q.get('v') || u.pathname.split('/')[2] || '';
    if (!/^[\w-]{11}$/.test(id)) return;
    e.preventDefault();
    var play = player(a.href, id, parseInt(q.get('t'), 10) || 0);
    // The cards already show the Google notice, so one click is enough there.
    if (a.classList.contains('video-card')) play.click();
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
