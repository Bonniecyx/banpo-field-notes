'use strict';

{
  const viewport = document.querySelector('.game-viewport');
  const stage = viewport.querySelector('.game-stage');
  const desktop = matchMedia('(min-width: 880px) and (orientation: landscape)');

  function fitStage() {
    if (!desktop.matches) {
      document.body.style.removeProperty('--stage-scale');
      return;
    }

    // Layout measurements stay in CSS pixels even when the stage is scaled.
    // The resize observer also catches later changes from images and fonts.
    const scale = Math.min(1, viewport.clientHeight / stage.scrollHeight);
    if (scale > 0) {
      document.body.style.setProperty('--stage-scale', String(scale));
    }
  }

  new ResizeObserver(fitStage).observe(stage);
  window.addEventListener('resize', fitStage);
  desktop.addEventListener('change', fitStage);
  fitStage();
}
