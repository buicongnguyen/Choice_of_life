import { installMobileGameSupport } from './mobile-game-support.mjs';
installMobileGameSupport({
  "menus": [
    ".title-actions",
    ".pause-modal",
    ".settings-grid"
  ],
  "controls": [
    ".touch-controls"
  ],
  "fullViewport": true,
  "classifyCanvasTaps": false
});
