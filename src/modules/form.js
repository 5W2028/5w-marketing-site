export function initForm() {
  const form = document.getElementById('intakeForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    success.classList.remove('hidden');
    success.classList.add('flex');
    form.reset();

    window.setTimeout(() => {
      success.classList.add('hidden');
      success.classList.remove('flex');
    }, 5000);
  });
}
