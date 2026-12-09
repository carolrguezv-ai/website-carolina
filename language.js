const language = document.querySelector('.language');
const trigger = language.querySelector('summary');

language.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'mouse') language.open = true;
});

language.addEventListener('pointerleave', (event) => {
  if (event.pointerType === 'mouse' && !language.contains(document.activeElement)) {
    language.open = false;
  }
});

language.addEventListener('focusout', (event) => {
  if (!language.contains(event.relatedTarget) && !language.matches(':hover')) {
    language.open = false;
  }
});

document.addEventListener('click', (event) => {
  if (!language.contains(event.target)) language.open = false;
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && language.open) {
    if (language.contains(document.activeElement)) trigger.focus();
    language.open = false;
  }
});
