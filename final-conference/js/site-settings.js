/* =========================
   site-settings.js — Unified, stable
   ========================= */

(function () {
  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }
  function setAttr(selector, attr, val) {
    if (!val) return;
    $all(selector).forEach(el => { el[attr] = val; });
  }
  function setBg(el, url) {
    if (!el || !url) return;
    el.style.backgroundImage = "url('" + url + "')";
  }
  function normalize(u) { return u ? (u.startsWith('/') ? u : '/' + u.replace(/^\.?\//, '')) : null; }
  function isFaPage() {
    return document.documentElement.lang === 'fa' || location.pathname.includes('/fa/');
  }

  // One-time cached fetchers (with cache-busting)
  var _HEADERS_P, _SITE_P, _LINKS_P;
  function fetchJSON(url) {
    return fetch(url + (url.includes('?') ? '&' : '?') + 'v=' + Date.now(), { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : null))
      .catch(() => null);
  }
  function getHeaders() { return _HEADERS_P || (_HEADERS_P = fetchJSON('/assets/headers.json')); }
  function getSite()    { return _SITE_P    || (_SITE_P    = fetchJSON('/assets/site-settings.json')); }
  function getLinks()   { return _LINKS_P   || (_LINKS_P   = fetchJSON('/assets/links.json')); }

  /* ---------- 1) Logos / social / copyright ---------- */
  getSite().then(cfg => {
    if (!cfg) return;
    setAttr('img.header-logo', 'src', cfg.header_logo);
    setAttr('img.footer-logo', 'src', cfg.footer_logo);
    var mail = cfg.social && cfg.social.email;
    if (mail) {
      var mailEl = $('a.mail-link');
      if (mailEl) mailEl.href = 'mailto:' + mail;
    }
    if (cfg.copyright) {
      var c = $('.copyright-text');
      if (c) c.textContent = cfg.copyright;
    }
  });

  /* ---------- 2) Hero images (stable, no races) ---------- */

  // A) Keyed hero (e.g. abstracts): use data-hero-key and do NOT let generic loader touch it
  (function loadKeyedHero() {
    var hero = $('.page-hero.hero-bg[data-hero-key]');
    if (!hero) return;

    var key = hero.getAttribute('data-hero-key'); // e.g., "abstracts"
    var fa  = isFaPage();
    var cfgKey = fa ? ('hero_' + key + '_fa') : ('hero_' + key);
    var altKey = fa ? ('hero_' + key) : ('hero_' + key + '_fa'); // fallback to other lang if needed
    var LS_KEY = cfgKey + '_url';

    function apply(url) {
      url = normalize(url);
      if (url) setBg(hero, url);
    }

    // 1) Paint immediately from localStorage to avoid first-paint flash
    try {
      var cached = localStorage.getItem(LS_KEY);
      if (cached) apply(cached);
    } catch (_) {}

    // 2) Resolve from headers.json (primary), fallback site-settings.json (secondary)
    getHeaders().then(h => {
      var url = h && (h[cfgKey] || h[altKey]);
      if (url) {
        apply(url);
        try { localStorage.setItem(LS_KEY, normalize(url)); } catch (_) {}
        // Preload for next navigations
        var link = document.createElement('link');
        link.rel = 'preload'; link.as = 'image'; link.href = normalize(url);
        document.head.appendChild(link);
        return true;
      }
      return false;
    }).then(found => {
      if (found) return;
      return getSite().then(s => {
        var url = s && (s[cfgKey] || s[altKey]);
        apply(url);
        try { if (url) localStorage.setItem(LS_KEY, normalize(url)); } catch (_) {}
      });
    });
  })();

  // B) Generic hero (all other pages): map by page slug; skip if page is keyed
  (function loadGenericHero() {
    var hero = $('.page-hero.hero-bg');
    if (!hero) return;

    // If this page is handled by keyed loader, skip generic
    if (hero.hasAttribute('data-hero-key')) return;

    // Determine page slug
    var path = location.pathname.replace(/^\/*|\/*$/g, '').toLowerCase(); // trim slashes
    var segs = path.split('/');
    var last = (segs.pop() || '').replace(/\.html?$/, '') || 'index';
    var fa = isFaPage();

    // Map to header keys
   var map = {
  index: 'hero_home',
  home: 'hero_home',
  cfp: 'hero_cfp',
  faq: 'hero_faq',
  instructions: 'hero_instructions',
  programme: 'hero_programme',
  speakers: 'hero_speakers',
  register: 'hero_register'     // ➜ اضافه کن
};
    var baseKey = map[last] || 'hero_home';
    var cfgKey  = fa ? (baseKey + '_fa') : baseKey;
    var altKey  = fa ? baseKey : (baseKey + '_fa'); // if missing language-specific

    function apply(url) { setBg(hero, normalize(url)); }

    // headers.json first, then site-settings.json
    getHeaders().then(h => {
      var url = h && (h[cfgKey] || h[altKey]);
      if (url) { apply(url); return true; }
      return false;
    }).then(found => {
      if (found) return;
      return getSite().then(s => {
        var url = s && (s[cfgKey] || s[altKey]);
        if (url) apply(url);
      });
    });
  })();

  /* ---------- 3) Important links (BBB & Welcome Center) ---------- */
  getLinks().then(L => {
    if (!L) return;
    var b = $('#bbb-link'); if (b && L.bbb_link) b.href = L.bbb_link;
    var w = $('#welcome-center-link'); if (w && L.welcome_center) w.href = L.welcome_center;
  });

  /* ---------- 4) Defensive re-apply after full load (handles late CSS/JS) ---------- */
  function reapplyOnce() {
    var keyed = $('.page-hero.hero-bg[data-hero-key]');
    if (keyed) {
      var fa  = isFaPage();
      var key = keyed.getAttribute('data-hero-key');
      var cfgKey = fa ? ('hero_' + key + '_fa') : ('hero_' + key);
      try {
        var cached = localStorage.getItem(cfgKey + '_url');
        if (cached) setBg(keyed, normalize(cached));
      } catch (_) {}
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', reapplyOnce);
  } else {
    reapplyOnce();
  }
  window.addEventListener('load', function () {
    reapplyOnce();
    setTimeout(reapplyOnce, 300);
  });
})();
