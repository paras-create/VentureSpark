document.addEventListener('DOMContentLoaded', function() {
  const textarea = document.getElementById('ideaInput');
  const charCount = document.getElementById('charCount');
  const charMin = document.getElementById('charMin');
  const validateBtn = document.getElementById('validateBtn');
  const MIN_CHARS = 20;

  // Character counter
  textarea.addEventListener('input', function() {
    const len = this.value.length;
    charCount.textContent = len;
    if (len >= MIN_CHARS) {
      validateBtn.disabled = false;
      validateBtn.classList.add('active');
      charMin.classList.remove('warning');
    } else {
      validateBtn.disabled = true;
      validateBtn.classList.remove('active');
      if (len > 0) charMin.classList.add('warning');
      else charMin.classList.remove('warning');
    }
  });

  // Example chips
  document.querySelectorAll('.example-chip').forEach(chip => {
    chip.addEventListener('click', function() {
      textarea.value = this.textContent.trim();
      textarea.dispatchEvent(new Event('input'));
      textarea.focus();
    });
  });

  // Validate button
  validateBtn.addEventListener('click', async function() {
    const idea = textarea.value.trim();
    if (idea.length < MIN_CHARS) return;
    window.submitIdea(idea);
  });
});
