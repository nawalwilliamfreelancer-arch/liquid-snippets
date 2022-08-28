(() => {
  const pad = (n) => String(n).padStart(2, '0');

  document.querySelectorAll('[data-countdown]:not([data-ready])').forEach((el) => {
    el.dataset.ready = '1';
    const end = Number(el.dataset.countdown) * 1000;
    const out = el.querySelector('[data-countdown-time]');

    const tick = () => {
      const left = Math.max(0, end - Date.now());
      if (left === 0) {
        el.remove();
        return;
      }
      const s = Math.floor(left / 1000);
      const d = Math.floor(s / 86400);
      const h = Math.floor((s % 86400) / 3600);
      const m = Math.floor((s % 3600) / 60);
      out.textContent = (d ? `${d}d ` : '') + `${pad(h)}:${pad(m)}:${pad(s % 60)}`;
      setTimeout(tick, 1000);
    };
    tick();
  });
})();
