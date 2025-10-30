// Mobile drawer
(function () {
  const toggle = document.getElementById('navToggle');
  const drawer = document.getElementById('navDrawer');
  if (!toggle || !drawer) return;

  function closeDrawer() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
  }

  function openDrawer() {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
  }

  toggle.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('open');
    isOpen ? closeDrawer() : openDrawer();
  });

  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));
})();

// Smooth anchor scroll
(function () {
  function smoothScroll(event) {
    const anchor = event.currentTarget;
    const href = anchor.getAttribute('href') || '';
    if (!href.startsWith('#')) return;
    const el = document.querySelector(href);
    if (!el) return;
    event.preventDefault();
    const top = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top, behavior: 'smooth' });
  }
  document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', smoothScroll));
})();

// Dynamic year
(function () {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

// Copy to clipboard for contact items
(function () {
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const value = btn.getAttribute('data-copy');
    if (!value) return;
    navigator.clipboard.writeText(value).then(() => {
      const original = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = original; }, 1200);
    }).catch(() => {
      // swallow; copying may fail if not secure context
    });
  });
})();

// (Projects now static per user's specified list)


