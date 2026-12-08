/* EALT class materials: static site, no build step, no dependencies. */
(function () {
  var CLASSES = window.CLASSES || [];
  var WA_URL = window.WA_URL || '';
  var PASSWORD = 'ealt2026';
  var STORE_KEY = 'ealt-open';
  var isOpen = false;

  var MARKS = { SAT: 'SA', EST: 'ES', ENGLISH: 'EN', BEGINNER: 'BE', EB2: 'EB', Q2EBS: 'Q2', AASTMT: 'AA' };
  var CHEV = '<svg class="lk-chev" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M10 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>';

  function mark(c) { return MARKS[c.id] || String(c.name || '').slice(0, 2).toUpperCase(); }
  function clean(n) { return String(n).replace(/^[^\p{L}\p{N}]+/u, ''); }
  function total(c) { return (c.sections || []).length + (c.files || []).length; }
  function byId(id) {
    for (var i = 0; i < CLASSES.length; i++) if (CLASSES[i].id === id) return CLASSES[i];
    return null;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  function pick(classId, name) {
    var klass = byId(classId);
    if (!klass) return null;
    var all = (klass.files || []).concat(klass.sections || []);
    for (var i = 0; i < all.length; i++) if (all[i].name === name) return { klass: klass, item: all[i] };
    return null;
  }

  var HIGHLIGHTS = [
    pick('EB2', 'Unit 4.4 - The Psychology of the Sale.pdf'),
    pick('EST', 'EST I - HS Literacy Test (March 2026).pdf'),
    pick('SAT', 'SAT Academic Text Practice 2 - Student.pdf'),
    pick('BEGINNER', 'Listening - Sara in Cairo.mp3'),
    pick('AASTMT', 'AASTMT R2 L4 Speaking Prep 1.pdf')
  ].filter(function (h) { return h !== null; });

  function brand() {
    return '<div class="brand">' +
      '<p class="brand-name">English Academy for Learning and Training (EALT)</p>' +
      '<p class="brand-teacher">Tharwat Alsamman</p>' +
      '</div>';
  }

  function gate(error) {
    return '<div class="card"><div class="gate">' +
      '<div class="gate-hero">' +
        '<img class="hero-photo" src="photos/academy-hero.jpg" alt="">' +
        brand() +
        '<h1 class="gate-title">Your class materials</h1>' +
        '<p class="gate-sub">Enter the password you got from your teacher, and you\'ll find every sheet and file for your class.</p>' +
      '</div>' +
      '<div class="gate-form">' +
        '<label class="gate-label" for="pw">Password</label>' +
        '<input id="pw" class="gate-input" type="password" autocomplete="off">' +
        '<button type="button" class="gate-btn" id="gate-btn">Enter</button>' +
        '<p class="gate-error" role="status" id="gate-error">' + esc(error || '') + '</p>' +
        '<p class="gate-help">Don\'t have the password? <a href="' + esc(WA_URL) + '">Message me on WhatsApp</a></p>' +
      '</div>' +
    '</div></div>';
  }

  function home() {
    var tiles = CLASSES.map(function (c) {
      return '<a class="lk1-tile" href="#/class/' + encodeURIComponent(c.id) + '">' +
        '<span class="lk1-ico" aria-hidden="true">' + esc(mark(c)) + '</span>' +
        '<span class="lk1-body">' +
          '<span class="lk1-name">' + esc(c.name) + '</span>' +
          (c.ar ? '<span class="lk1-ar">' + esc(c.ar) + '</span>' : '') +
        '</span>' +
        '<span class="lk1-meta">' + total(c) + ' items</span>' +
        CHEV +
      '</a>';
    }).join('');

    var latest = HIGHLIGHTS.map(function (h) {
      return '<li><a href="' + esc(h.item.url) + '">' +
        '<span class="lk1-file">' + esc(h.item.name) + '</span>' +
        '<span class="lk1-tag">' + esc(h.klass.name) + '</span></a></li>';
    }).join('');

    return '<div class="card"><div class="lk1-page">' +
      '<div class="lk1-hero">' +
        '<img class="hero-photo" src="photos/academy-hero.jpg" alt="">' +
        brand() +
        '<h1 class="lk1-title">All your class materials in one place</h1>' +
        '<p class="lk1-sub">Pick your class and you\'ll find the sheets, files and homework ready to open or download on your phone.</p>' +
      '</div>' +
      '<div class="lk1-sec"><h2 class="lk1-h2">Classes</h2><div class="lk1-tiles">' + tiles + '</div></div>' +
      (latest ? '<div class="lk1-sec"><h2 class="lk1-h2">Latest files</h2><ul class="lk1-list">' + latest + '</ul></div>' : '') +
      '<a class="lk1-wa" href="' + esc(WA_URL) + '">Ask about the courses on WhatsApp</a>' +
      '<p class="closing">Files are stored on Google Drive. Tap a file to open it on your phone.</p>' +
    '</div></div>';
  }

  function classPage(klass) {
    var sections = '';
    if ((klass.sections || []).length) {
      sections = '<div class="cls-sec"><h2 class="lk1-h2">Sections</h2><ul class="cls-list">' +
        klass.sections.map(function (item) {
          return '<li><a href="' + esc(item.url) + '"><span>' + esc(clean(item.name)) + '</span>' + CHEV + '</a></li>';
        }).join('') + '</ul></div>';
    }
    var files = '';
    if ((klass.files || []).length) {
      files = '<div class="cls-sec"><h2 class="lk1-h2">Files</h2><ul class="cls-list">' +
        klass.files.map(function (item) {
          return '<li><a href="' + esc(item.url) + '"><span>' + esc(clean(item.name)) + '</span>' + CHEV + '</a></li>';
        }).join('') + '</ul></div>';
    }
    return '<div class="card"><div class="cls">' +
      '<div class="cls-hero">' +
        '<img class="hero-photo" src="photos/academy-hero.jpg" alt="">' +
        '<a class="cls-back" href="#/">' + CHEV + 'All classes</a>' +
        '<h1 class="cls-title">' + esc(klass.name) + '</h1>' +
        (klass.ar ? '<p class="cls-ar">' + esc(klass.ar) + '</p>' : '') +
        '<p class="cls-meta">' + total(klass) + ' items</p>' +
      '</div>' +
      sections + files +
      '<a class="lk1-wa" href="' + esc(klass.url) + '">Open the whole folder on Drive</a>' +
      '<p class="cls-wa"><a href="' + esc(WA_URL) + '">Questions? Message me on WhatsApp</a></p>' +
      '<p class="closing">All files are on Google Drive.</p>' +
    '</div></div>';
  }

  function view() {
    var h = (location.hash || '').replace(/^#/, '');
    var m = h.match(/^\/class\/([^\/]+)$/);
    if (m) {
      var klass = byId(decodeURIComponent(m[1]));
      return klass ? classPage(klass) : home();
    }
    return home();
  }

  function render() {
    document.getElementById('root').innerHTML = view();
    window.scrollTo(0, 0);
  }

  function open() {
    isOpen = true;
    try { sessionStorage.setItem(STORE_KEY, '1'); } catch (e) {}
    render();
  }

  function showGate(error) {
    document.getElementById('root').innerHTML = gate(error);
    var input = document.getElementById('pw');
    var btn = document.getElementById('gate-btn');
    var err = document.getElementById('gate-error');
    function submit() {
      if (String(input.value || '').trim().toLowerCase() === PASSWORD) {
        open();
      } else {
        if (err) err.textContent = 'Wrong password. Try again.';
        if (input) input.select();
      }
    }
    if (btn) btn.addEventListener('click', submit);
    if (input) {
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
      input.addEventListener('input', function () { if (err) err.textContent = ''; });
      input.focus();
    }
    window.scrollTo(0, 0);
  }

  try { isOpen = sessionStorage.getItem(STORE_KEY) === '1'; } catch (e) {}
  if (isOpen) render(); else showGate('');
  window.addEventListener('hashchange', function () { if (isOpen) render(); else showGate(''); });
})();
