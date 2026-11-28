// The 20 Watt Club: small site script (no build step).
(function () {
  // Mobile nav
  var toggle = document.querySelector('[data-nav-toggle]');
  var menu = document.querySelector('[data-nav-menu]');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('hidden') === false;
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Active nav link
  var page = document.body.getAttribute('data-page');
  document.querySelectorAll('[data-nav]').forEach(function (a) {
    if (a.getAttribute('data-nav') === page) {
      a.setAttribute('aria-current', 'page');
      a.classList.add('text-ember');
    }
  });

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Incandescent flicker: every so often, dip a .flicker element for a beat
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var flickers = document.querySelectorAll('.flicker');
  if (!reduce && flickers.length) {
    (function loop() {
      setTimeout(function () {
        var el = flickers[Math.floor(Math.random() * flickers.length)];
        var dips = 1 + Math.floor(Math.random() * 3);
        (function dip(n) {
          if (!n) return;
          el.classList.add('is-dim');
          setTimeout(function () { el.classList.remove('is-dim'); setTimeout(function () { dip(n - 1); }, 70); }, 60 + Math.random() * 60);
        })(dips);
        loop();
      }, 2500 + Math.random() * 5000);
    })();
  }

  // Mock forms: nothing is sent anywhere yet
  document.querySelectorAll('form[data-mock]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = form.querySelector('[data-form-note]');
      if (note) {
        note.textContent = form.getAttribute('data-mock') || 'Thanks! This form is a preview and isn’t connected yet.';
        note.classList.remove('hidden');
      }
      form.reset();
    });
  });
})();
