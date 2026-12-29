/* Shared behaviour: reveal on scroll, and marking the active tab.
   No dependencies, no network calls. Safe to upload anywhere. */
(function () {
  // mark the current tab
  var here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.tabs a').forEach(function (a) {
    var target = (a.getAttribute('href') || '').toLowerCase();
    if (target === here) a.classList.add('on');
  });

  // reveal sections as they come into view
  var items = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window) || !items.length) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el, i) {
    el.style.transitionDelay = Math.min(i % 3, 2) * 70 + 'ms';
    io.observe(el);
  });
})();
