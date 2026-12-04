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

