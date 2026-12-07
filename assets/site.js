/* Prototype behaviour: mobile menu, finder deep links, step-nav highlight. No tracking, no storage. */
(function () {
  // Mobile menu
  var btn = document.querySelector('.menu'), nav = document.getElementById('mainnav');
  if (btn && nav) btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Course-Fit Finder: pass ?college= and ?q= from this page's address to the embedded finder
  var frame = document.getElementById('finder');
  if (frame) {
    var BASE = 'https://coursefit.ccpathways.org/?';
    var p = new URLSearchParams(location.search), q = new URLSearchParams({ embed: '1' });
    ['college', 'q'].forEach(function (k) { if (p.get(k)) q.set(k, p.get(k)); });
    frame.src = BASE + q.toString();
    q.delete('embed');
    var full = document.getElementById('finder-full');
    if (full) full.href = BASE + q.toString();
  }

  // Option A: highlight the current step in the sticky step nav
  var links = document.querySelectorAll('.stepnav a');
  if (links.length && 'IntersectionObserver' in window) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.remove('on'); a.removeAttribute('aria-current'); });
          var a = byId[e.target.id];
          if (a) { a.classList.add('on'); a.setAttribute('aria-current', 'step'); }
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }
})();
