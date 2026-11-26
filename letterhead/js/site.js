// Letterhead — small behaviours: mobile menu and the review request form.
(function () {
  var btn = document.getElementById('menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    var set = function (open) {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Close' : 'Menu';
    };
    btn.addEventListener('click', function () { set(!nav.classList.contains('open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  }

  // Review request form.
  // On Netlify the request is saved by Netlify Forms (see the form's data-netlify attribute).
  // Anywhere else, or if that fails, it opens the visitor's email app with the request filled in.
  var form = document.getElementById('review-form');
  if (form) {
    var show = function (id) {
      ['form-err', 'form-ok', 'form-msg'].forEach(function (x) { document.getElementById(x).hidden = x !== id; });
    };
    var byEmail = function () {
      var f = form.elements;
      var body = 'Name: ' + f.name.value.trim() + '\nBusiness: ' + f.firm.value.trim() + '\nWebsite: ' + f.website.value.trim() +
        '\nEmail: ' + f.email.value.trim() + '\n\n' + f.message.value.trim();
      window.location.href = 'mailto:' + form.getAttribute('data-to') + '?subject=' +
        encodeURIComponent('Website review: ' + f.website.value.trim()) + '&body=' + encodeURIComponent(body);
      show('form-msg');
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var ok = f.name.value.trim() && f.website.value.trim() && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim());
      if (!ok) { show('form-err'); return; }
      if (!window.fetch || location.protocol === 'file:') { byEmail(); return; }
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      }).then(function (res) {
        if (res.ok) { show('form-ok'); form.reset(); } else { byEmail(); }
      }).catch(byEmail);
    });
  }
})();
