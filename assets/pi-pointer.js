(() => {
  const marker = document.getElementById('pi-pointer');
  const eligible = window.matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');

  const hide = () => { marker.hidden = true; };

  document.addEventListener('pointermove', (event) => {
    if (!eligible.matches || event.pointerType !== 'mouse') {
      hide();
      return;
    }

    const horizontalOffset = event.clientX + 44 > window.innerWidth ? -44 : 16;
    const verticalOffset = event.clientY + 44 > window.innerHeight ? -44 : 16;
    marker.style.transform = `translate3d(${event.clientX + horizontalOffset}px, ${event.clientY + verticalOffset}px, 0)`;
    marker.hidden = false;
  }, { passive: true });

  document.documentElement.addEventListener('pointerleave', hide);
  window.addEventListener('blur', hide);
  eligible.addEventListener('change', hide);
})();
