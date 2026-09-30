// Booking form: sends to Netlify Forms without leaving the page.
// Without JavaScript the form still posts normally and Netlify shows its own thank-you page.
(function () {
  var form = document.querySelector('form[name="pieteikums"]');
  if (!form) return;

  var status = form.querySelector('.booking-status');
  var button = form.querySelector('.booking-submit');

  function show(message, kind) {
    status.textContent = message;
    status.className = 'booking-status is-' + kind;
    status.hidden = false;
    status.focus();
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    status.hidden = true;

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString()
    })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        form.reset();
        form.classList.add('is-sent');
        show(form.dataset.success, 'success');
        if (window.umami && typeof window.umami.track === 'function') {
          window.umami.track('pieteikums');
        }
      })
      .catch(function () {
        show(form.dataset.error, 'error');
      })
      .finally(function () {
        button.disabled = false;
        button.removeAttribute('aria-busy');
      });
  });
})();
