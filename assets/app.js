
(() => {
  const btn = document.querySelector('[data-burger]');
  const panel = document.querySelector('[data-mobile]');
  if(!btn || !panel) return;
  btn.addEventListener('click', () => {
    const on = panel.classList.toggle('show');
    btn.setAttribute('aria-expanded', String(on));
  });
})();
