/* Shared helper for the On The Map Sites sample designs.
   Sample sites are for made-up businesses, so calls and forms show a friendly note instead of doing anything. */
(function () {
  var toast = document.createElement('div');
  toast.className = 'sample-toast';
  toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
  var timer;
  function show(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('show'); }, 3800);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="tel:"], a[data-demo]');
    if (!a) return;
    e.preventDefault();
    show(a.getAttribute('data-demo') || 'This is a sample site, so the phone number isn\'t real. On your site, this button calls you.');
  });
  document.addEventListener('submit', function (e) {
    e.preventDefault();
    show('This is a sample site, so the form doesn\'t send. On your site, requests go straight to your email or phone.');
  });
  var css = document.createElement('style');
  css.textContent = '.sample-toast{position:fixed;left:50%;bottom:88px;transform:translate(-50%,20px);background:#111;color:#fff;padding:12px 18px;border-radius:12px;font:600 15px/1.4 system-ui,sans-serif;max-width:min(92vw,440px);text-align:center;opacity:0;pointer-events:none;transition:.25s;z-index:99;box-shadow:0 12px 30px -10px rgba(0,0,0,.5)}.sample-toast.show{opacity:1;transform:translate(-50%,0)}';
  document.head.appendChild(css);
})();
