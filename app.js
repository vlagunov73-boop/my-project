document.addEventListener('DOMContentLoaded', () => {
  const statusEl = document.getElementById('status');

  const hasAFRAME = !!window.AFRAME;
  const hasTHREE = !!window.THREE;
  const hasARjs = !!(
    window.ARjs ||
    (window.AFRAME && AFRAME.components && AFRAME.components['arjs'])
  );

  console.log('Шаг 1 — проверка загрузки библиотек: AFRAME=', hasAFRAME, ' THREE=', hasTHREE, ' AR.js=', hasARjs);
  statusEl.textContent = `AFRAME: ${hasAFRAME} | THREE: ${hasTHREE} | AR.js: ${hasARjs}`;
});
