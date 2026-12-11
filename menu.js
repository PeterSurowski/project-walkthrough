const modes = Array.from(document.querySelectorAll('[data-mode]'));
let selected = 0;

function selectMode(index, focus) {
  selected = index;
  modes.forEach((mode, i) => mode.classList.toggle('is-selected', i === selected));
  if (focus) modes[selected].focus();
}

modes.forEach((mode, index) => {
  mode.addEventListener('focus', () => selectMode(index, false));
  mode.addEventListener('mouseenter', () => selectMode(index, false));
});

document.addEventListener('keydown', (event) => {
  const active = document.activeElement;
  if (active !== document.body && !modes.includes(active)) return;

  if (['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(event.key)) {
    event.preventDefault();
    const direction = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1;
    selectMode((selected + direction + modes.length) % modes.length, true);
  } else if (event.key === 'Enter' && active === document.body) {
    event.preventDefault();
    modes[selected].click();
  }
});
