// Gallery lightbox: native <dialog>, arrows and Escape; links still work without JS.
(() => {
  const dlg = document.querySelector('.lightbox');
  const links = [...document.querySelectorAll('[data-lightbox]')];
  if (!dlg || !links.length || !dlg.showModal) return;
  const img = dlg.querySelector('img');
  let i = 0;
  const show = (n) => { i = (n + links.length) % links.length; img.src = links[i].href; img.alt = links[i].querySelector('img').alt; };
  links.forEach((a, n) => a.addEventListener('click', (e) => { e.preventDefault(); show(n); dlg.showModal(); }));
  dlg.querySelector('[data-close]').onclick = () => dlg.close();
  dlg.querySelector('[data-prev]').onclick = () => show(i - 1);
  dlg.querySelector('[data-next]').onclick = () => show(i + 1);
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target === img) dlg.close(); });
  dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
})();
