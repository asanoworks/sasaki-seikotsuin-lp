(() => {
  const lineOnly = document.currentScript.hasAttribute('data-ga4-line-only');
  document.addEventListener('click', (event) => {
    const link = event.target instanceof Element && event.target.closest('a[href]');
    if (!link || typeof window.gtag !== 'function') return;

    if (link.protocol === 'https:' && link.hostname === 'lin.ee') {
      window.gtag('event', 'line_click', { send_to: 'G-R38P3J2NJJ' });
    } else if (!lineOnly && link.protocol === 'tel:') {
      window.gtag('event', 'tel_click', { send_to: 'G-R38P3J2NJJ' });
    }
  });
})();
