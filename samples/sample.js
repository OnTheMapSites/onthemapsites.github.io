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
  css.textContent = '.sample-toast{position:fixed;left:50%;bottom:88px;transform:translate(-50%,20px);background:#111;color:#fff;padding:12px 18px;border-radius:12px;font:600 15px/1.4 system-ui,sans-serif;max-width:min(92vw,440px);text-align:center;opacity:0;pointer-events:none;transition:.25s;z-index:99;box-shadow:0 12px 30px -10px rgba(0,0,0,.5)}.sample-toast.show{opacity:1;transform:translate(-50%,0)}'
    + '.js [data-rv]{opacity:0;transform:translateY(26px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0s)}'
    + '.js [data-rv="left"]{transform:translateX(-34px)}.js [data-rv="right"]{transform:translateX(34px)}.js [data-rv="zoom"]{transform:scale(.94)}'
    + '.js [data-rv].in{opacity:1;transform:none}'
    + '@media (prefers-reduced-motion:reduce){.js [data-rv]{opacity:1;transform:none;transition:none}}';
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
      if (!e.isIntersecting) return;
      if (e.target.hasAttribute('data-count')) countUp(e.target); else e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
  rv.forEach(function (el) { io.observe(el); });
  cn.forEach(function (el) { io.observe(el); });
})();
