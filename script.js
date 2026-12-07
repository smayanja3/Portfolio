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
  apply(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  btn.addEventListener('click', function () {
    var next = root.classList.contains('t-dark') ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem('theme', next); } catch (e) { }
  });
})();

// Contact form: opens the visitor's email app with the message filled in.
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.company && form.company.value) return; // spam trap
    var subject = 'Portfolio: ' + form.topic.value + ' from ' + form.name.value;
    var body = form.message.value + '\n\n' + form.name.value + '\n' + form.email.value +
      (form.timeline.value && form.timeline.value !== 'Not applicable' ? '\nTimeline: ' + form.timeline.value : '');
    window.location.href = 'mailto:swabiramayanja3@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();

// Work page filters. work.html#live opens with "Live apps" selected.
(function () {
  var tabs = document.querySelectorAll('.tab[data-filter]');
  if (!tabs.length) return;
  var items = document.querySelectorAll('.filter-item');
  function select(filter) {
    tabs.forEach(function (t) { t.setAttribute('aria-pressed', t.dataset.filter === filter ? 'true' : 'false'); });
    items.forEach(function (el) {
      var cats = (el.dataset.cats || '').split(' ');
      el.hidden = !(filter === 'all' || cats.indexOf(filter) !== -1);
    });
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () { select(t.dataset.filter); });
  });
  var hash = location.hash.replace('#', '');
  var valid = Array.prototype.some.call(tabs, function (t) { return t.dataset.filter === hash; });
  select(valid ? hash : 'all');
})();
