// Reader preferences apply to all articles and stay on this device.
const root = document.documentElement;
const sizes = [85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140];
let index = sizes.indexOf(100);
let face = 'serif';
try {
  const saved = JSON.parse(localStorage.getItem('journalReading') || '{}');
  if (sizes.includes(saved.size))
    index = sizes.indexOf(saved.size);
  if (saved.face === 'sans')
    face = 'sans';
}
catch { }
let raf = 0;
function fit() {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    // Only long inline expressions need a line of their own.
    const formulas = Array.from(document.querySelectorAll<HTMLElement>('.prose mjx-container:not([display])'));
    const needs = formulas.map(m => {
      const svg = m.querySelector('svg');
      const width = m.closest('p,li,td,blockquote,.prose')?.clientWidth || 0;
      return !!svg && width > 0 && svg.getBoundingClientRect().width > width - 3;
    });
    formulas.forEach((m, i) => {
      m.classList.toggle('inline-wide', needs[i]);
      if (needs[i])
        m.tabIndex = 0;
      else
        m.removeAttribute('tabindex');
    });
    document.querySelectorAll<HTMLElement>('.prose pre,.prose table,.prose mjx-container[display]').forEach(m => {
      if (m.scrollWidth > m.clientWidth + 1)
        m.tabIndex = 0;
      else
        m.removeAttribute('tabindex');
    });
  });
}
function apply(save = false) {
  root.dataset.face = face;
  root.style.setProperty('--reader-scale', String(sizes[index] / 100));
  document.querySelectorAll('.sizer output').forEach(el => el.textContent = sizes[index] + '%');
  document.querySelectorAll<HTMLButtonElement>('[data-step]').forEach(el => el.disabled = !sizes[index + Number(el.dataset.step)]);
  document.querySelectorAll<HTMLButtonElement>('button[data-face]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.face === face)));
  if (save)
    try {
      localStorage.setItem('journalReading', JSON.stringify({ size: sizes[index], face }));
    }
    catch { }
  if (save)
    window.dispatchEvent(new Event('resize'));
  fit();
}
function closeMenus(keep: Element | null = null) {
  document.querySelectorAll<HTMLDetailsElement>('details.read-menu[open]').forEach(d => {
    if (d !== keep)
      d.open = false;
  });
}
document.addEventListener('click', e => {
  if (!(e.target instanceof Element))
    return;
  const menu = e.target.closest('.read-menu');
  closeMenus(e.target.closest('a') ? null : menu);
  const b = e.target.closest('button');
  if (!b)
    return;
  if (b.dataset.layer) {
    const wrap = b.closest<HTMLElement>('.compression');
    if (!wrap)
      return;
    wrap.dataset.rank = b.dataset.layer;
    wrap.querySelectorAll('button').forEach(el => el.setAttribute('aria-pressed', String(el === b)));
    wrap.querySelector('.print')?.setAttribute('aria-label', 'A pavilion beside a lake, ' + b.textContent);
    return;
  }
  if (!menu)
    return;
  if (b.dataset.step)
    index = Math.max(0, Math.min(sizes.length - 1, index + Number(b.dataset.step)));
  else if (b.dataset.face)
    face = b.dataset.face;
  else if (b.hasAttribute('data-reset')) {
    face = 'serif';
    index = sizes.indexOf(100);
  }
  else
    return;
  apply(true);
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape')
    return;
  const open = document.querySelector('details.read-menu[open]');
  if (open) {
    closeMenus();
    open.querySelector('summary')?.focus();
  }
});
document.addEventListener('focusin', e => {
  if (e.target instanceof Element)
    closeMenus(e.target.closest('.read-menu'));
});
document.addEventListener('toggle', event => {
  const target = event.target;
  if (target instanceof HTMLDetailsElement && target.open && target.matches('.read-menu')) {
    const box = target.querySelector<HTMLElement>('.drop');
    const active = box?.querySelector<HTMLElement>('a.on,[aria-current="page"]');
    if (box && active)
      box.scrollTop += active.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientHeight / 2;
  }
  fit();
}, true);
window.addEventListener('resize', fit);
document.addEventListener('astro:after-swap', () => apply());
document.addEventListener('astro:page-load', () => { apply(); document.fonts.ready.then(fit); });
apply();
