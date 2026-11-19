const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  mainNav.classList.toggle('open', !isOpen);
});

document.querySelectorAll('.dropdown-trigger').forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    const mobile = window.matchMedia('(max-width: 1200px)').matches;
    if (!mobile) return;
    event.preventDefault();
    const parent = trigger.closest('.nav-dropdown');
    const willOpen = !parent.classList.contains('open');
    document.querySelectorAll('.nav-dropdown').forEach((item) => {
      item.classList.remove('open');
      item.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', 'false');
    });
    parent.classList.toggle('open', willOpen);
    trigger.setAttribute('aria-expanded', String(willOpen));
  });
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  mainNav?.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Open navigation');
});

function pageKey(url) {
  let path = url.pathname.replace(/\\/g, '/').replace(/\/index\.html$/i, '');
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  return path.toLowerCase();
}

function linkKey(href) {
  if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http')) return '';
  return pageKey(new URL(href, window.location.href));
}

const here = pageKey(new URL(window.location.href));

document.querySelectorAll('.main-nav a[href]').forEach((link) => {
  const key = linkKey(link.getAttribute('href'));
  if (key && key === here) {
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
  }
});

document.querySelectorAll('.nav-dropdown').forEach((drop) => {
  const active = [...drop.querySelectorAll('a[href]')].some((link) => {
    const key = linkKey(link.getAttribute('href'));
    return key && (here === key || here.startsWith(`${key}/`));
  });
  if (active) drop.querySelector('.dropdown-trigger')?.classList.add('active');
});

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

document.querySelectorAll('form[data-thank-you]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const from = encodeURIComponent(form.dataset.thankYou || 'enquiry');
    const sheet = document.querySelector('link[rel="stylesheet"][href*="styles.css"]');
    const prefix = (sheet?.getAttribute('href') || '').replace(/styles\.css.*$/, '');
    window.location.href = `${prefix}thank-you/index.html?from=${from}`;
  });
});

const thanksCopy = document.querySelector('[data-thanks-copy]');
if (thanksCopy) {
  const from = new URLSearchParams(window.location.search).get('from');
  const messages = {
    consultation: 'Your consultation request is noted in this demo. Connect the form to email or a CRM before launch so the team actually receives it.',
    contact: 'Your message is noted in this demo. Connect the contact form to email or a CRM before launch so the team actually receives it.',
    careers: 'Your application is noted in this demo. Connect the careers form before publishing live roles.',
    review: 'Your practice review request is noted in this demo. Connect the form before launch so the team can follow up.'
  };
  if (messages[from]) thanksCopy.textContent = messages[from];
}
