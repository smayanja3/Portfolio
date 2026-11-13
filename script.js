// Light / dark toggle. Opens dark by default and remembers the visitor's choice.
(function () {
  var root = document.getElementById('root');
  var btn = document.getElementById('theme-toggle');
  if (!root || !btn) return;

  function apply(mode) {
    root.classList.remove('t-dark', 't-light');
    root.classList.add('t-' + mode);
    btn.setAttribute('aria-label', mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', mode === 'dark' ? '#0E1217' : '#FAF6EC');
  }

  var saved = document.documentElement.dataset.theme;
  apply(saved === 'light' ? 'light' : 'dark');

  btn.addEventListener('click', function () {
    var next = root.classList.contains('t-dark') ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
})();
