/* article-page.js: shared behaviour for HOUSE603 editorial pages.
   Nav, reading progress, glass sheen, CTA modal, and certified Google CMP hook. */
(function () {
  "use strict";

  var y = document.getElementById('yr');
  if (y) y.textContent = new Date().getFullYear();

  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 40); };
    onScroll(); addEventListener('scroll', onScroll, { passive: true });
  }

  var menu = document.getElementById('menu'), burger = document.getElementById('burger');
  if (burger && menu) {
    burger.addEventListener('click', function () { menu.classList.toggle('open'); });
    menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') menu.classList.remove('open'); });
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: 0.05 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  }

  var prog = document.getElementById('prog');
  if (prog) {
    var setProg = function () {
      var d = document.documentElement, max = (d.scrollHeight - d.clientHeight) || 1;
      prog.style.transform = 'scaleX(' + (d.scrollTop / max) + ')';
    };
    setProg(); addEventListener('scroll', setProg, { passive: true });
  }

  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (fine && !reduce) {
    document.querySelectorAll('.glass').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  var modal = document.getElementById('ctaModal');
  if (modal) {
    var openM = function (e) { if (e) e.preventDefault(); modal.classList.add('open'); };
    var closeM = function () { modal.classList.remove('open'); };
    document.querySelectorAll('[data-cta]').forEach(function (b) { b.addEventListener('click', openM); });
    var mc = document.getElementById('modalClose'); if (mc) mc.addEventListener('click', closeM);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeM(); });
  }

  /* Google certified Privacy & Messaging (IAB TCF v2.2 / US States) queue ready */
  window.googlefc = window.googlefc || {};
  window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];

  /* Deterministic Google AdSense zone controller (ca-pub-9118555801196013).
     Auto Ads operates automatically via adsbygoogle.js once active.
     To pin manual units into [data-ad-zone] containers across all briefings,
     populate the 10-digit slot IDs below from Google AdSense -> Ads -> By ad unit. */
  var ADSENSE_CLIENT = 'ca-pub-9118555801196013';
  var ADSENSE_SLOTS = {
    'mid-article': '',
    'post-article': ''
  };
  document.querySelectorAll('.adslot[data-ad-zone]').forEach(function (box) {
    var zone = box.getAttribute('data-ad-zone');
    var slotId = ADSENSE_SLOTS[zone];
    if (!slotId) return;
    var lbl = document.createElement('span');
    lbl.className = 'ad-label';
    lbl.textContent = 'Advertisement';
    var ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.setAttribute('data-ad-client', ADSENSE_CLIENT);
    ins.setAttribute('data-ad-slot', slotId);
    if (zone === 'mid-article') {
      ins.setAttribute('data-ad-layout', 'in-article');
      ins.setAttribute('data-ad-format', 'fluid');
    } else {
      ins.setAttribute('data-ad-format', 'auto');
      ins.setAttribute('data-full-width-responsive', 'true');
    }
    box.appendChild(lbl);
    box.appendChild(ins);
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
  });
})();
