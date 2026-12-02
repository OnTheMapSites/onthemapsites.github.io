/* On The Map Sites: homepage interactions (hero demo, live builder, slider, timeline). */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IMG = function (id) { return 'https://images.unsplash.com/photo-' + id + '?w=900&h=700&q=65&auto=format&fit=crop'; };

  // Sample businesses (made up) used by the demos.
  var TRADES = {
    plumbing: { name: 'Copper Creek Plumbing', cat: 'Plumber', town: 'Little Rock, AR', query: 'plumber in little rock', phone: '(501) 555-0177',
      tag: 'Fast, honest plumbing with upfront prices.', cta: 'Book a visit', t: '#c2561f', t2: '#0f2747',
      img: IMG('1749532125405-70950966b0e5'), type: 'Home services (plumbing, cleaning, lawn…)',
      svc: [['Leak repair', 'from $89'], ['Water heaters', 'from $149'], ['Drain cleaning', 'from $99']] },
    lawn: { name: 'Green Ridge Lawn Care', cat: 'Lawn care service', town: 'Tulsa, OK', query: 'lawn care tulsa', phone: '(918) 555-0142',
      tag: 'Weekly mowing, edging and seasonal cleanups.', cta: 'Free quote', t: '#2f8a4b', t2: '#163d2a',
      img: IMG('1773427663260-8418a314f0ee'), type: 'Home services (plumbing, cleaning, lawn…)',
      svc: [['Weekly mowing', 'from $45'], ['Leaf cleanup', 'from $120'], ['Mulch & beds', 'from $180']] },
    bakery: { name: 'Bluebird Bakery & Café', cat: 'Bakery', town: 'Memphis, TN', query: 'bakery near me', phone: '(901) 555-0199',
      tag: 'Bread and pastries, baked fresh every morning.', cta: 'Order ahead', t: '#2b6cb0', t2: '#2b1d14',
      img: IMG('1793133350525-4035aab0d3df'), type: 'Restaurant, café or food truck',
      svc: [['Butter croissant', '$3.75'], ['Country sourdough', '$8.00'], ['Custom cakes', 'from $45']] },
    auto: { name: 'Riverside Auto Repair', cat: 'Auto repair shop', town: 'Dallas, TX', query: 'auto repair dallas', phone: '(214) 555-0163',
      tag: 'Honest repairs. Most jobs done the same day.', cta: 'Book service', t: '#cf3a2c', t2: '#1b1f27',
      img: IMG('1767681092416-bccf9410bda4'), type: 'Auto',
      svc: [['Oil change', 'from $49'], ['Brake service', 'from $149'], ['Check engine light', '$89']] },
    grooming: { name: 'Happy Tails Grooming', cat: 'Pet groomer', town: 'Conway, AR', query: 'dog groomer conway', phone: '(501) 555-0128',
      tag: 'Gentle grooming for dogs of every size.', cta: 'Book a groom', t: '#7c4fd0', t2: '#2a1a40',
      img: IMG('1772437883387-8076cf660c65'), type: 'Other',
      svc: [['Bath & brush', 'from $40'], ['Full groom', 'from $65'], ['Nail trim', '$15']] }
  };
  var ORDER = ['plumbing', 'lawn', 'bakery', 'auto', 'grooming'];

  // Warm the image cache so swaps don't flash.
  ORDER.forEach(function (k) { var i = new Image(); i.src = TRADES[k].img; });

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function slug(s) { return (s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '').slice(0, 26) || 'yourbusiness') + '.com'; }

  function siteHTML(d, name, town) {
    var svc = d.svc.map(function (s) {
      return '<div class="ms-svc"><i>✓</i><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div>';
    }).join('');
    return '<div class="ms-nav"><span class="ms-logo"><i></i><span data-f="name">' + esc(name) + '</span></span>' +
      '<span class="ms-links"><em></em><em></em><em></em></span><span class="ms-call">Call</span></div>' +
      '<div class="ms-hero" style="background-image:url(\'' + d.img + '\')"><div class="ms-hero-in">' +
      '<small data-f="town">' + esc(town) + '</small><h4 data-f="name">' + esc(name) + '</h4><p>' + esc(d.tag) + '</p>' +
      '<div class="ms-btns"><span class="ms-btn">Call now</span><span class="ms-btn ghost">' + esc(d.cta) + '</span></div></div></div>' +
      '<div class="ms-trust"><b>★★★★★</b><span>Local &amp; family owned in <span data-f="town2">' + esc(town) + '</span></span></div>' +
      '<div class="ms-sec">Popular services</div><div class="ms-services">' + svc + '</div>' +
      '<div class="ms-callbar">✆ Call ' + esc(d.phone) + '</div>';
  }

  function render(container, d, name, town, animate) {
    var ms = container.querySelector('.ms');
    var fresh = !ms;
    if (fresh) { ms = document.createElement('div'); ms.className = 'ms'; container.appendChild(ms); }
    var paint = function () {
      ms.style.setProperty('--t', d.t);
      ms.style.setProperty('--t2', d.t2);
      ms.innerHTML = siteHTML(d, name, town);
      if (!reduce) { ms.classList.remove('build'); void ms.offsetWidth; ms.classList.add('build'); }
      ms.classList.remove('swap');
    };
    if (fresh || !animate || reduce) { paint(); return; }
    ms.classList.add('swap');
    setTimeout(paint, 330);
  }

  // Only update text (used while typing, no flicker).
  function setText(container, name, town) {
    container.querySelectorAll('[data-f="name"]').forEach(function (el) { el.textContent = name; });
    container.querySelectorAll('[data-f="town"]').forEach(function (el) { el.textContent = town; });
    container.querySelectorAll('[data-f="town2"]').forEach(function (el) { el.textContent = town; });
  }

  /* ---------------- Hero: typed search + auto-building site ---------------- */
  var heroSites = document.querySelectorAll('.hero-stage [data-site]');
  var urlEl = document.querySelector('.hero-stage [data-f="domain"]');
  var searchEl = document.getElementById('search-text');
  var heroIdx = 0;

  function showHero(k, animate) {
    var d = TRADES[k];
    heroSites.forEach(function (c) { render(c, d, d.name, d.town, animate); });
    if (urlEl) urlEl.textContent = slug(d.name);
  }
  showHero(ORDER[0], false);

  if (searchEl && !reduce) {
    var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
    var typeTo = function (text) {
      return new Promise(function (res) {
        var i = 0;
        (function step() { searchEl.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(step, 55 + Math.random() * 45); else res(); })();
      });
    };
    var erase = function () {
      return new Promise(function (res) {
        (function step() { var t = searchEl.textContent; if (!t.length) return res(); searchEl.textContent = t.slice(0, -1); setTimeout(step, 22); })();
      });
    };
    var heroVisible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; }).observe(document.querySelector('.home-hero'));
    }
    (async function loop() {
      await wait(2600);
      while (true) {
        if (document.hidden || !heroVisible) { await wait(800); continue; }
        await erase();
        heroIdx = (heroIdx + 1) % ORDER.length;
        await wait(250);
        await typeTo(TRADES[ORDER[heroIdx]].query);
        await wait(380);
        showHero(ORDER[heroIdx], true);
        await wait(3600);
      }
    })();
  }

  /* ---------------- Live demo ---------------- */
  var form = document.getElementById('try-form');
  if (form) {
    var phoneSite = document.querySelector('#try-phone [data-site]');
    var listing = document.getElementById('try-listing');
    var stage = document.querySelector('.try-stage');
    var go = document.getElementById('try-go');
    var nameIn = document.getElementById('try-name');
    var townIn = document.getElementById('try-town');
    var current = null;

    var update = function (forceAnim) {
      var k = form.querySelector('input[name="trade"]:checked').value;
      var d = TRADES[k];
      var name = nameIn.value.trim() || 'Your Business';
      var town = townIn.value.trim() || 'Your City';
      if (k !== current || forceAnim) { render(phoneSite, d, name, town, current !== null); current = k; }
      else setText(phoneSite, name, town);
      listing.querySelector('[data-f="name"]').textContent = name;
      listing.querySelector('[data-f="cat"]').textContent = d.cat + ' · ' + town;
      stage.style.setProperty('--accent', d.t);
      var q = new URLSearchParams({ business: nameIn.value.trim(), type: d.type, town: townIn.value.trim() });
      go.href = 'contact.html?' + q.toString();
    };
    form.addEventListener('input', function (e) { update(e.target.name === 'trade'); });
    form.addEventListener('change', function (e) { if (e.target === townIn) update(false); });
    form.addEventListener('submit', function (e) { e.preventDefault(); location.href = go.href; });
    update(false);
  }

  /* ---------------- Before / after slider ---------------- */
  var cmp = document.getElementById('compare');
  var range = document.getElementById('compare-range');
  if (cmp && range) {
    var setPos = function (v) { cmp.style.setProperty('--pos', v + '%'); };
    range.addEventListener('input', function () { setPos(range.value); });
    setPos(range.value);
    if (!reduce && 'IntersectionObserver' in window) {
      var touched = false;
      range.addEventListener('pointerdown', function () { touched = true; });
      range.addEventListener('keydown', function () { touched = true; });
      var hint = new IntersectionObserver(function (e) {
        if (!e[0].isIntersecting) return;
        hint.disconnect();
        var keys = [[0, 50], [700, 78], [1500, 24], [2300, 50]], t0 = null;
        (function frame(ts) {
          if (touched) return;
          if (!t0) t0 = ts;
          var t = ts - t0 - 600; if (t < 0) return requestAnimationFrame(frame);
          for (var i = 1; i < keys.length; i++) {
            if (t <= keys[i][0]) {
              var a = keys[i - 1], b = keys[i], p = (t - a[0]) / (b[0] - a[0]);
              p = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
              var v = a[1] + (b[1] - a[1]) * p; range.value = v; setPos(v);
              return requestAnimationFrame(frame);
            }
          }
          range.value = 50; setPos(50);
        })(performance.now());
      }, { threshold: 0.6 });
      hint.observe(cmp);
    }
  }

  /* ---------------- Timeline progress ---------------- */
  var tl = document.getElementById('timeline');
  if (tl) {
    var steps = tl.querySelectorAll('.tl-step');
    var tick = function () {
      var r = tl.getBoundingClientRect(), vh = window.innerHeight;
      var p = Math.max(0, Math.min(1, (vh * 0.72 - r.top) / (r.height * 0.9)));
      tl.style.setProperty('--p', p.toFixed(3));
      steps.forEach(function (s, i) { s.classList.toggle('lit', p > 0 && p >= i / (steps.length - 1) - 0.02); });
    };
    window.addEventListener('scroll', tick, { passive: true });
    window.addEventListener('resize', tick);
    tick();
  }

  /* ---------------- Count-up numbers ---------------- */
  var nums = document.querySelectorAll('[data-count]');
  if (nums.length && 'IntersectionObserver' in window && !reduce) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        var el = e.target, end = +el.dataset.count, t0 = null;
        if (!end) return;
        (function f(ts) { if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / 1100); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); })(performance.now());
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { if (+n.dataset.count) n.textContent = '0'; cio.observe(n); });
  }

  /* ---------------- Gentle 3D tilt on sample cards ---------------- */
  if (!reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.tilt-group .work-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(900px) rotateY(' + (x * 7) + 'deg) rotateX(' + (-y * 7) + 'deg) translateY(-6px)';
      });
      card.addEventListener('pointerleave', function () { card.style.transform = ''; });
    });
  }
})();
