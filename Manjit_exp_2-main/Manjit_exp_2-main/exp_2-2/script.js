// First textarea
const textarea1 = document.getElementById('myTextarea');
const charCount1 = document.getElementById('charCount');

textarea1.addEventListener('input', () => {
  charCount1.textContent = textarea1.value.length;
});

// Second textarea
const textarea2 = document.getElementById('myTextarea2');
const charCount2 = document.getElementById('charCount2');

textarea2.addEventListener('input', () => {
  charCount2.textContent = textarea2.value.length;
});