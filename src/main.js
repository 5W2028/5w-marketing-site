import '@fontsource/frank-ruhl-libre/300.css';
import '@fontsource/frank-ruhl-libre/400.css';
import '@fontsource/frank-ruhl-libre/500.css';
import '@fontsource/frank-ruhl-libre/600.css';
import '@fontsource/frank-ruhl-libre/700.css';
import '@fontsource/frank-ruhl-libre/900.css';
import '@fontsource/heebo/300.css';
import '@fontsource/heebo/400.css';
import '@fontsource/heebo/500.css';
import '@fontsource/heebo/600.css';
import '@fontsource/heebo/700.css';
import '@fontsource/heebo/800.css';
import './style.css';
import { initI18n } from './modules/i18n.js';
import { initMotion } from './modules/motion.js';
import { initNav } from './modules/nav.js';
import { initAsterisk } from './modules/asterisk.js';
import { initForm } from './modules/form.js';
import { initCardGlow } from './modules/cardGlow.js';

document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initNav();
  initAsterisk();
  initForm();
  initCardGlow();
  initMotion();
});
