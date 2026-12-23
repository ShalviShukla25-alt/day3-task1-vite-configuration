import '@/style.css';
import { validateName } from '@/utils/validation.js';
import logoUrl from '@assets/vite-mark.svg';

const modeElement = document.querySelector('#mode');
const labelElement = document.querySelector('#app-label');
const form = document.querySelector('#name-form');
const input = document.querySelector('#name-input');
const feedback = document.querySelector('#feedback');

modeElement.textContent = __APP_MODE__;
labelElement.textContent = __APP_LABEL__;

// Demonstrate asset processing: Vite rewrites this imported asset URL for builds.
const logo = document.createElement('img');
logo.src = logoUrl;
logo.alt = 'Vite logo';
logo.className = 'logo';
document.querySelector('.eyebrow').prepend(logo);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const result = validateName(input.value);
  feedback.textContent = result.message;
  feedback.className = result.valid ? 'feedback success' : 'feedback error';
  if (result.valid) input.value = result.value;
});