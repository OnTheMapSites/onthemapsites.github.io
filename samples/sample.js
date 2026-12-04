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
    + '.js [data-rv="left"]{transform:translateX(-34px)}.js [data-rv="right"]{transform:translateX(34px)}.js [data-rv="zoom"]{transform:scale(.94)}'
    + '@media (max-width:760px){.js [data-rv="left"],.js [data-rv="right"]{transform:translateY(26px)}}'
    + '.js [data-rv].in{opacity:1;transform:none}'
    + '@media (prefers-reduced-motion:reduce){.js [data-rv]{opacity:1;transform:none;transition:none}}'
    // Shared design-rule polish for every sample (On The Map Sites design rules, 2026-12-04)
    + 'body{overflow-x:clip}html{-webkit-tap-highlight-color:rgb(0 0 0 / .08)}'
    + 'h1,h2,h3{text-wrap:balance}p,li{text-wrap:pretty}[data-count]{font-variant-numeric:tabular-nums}'
    + 'a,button,summary,label{touch-action:manipulation}'
    // Visible layer: buttons sit on a solid base and press into it (squash), stretch on hover, cards swing in on an arc
    + '.btn{box-shadow:0 4px 0 rgb(0 0 0 / .24),0 12px 20px -12px rgb(0 0 0 / .45);transition:transform .26s cubic-bezier(.34,1.56,.64,1),box-shadow .2s,background .2s,color .2s}'
    + '@keyframes smp-boing{0%{transform:translateY(0) scale(1)}30%{transform:translateY(-3px) scale(1.06,.93)}55%{transform:translateY(-2px) scale(.98,1.04)}100%{transform:translateY(-2px) scale(1)}}'
    + '@media (hover:hover){.btn:hover{animation:smp-boing .45s cubic-bezier(.2,.7,.2,1) both;box-shadow:0 6px 0 rgb(0 0 0 / .24),0 16px 24px -12px rgb(0 0 0 / .45)}}'
    + 'button:not(:disabled):active{transform:scale(.96,.94)!important;transition-duration:.08s!important}'
    + '.btn:active{animation:none!important;transform:translateY(3px) scale(1.04,.92)!important;box-shadow:0 1px 0 rgb(0 0 0 / .24)!important;transition-duration:.07s!important}'
    + '.js [data-rv]:not(.in):not([data-rv="left"]):not([data-rv="right"]):not([data-rv="zoom"]){transform:translateY(30px) rotate(-1.5deg);transform-origin:0 100%}'
    + '@media (prefers-reduced-motion:reduce){button:active,.btn:active{transform:none!important}.btn:hover{animation:none!important}}';
  document.head.appendChild(css);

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
