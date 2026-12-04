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

  /* Display menu (Theme, Text size, Contrast, Motion), same component as the main site. */
  var dst = document.createElement('style'); dst.textContent = "/* Display settings menu (see display.js). Each site sets --dsp-bg, --dsp-ink, --dsp-line, --dsp-on, --dsp-on-ink. */\n.dsp-wrap{position:relative;display:inline-flex;align-items:center}\n.dsp-btn{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 12px;border-radius:8px;cursor:pointer;font:inherit;font-weight:700;font-size:14px;background:transparent;color:inherit;border:1px solid var(--dsp-line,rgb(0 0 0/.18));transition:transform 150ms ease-out,border-color .15s}\n.dsp-btn:active{transform:scale(.97)}\n.dsp-btn svg{flex:none}\n.dsp{position:absolute;right:0;top:calc(100% + 8px);z-index:200;width:min(300px,calc(100vw - 24px));background:var(--dsp-bg,#fff);color:var(--dsp-ink,#111);border:1px solid var(--dsp-line,rgb(0 0 0/.18));border-radius:10px;padding:14px 14px 10px;text-align:left;font-size:14px;line-height:1.3;font-weight:400;letter-spacing:normal;text-transform:none}\n.dsp[hidden]{display:none}\n.dsp-t{margin:0 0 10px;font-weight:800;font-size:15px}\n.dsp fieldset{border:0;margin:0 0 12px;padding:0;min-width:0}\n.dsp legend{font-weight:700;margin:0 0 6px;padding:0;font-size:13px}\n.dsp-seg{display:flex;border:1px solid var(--dsp-line,rgb(0 0 0/.18));border-radius:8px;overflow:hidden}\n.dsp-seg input{position:absolute;opacity:0;width:1px;height:1px;margin:0}\n.dsp-seg label{flex:1;display:grid;place-items:center;min-height:40px;padding:6px 4px;cursor:pointer;font-weight:600;font-size:13.5px;color:inherit}\n.dsp-seg input+label~label{border-left:1px solid var(--dsp-line,rgb(0 0 0/.18))}\n.dsp-seg input:checked+label{background:var(--dsp-on,#111);color:var(--dsp-on-ink,#fff)}\n.dsp-seg input:focus-visible+label{outline:2px solid var(--dsp-on,#111);outline-offset:-4px}\n.dsp-n{margin:0;font-size:12.5px;opacity:.75}\nhtml[data-text=\"1\"] body{zoom:1.125}\nhtml[data-text=\"2\"] body{zoom:1.25}\n.reduce-motion *,.reduce-motion *::before,.reduce-motion *::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;scroll-behavior:auto!important}\n.theme-switching *,.theme-switching *::before,.theme-switching *::after{transition:none!important}\n.sample-bar{position:relative;z-index:60}.sample-bar .smp-dsp{position:static;margin-left:6px;vertical-align:middle}.sample-bar .smp-dsp .dsp{left:50%;right:auto;transform:translateX(-50%);top:calc(100% + 4px)}.smp-dsp .dsp-btn{min-height:32px;padding:0 10px;font-size:13px;background:#fff;color:#5c4400;border-color:rgb(92 68 0/.35)}:root{--dsp-bg:var(--surface,#fff);--dsp-ink:var(--ink,var(--brown-t,var(--brown,#111)));--dsp-line:rgb(127 127 127/.4);--dsp-on:var(--ink,var(--brown-t,var(--brown,#111)));--dsp-on-ink:var(--surface,#fff)}.reduce-motion [data-rv]{opacity:1!important;transform:none!important}";
  document.head.appendChild(dst);
  if (brand) {
    var wrap = document.createElement('span'); wrap.className = 'dsp-wrap smp-dsp';
    wrap.innerHTML = '<button class="dsp-btn" id="dsp-btn" type="button" aria-label="Display settings"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg><span class="dsp-lbl">Display</span></button>';
    var bar = document.querySelector('.sample-bar');
    if (bar) { bar.appendChild(document.createTextNode(' ')); bar.appendChild(wrap); } else { (badge || brand).insertAdjacentElement('afterend', wrap); }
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
    + '@media (max-width:600px){header .wrap,#hdr .wrap{position:relative}.smp-badge{position:absolute;left:18px;bottom:-11px;margin:0;z-index:5;font-size:10px;padding:3px 6px;pointer-events:none}}'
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

/* Display settings menu shared by Joel's sites (2026-12-04): Theme (Auto/Light/Dark), Text size, Contrast, Motion.
   Saved in localStorage; applied on <html>: data-theme="light|dark", data-text="1|2", .hc, .reduce-motion.
   Usage: put HEAD_SNIPPET (below, as an inline <script> in <head>) on every page so nothing flashes, then
   DisplaySettings.build(buttonElement). The button must sit inside an element with class "dsp-wrap". */
(function () {
  var R = document.documentElement;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} }
  function apply() {
    R.classList.add('theme-switching');
    var t = get('theme'); if (t) R.setAttribute('data-theme', t); else R.removeAttribute('data-theme');
    var x = get('a11y-text'); if (x) R.setAttribute('data-text', x); else R.removeAttribute('data-text');
    R.classList.toggle('reduce-motion', get('a11y-motion') === 'reduce');
    R.classList.toggle('hc', get('a11y-contrast') === 'high');
    if (document.body) getComputedStyle(document.body).color;
    setTimeout(function () { R.classList.remove('theme-switching'); }, 1);
  }
  var GROUPS = [
    ['theme', 'Theme', [['', 'Auto'], ['light', 'Light'], ['dark', 'Dark']]],
    ['a11y-text', 'Text size', [['', 'Standard'], ['1', 'Large'], ['2', 'Larger']]],
    ['a11y-contrast', 'Contrast', [['', 'Standard'], ['high', 'High']]],
    ['a11y-motion', 'Motion', [['', 'Auto'], ['reduce', 'Reduce']]]
  ];
  function build(btn) {
    if (!btn) return;
    var p = document.createElement('div');
    p.className = 'dsp'; p.id = 'dsp'; p.hidden = true;
    p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Display settings');
    var h = '<p class="dsp-t">Display</p>';
    GROUPS.forEach(function (g) {
      h += '<fieldset><legend>' + g[1] + '</legend><div class="dsp-seg">';
      g[2].forEach(function (o) {
        var id = 'dsp-' + g[0] + '-' + (o[0] || 'auto');
        h += '<input type="radio" name="' + g[0] + '" id="' + id + '" value="' + o[0] + '"' +
             ((get(g[0]) || '') === o[0] ? ' checked' : '') + '><label for="' + id + '">' + o[1] + '</label>';
      });
      h += '</div></fieldset>';
    });
    h += '<p class="dsp-n">Auto follows your device settings.</p>';
    p.innerHTML = h;
    p.addEventListener('change', function (e) { set(e.target.name, e.target.value); apply(); });
    btn.parentNode.appendChild(p);
    btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'dsp');
    function open(o) {
      p.hidden = !o; btn.setAttribute('aria-expanded', o ? 'true' : 'false');
      if (o) { var c = p.querySelector('input:checked'); if (c) c.focus(); }
    }
    btn.addEventListener('click', function (e) { e.stopPropagation(); open(p.hidden); });
    document.addEventListener('click', function (e) { if (!p.hidden && !p.contains(e.target)) open(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !p.hidden) { open(false); btn.focus(); } });
  }
  window.DisplaySettings = { apply: apply, build: build };
})();
if (document.getElementById('dsp-btn')) DisplaySettings.build(document.getElementById('dsp-btn'));
