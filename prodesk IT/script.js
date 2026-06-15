// DOM elements
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('primaryNavigation');
const themeSwitcher = document.getElementById('themeSwitcher');
const siteHeader = document.getElementById('siteHeader');
const navLinks = document.querySelectorAll('.nav-list a');

// Mobile menu toggle
navToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close menu when clicking nav links
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (siteNav.classList.contains('is-open')) {
      siteNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
});

// Theme management
const setTheme = (theme) => {
  const isLight = theme === 'light';
  document.body.classList.toggle('light-theme', isLight);
  themeSwitcher.setAttribute('aria-pressed', String(isLight));
  themeSwitcher.textContent = isLight ? '☀️' : '🌙';
  themeSwitcher.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  localStorage.setItem('prodeskTheme', theme);
};

const loadTheme = () => {
  const saved = localStorage.getItem('prodeskTheme');
  const systemPreference = window.matchMedia('(prefers-color-scheme: light)').matches;
  const theme = saved || (systemPreference ? 'light' : 'dark');
  setTheme(theme);
};

const toggleTheme = () => {
  const current = document.body.classList.contains('light-theme') ? 'dark' : 'light';
  setTheme(current);
};

themeSwitcher.addEventListener('click', toggleTheme);
loadTheme();

// Header scroll effect
window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('scrolled', window.scrollY > 20);
});
