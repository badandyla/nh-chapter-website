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

/* Join form. Our own markup, posted into the chapter's Google Form.
   The post goes to a hidden iframe, because Google answers with an opaque
   cross-origin response that a page cannot read. So the browser does the
   submit the way a plain HTML form always has, and we swap in the thank you.
   The field names are the Google Form's own entry ids: changing a question
   in the form changes its id, and this stops working. */
(function () {
  var form = document.getElementById('joinform');
  if (!form) return;

  var FORM_ACTION = 'https://docs.google.com/forms/d/e/' +
    '1FAIpQLSfRFtMziCSh_KGdCyRrAocxLj_62L7MYUk2woQCqi70Rx6vVw/formResponse';

  form.setAttribute('action', FORM_ACTION);
  form.setAttribute('method', 'POST');
  form.setAttribute('target', 'jf-sink');

  var err = document.getElementById('jf-err');
  var done = document.getElementById('jf-done');
  var fallback = document.getElementById('jf-fallback');
  var button = document.getElementById('jf-send');

  form.addEventListener('submit', function (e) {
    var name = form.querySelector('#jf-name').value.trim();
    var email = form.querySelector('#jf-email').value.trim();
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailOk) {
      e.preventDefault();
      err.hidden = false;
      (name ? form.querySelector('#jf-email') : form.querySelector('#jf-name')).focus();
      return;
    }

    err.hidden = true;
    button.disabled = true;
    button.textContent = 'Sending';

    /* The submit itself proceeds into the hidden frame. We cannot read
       Google's answer, so the thank you is shown on a short delay and the
       email address stays on the page as the way through if it failed. */
    setTimeout(function () {
      form.hidden = true;
      done.hidden = false;
      if (fallback) {
        fallback.innerHTML = 'Nothing arrive? Write to us directly at ' +
          '<a class="inline" href="mailto:nghnewhampshire@gmail.com">nghnewhampshire@gmail.com</a>.';
      }
    }, 900);
  });
})();
