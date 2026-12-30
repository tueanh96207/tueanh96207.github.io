(function () {
  const root = document.documentElement;
  const params = new URLSearchParams(window.location.search);
  const urlTheme = params.get('theme');
  let saved = null;
  try {
    saved = localStorage.getItem('theme');
  } catch (_) {}

  const currentTheme = (urlTheme === 'dark' || urlTheme === 'light') ? urlTheme : (saved === 'dark' ? 'dark' : 'light');

  if (currentTheme === 'dark') {
    root.setAttribute('data-theme', 'dark');
  } else {
    root.removeAttribute('data-theme');
  }
  try {
    localStorage.setItem('theme', currentTheme);
  } catch (_) {}

  const sunSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  const moonSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

  function syncInternalLinks(theme) {
    document.querySelectorAll('a[href]').forEach((a) => {
      const raw = a.getAttribute('href');
      if (!raw || raw.startsWith('http://') || raw.startsWith('https://') || raw.startsWith('#') || raw.startsWith('mailto:')) return;
      if (!raw.includes('.html')) return;
      const base = raw.split('?')[0].split('#')[0];
      const hash = raw.includes('#') ? '#' + raw.split('#')[1] : '';
      a.setAttribute('href', `${base}?theme=${theme}${hash}`);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('theme-toggle');
    const getTheme = () => (root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

    const updateUI = () => {
      const theme = getTheme();
      syncInternalLinks(theme);
      if (toggleBtn) {
        toggleBtn.innerHTML = theme === 'dark' ? `${sunSvg}<span>Light</span>` : `${moonSvg}<span>Dark</span>`;
        toggleBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      }
    };

    updateUI();

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const next = getTheme() === 'dark' ? 'light' : 'dark';
        if (next === 'dark') {
          root.setAttribute('data-theme', 'dark');
        } else {
          root.removeAttribute('data-theme');
        }
        try {
          localStorage.setItem('theme', next);
        } catch (_) {}
        updateUI();
      });
    }

    // Lightbox for evidence images
    const lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.innerHTML = '<img alt="Zoomed evidence" />';
    document.body.appendChild(lb);
    const lbImg = lb.querySelector('img');

    document.querySelectorAll('figure.evidence img').forEach((img) => {
      img.addEventListener('click', () => {
        lbImg.src = img.src;
        lbImg.alt = img.alt || '';
        lb.classList.add('open');
      });
    });

    lb.addEventListener('click', () => lb.classList.remove('open'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') lb.classList.remove('open');
    });

    // Subtle scroll-reveal
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll('.project-card, .section > .card, .grid-2 > .card');
    if (!prefersReduced && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            entry.target.style.transitionDelay = `${Math.min(idx * 50, 200)}ms`;
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });

      targets.forEach((el) => {
        el.classList.add('reveal');
        io.observe(el);
      });
    }
  });
})();
