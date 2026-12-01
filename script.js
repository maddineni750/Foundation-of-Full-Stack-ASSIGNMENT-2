const form = document.getElementById('fdForm');
const dobInput = document.getElementById('dob');
const panInput = document.getElementById('pan');

// Do not allow a future date of birth.
dobInput.max = new Date().toISOString().split('T')[0];

// Keep PAN input uppercase while the user types.
panInput.addEventListener('input', () => {
  panInput.value = panInput.value.toUpperCase();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  // The browser first checks all required fields and validation attributes.
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const applicantName = document.getElementById('fullName').value.trim();
  const amount = Number(document.getElementById('amount').value);
  const formattedAmount = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);

  // Demo submission state: show a browser popup and mark the form as submitted.
  window.alert(
    `Application submitted successfully!\n\n` +
    `Applicant: ${applicantName}\n` +
    `Deposit amount: ${formattedAmount}\n\n` +
    `Your demo application has been received. No real bank account or deposit was created.`
  );

  form.classList.add('is-submitted');
  const submitButton = form.querySelector('.btn-submit');
  submitButton.textContent = 'Submitted ✓';
  submitButton.disabled = true;
  submitButton.style.opacity = '0.75';
});

// Reset the visual submission state when Reset is selected.
form.addEventListener('reset', () => {
  window.setTimeout(() => {
    form.classList.remove('is-submitted');
    const submitButton = form.querySelector('.btn-submit');
    submitButton.innerHTML = 'Submit application <span aria-hidden="true">→</span>';
    submitButton.disabled = false;
    submitButton.style.opacity = '';
  }, 0);
});
