/* POP HR — small page helpers. Loaded with "defer" so it never blocks paint. */
(function () {
  var cfg = window.POPHR_CONFIG || {};

  // 0) Mobile menu: open/close, close on link tap, Escape, or widening the window
  var header = document.querySelector('.site-header');
  var toggle = header && header.querySelector('.nav-toggle');
  if (toggle) {
    var setOpen = function (open) {
      header.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', function () { setOpen(!header.classList.contains('nav-open')); });
    header.querySelectorAll('.site-nav a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('nav-open')) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (header.classList.contains('nav-open') && !header.contains(e.target)) setOpen(false);
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 980) setOpen(false); });
  }

  // 1) Point every "Book a Strategy Call" button at the booking link
  if (cfg.bookingUrl && cfg.bookingUrl.indexOf('YOUR-LINK') === -1) {
    document.querySelectorAll('[data-booking]').forEach(function (a) {
      a.href = cfg.bookingUrl;
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  // 2) Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // 3) Load the diagnostic only when needed (scrolled near, or a CTA clicked)
  var loading = null;
  function loadDiagnostic() {
    if (loading) return loading;
    loading = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'js/diagnostic.js' + (window.POPHR_V ? '?v=' + window.POPHR_V : '');
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.body.appendChild(s);
    });
    return loading;
  }

  var root = document.getElementById('diag-root');
  if (root && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) {
        io.disconnect();
        loadDiagnostic();
      }
    }, { rootMargin: '300px' });
    io.observe(root);
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-start-diagnostic]');
    if (!t) return;
    var isButton = t.tagName === 'BUTTON';
    loadDiagnostic().then(function () {
      if (window.POPHR_DIAGNOSTIC) window.POPHR_DIAGNOSTIC.start(isButton);
    });
  });

  // 4) Analytics: only after the visitor's first interaction
  if (cfg.analyticsId) {
    var fired = false;
    var loadAnalytics = function () {
      if (fired) return; fired = true;
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(cfg.analyticsId);
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', cfg.analyticsId);
    };
    ['scroll', 'pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
      window.addEventListener(ev, loadAnalytics, { once: true, passive: true });
    });
  }
})();
