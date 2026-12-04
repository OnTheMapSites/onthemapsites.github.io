/* On The Map Sites: small shared script (header shadow on scroll + scroll reveal). */
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  var items = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      // Reveal when on screen OR already scrolled past (fast scrolls and jump links skip the "on screen" moment).
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      var el = e.target;
      el.classList.add('in');
      io.unobserve(el);
      var d = parseFloat(getComputedStyle(el).getPropertyValue('--d')) || 0;
      setTimeout(function () { el.classList.add('done'); }, 900 + d * 1000);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el) { io.observe(el); });
  // Safety net: anything still hidden after the visitor has scrolled past it gets shown.
  var sweep = function () {
    var vh = window.innerHeight;
    items.forEach(function (el) {
      if (!el.classList.contains('in') && el.getBoundingClientRect().top < vh) { el.classList.add('in'); io.unobserve(el); }
    });
  };
  var busy = false; window.addEventListener('scroll', function () { if (busy) return; busy = true; setTimeout(function () { busy = false; sweep(); }, 100); }, { passive: true });
  window.addEventListener('load', sweep);
})();

/* A missing or wrong form field shakes and turns red (native validation), and clears as soon as it's edited. */
document.addEventListener('invalid', function (e) {
  var f = e.target; f.classList.remove('bad'); void f.offsetWidth; f.classList.add('bad'); f.setAttribute('aria-invalid', 'true');
}, true);
document.addEventListener('input', function (e) {
  var f = e.target; if (f.classList && f.classList.contains('bad')) { f.classList.remove('bad'); f.removeAttribute('aria-invalid'); }
}, true);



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
DisplaySettings.build(document.getElementById('dsp-btn'));
