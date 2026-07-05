import { translations } from './translations.js';
import { clientLogos } from './clientLogos.js';

const STORAGE_KEY = '5w-lang';

export function initI18n() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const lang = saved === 'he' || saved === 'en' ? saved : 'en';
  applyLanguage(lang);

  document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.lang === 'he' ? 'he' : 'en';
      applyLanguage(current === 'he' ? 'en' : 'he');
    });
  });
}

function applyLanguage(lang) {
  const dict = translations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
  localStorage.setItem(STORAGE_KEY, lang);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  document.querySelectorAll('[data-lang-label]').forEach((el) => {
    el.textContent = lang === 'he' ? 'EN' : 'עב';
  });

  const clientGrid = document.getElementById('synergyClients');
  if (clientGrid) {
    clientGrid.innerHTML = clientLogos
      .map(
        (client) => `<div class="logo-tile group rounded-xl border border-zinc-800/40 bg-bone/[0.03] h-28 sm:h-32">
          <div class="w-full h-full flex items-center justify-center p-4 [&_img]:w-full [&_img]:h-full [&_img]:max-h-[70%] [&_img]:max-w-[85%] [&_img]:object-contain [&_img]:mx-auto">
            <img src="${client.src}" alt="${client[lang]}" title="${client[lang]}" class="logo-tile-img grayscale opacity-45 drop-shadow-[0_0_2px_rgba(240,240,240,0.4)] transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-[1.03] group-hover:drop-shadow-none" loading="lazy" />
          </div>
        </div>`
      )
      .join('');
  }
}
