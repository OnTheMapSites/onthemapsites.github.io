/* Shared helper for the On The Map Sites sample designs.
   Sample sites are for made-up businesses, so calls and forms show a friendly note instead of doing anything.
   Also adds scroll reveals ([data-rv]) and count-ups ([data-count]). */
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var toast = document.createElement('div');
  toast.className = 'sample-toast';
  toast.setAttribute('role', 'status');
  document.body.appendChild(toast);

  /* A "Sample site" badge beside the logo stays in the header the whole way down the page,
     so nobody mistakes the made-up business (or its reviews) for a real one. */
  var brand = document.querySelector('header .brand, header .logo, #hdr .logo, .brand, .logo');
  if (brand) {
    var badge = document.createElement('span');
    badge.className = 'smp-badge';
    badge.textContent = 'Sample site';
    brand.insertAdjacentElement('afterend', badge);
  }
  var timer;
  function show(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('show'); }, 4200);
  }
  window.sampleToast = show;
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="tel:"], a[data-demo], button[data-demo]');
    if (!a) return;
    e.preventDefault();
    show(a.getAttribute('data-demo') || 'This is a sample site, so the phone number isn\'t real. On your site, this button calls you.');
  });
  document.addEventListener('submit', function (e) {
    e.preventDefault();
    show('This is a sample site, so the form doesn\'t send. On your site, requests go straight to your email or phone.');
  });

  var css = document.createElement('style');
  css.textContent = '.sample-toast{position:fixed;left:50%;bottom:88px;transform:translate(-50%,20px);background:#111;color:#fff;padding:12px 18px;border-radius:12px;font:600 15px/1.4 system-ui,sans-serif;max-width:min(92vw,440px);text-align:center;opacity:0;pointer-events:none;transition:opacity .22s cubic-bezier(.2,.7,.2,1),transform .26s cubic-bezier(.34,1.56,.64,1);z-index:99;box-shadow:0 12px 30px -10px rgba(0,0,0,.5)}.sample-toast.show{opacity:1;transform:translate(-50%,0)}'
    + '.js [data-rv]{opacity:0;transform:translateY(26px);transition:opacity .55s cubic-bezier(.2,.7,.2,1),transform .65s cubic-bezier(.34,1.3,.64,1);transition-delay:var(--d,0s)}'
    + '.js [data-rv="left"]{transform:translateX(-34px)}.js [data-rv="right"]{transform:translateX(34px)}.js [data-rv="zoom"]{transform:scale(.97)}'
    + '@media (max-width:760px){.js [data-rv="left"],.js [data-rv="right"]{transform:translateY(26px)}}'
    + '.js [data-rv].in{opacity:1;transform:none}'
    + '@media (prefers-reduced-motion:reduce){.js [data-rv]{opacity:1;transform:none;transition:none}}'
    // Shared design-rule polish for every sample (On The Map Sites design rules, 2026-12-04)
    + 'body{overflow-x:clip}html{-webkit-tap-highlight-color:rgb(0 0 0 / .08)}'
    + 'h1,h2,h3{text-wrap:balance}p,li{text-wrap:pretty}[data-count]{font-variant-numeric:tabular-nums}'
    + 'a,button,summary,label{touch-action:manipulation}'
    // Joel's animation rules (2026-12-04): entrances from scale .97 + opacity 0; buttons press to .97 over 150ms ease-out;
    // a wrong or missing field shakes (0,-10,10,-6,6,-3,0px over 360ms) and turns red; animated accordions
    + ':root{interpolate-size:allow-keywords}'
    + '.smp-badge{flex:none;align-self:center;margin:0 auto 0 10px;font:700 11px/1 system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#5c4400;background:#fff3cd;border:1px solid rgb(92 68 0/.25);border-radius:6px;padding:5px 7px;white-space:nowrap}'
    + '.btn,button{transition:transform 150ms ease-out,background .2s,color .2s,border-color .2s,box-shadow .2s}'
    + 'button:not(:disabled):active,.btn:active{transform:scale(.97)!important}'
    + '.js [data-rv]:not(.in):not([data-rv="left"]):not([data-rv="right"]){transform:scale(.97)}'
    + '@keyframes smp-shake{0%,100%{transform:translateX(0)}16%{transform:translateX(-10px)}33%{transform:translateX(10px)}50%{transform:translateX(-6px)}66%{transform:translateX(6px)}83%{transform:translateX(-3px)}}'
    + '.smp-bad{animation:smp-shake 360ms ease-out;border-color:#c62828!important;outline:2px solid rgb(198 40 40 / .25)!important}'
    + 'details::details-content{height:0;overflow:clip;transition:height .25s ease-out,content-visibility .25s allow-discrete}details[open]::details-content{height:auto}'
    + '@media (prefers-reduced-motion:reduce){button:active,.btn:active{transform:none!important}.smp-bad{animation:none}details::details-content{transition:none}}';
  document.head.appendChild(css);
  document.addEventListener('invalid', function (e) {
    var f = e.target; f.classList.remove('smp-bad'); void f.offsetWidth; f.classList.add('smp-bad'); f.setAttribute('aria-invalid', 'true');
  }, true);
  document.addEventListener('input', function (e) {
    var f = e.target; if (f.classList && f.classList.contains('smp-bad')) { f.classList.remove('smp-bad'); f.removeAttribute('aria-invalid'); }
  }, true);

  // Count-ups: <span data-count="212">212</span> (decimals allowed, e.g. 4.8)
  function countUp(el) {
    var end = parseFloat(el.getAttribute('data-count')), dec = (el.getAttribute('data-count').split('.')[1] || '').length;
    if (reduce) { el.textContent = end.toFixed(dec); return; }
    var t0 = null, dur = 1400;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (end * e).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var rv = document.querySelectorAll('[data-rv]'), cn = document.querySelectorAll('[data-count]');
  if (!('IntersectionObserver' in window)) {
    rv.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      // also reveal things already scrolled past (fast scrolls / jump links)
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      if (e.target.hasAttribute('data-count')) countUp(e.target); else e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
  rv.forEach(function (el) { io.observe(el); });
  cn.forEach(function (el) { io.observe(el); });
  // safety net: show anything still hidden once it's on or above the screen
  var sweep = function () { var vh = innerHeight; rv.forEach(function (el) { if (!el.classList.contains('in') && el.getBoundingClientRect().top < vh) { el.classList.add('in'); io.unobserve(el); } }); };
  var busy = false; addEventListener('scroll', function () { if (busy) return; busy = true; setTimeout(function () { busy = false; sweep(); }, 100); }, { passive: true });
  addEventListener('load', sweep);
})();
