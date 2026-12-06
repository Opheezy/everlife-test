// Keep the HUD presentation in step with the game's existing renderers.
(() => {
  const detail = document.getElementById('evlLifeAge');
  const timeline = document.getElementById('log');
  const statsPanel = document.getElementById('stats');
  if (!detail || !timeline || !statsPanel) return;

  const refresh = () => {
    const age = state.age;
    const year = state.birthYear + age;
    const text = Number.isFinite(year) ? `Age ${age} · ${year}` : '';
    if (detail.textContent !== text) detail.textContent = text;
  };

  const observer = new MutationObserver(refresh);
  observer.observe(timeline, { childList: true });
  observer.observe(statsPanel, { childList: true });
  refresh();
})();
