// ============================================================
// Ubaid Ur Rehmaan Dar — portfolio behaviour (vanilla JS, ES module)
// Loaded with <script type="module" src="./main.js"></script>
// ============================================================

const nav = document.querySelector('#primary-nav');
const toggle = document.querySelector('.nav-toggle');
const navLinks = Array.from(document.querySelectorAll('.primary-nav a[href^="#"]'));
const yearEl = document.querySelector('#year');

/** Mobile menu: open / close + keep aria-expanded in sync. */
function setMenu(open) {
  if (!nav || !toggle) return;
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    setMenu(!nav.classList.contains('is-open'));
  });

  nav.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });
}

/** Highlight the navigation link of the section currently on screen. */
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter((section) => section instanceof Element);

if ('IntersectionObserver' in window && sections.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = `#${entry.target.id}`;
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === id);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach((section) => observer.observe(section));
}

/** Keep the footer year current. */
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

