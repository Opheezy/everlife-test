/* Lux Curated config. Loaded before the unified bundle. */
(() => {
  "use strict";
  if (window.LUX_CURATED_CONFIG) return;

  window.LUX_SKIP_MODULES = [
    "Mod Menu Expanded 4.2.1 - Lux.js",
    "private island expansion.js",
  ];

  window.LUX_CURATED_CONFIG = {
    curated: true,
    matureContent: true,
    keepNativeDictator: true,
    adoptLuxHeritage: true,
    skipModdingTools: true,
    useExistingPrivateIslands: true,
    worldSimulationOnly: true,
    hideDictatorshipMenus: true,
    skippedModules: window.LUX_SKIP_MODULES.slice(),
  };

  window.__luxCuratedSkipped = window.LUX_SKIP_MODULES.slice();
})();
