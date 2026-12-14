const controls = document.querySelector('[data-filters]');
if (controls) {
  const buttons = [...controls.querySelectorAll('button[data-filter]')];
  const entries = [...document.querySelectorAll('.timeline > article[data-category]')];
  const status = document.querySelector('[data-count]');
  controls.hidden = false;
  controls.addEventListener('click', (event) => {
    const picked = event.target.closest('button[data-filter]');
    if (!picked || !controls.contains(picked)) return;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button === picked));
    let visible = 0;
    for (const entry of entries) {
      entry.hidden = picked.dataset.filter !== 'all' && entry.dataset.category !== picked.dataset.filter;
      visible += Number(!entry.hidden);
    }
    if (status) status.textContent = visible === 1 ? '1 novedad visible.' : visible + ' novedades visibles.';
  });
}
