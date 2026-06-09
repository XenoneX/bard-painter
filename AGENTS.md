# AGENTS.md

## Cursor Cloud specific instructions

### Overview

HTML5 Rooms Planner v2 is a **static** client-side floor-plan drawing widget (vanilla HTML/CSS/JS). There is no package manager, build step, backend, database, or automated test/lint suite in this repository.

### Running the app

1. Start a static HTTP server from the repo root (required — `file://` will break dynamic script and image loading):

   ```bash
   python3 -m http.server 8080
   ```

2. Open `http://localhost:8080/default.html` in a browser.

### Demo / smoke test

- Draw a room by clicking corner points on the canvas.
- Click **замкнуть контур** (close contour) to finish the polygon.
- Confirm the stats panel shows area (Площадь), perimeter (Периметр), wall lengths, and corner count (Углов).

### Lint and tests

No lint or test commands are defined in this repo. Verification is manual via the browser demo above.

### Key files

| Path | Purpose |
|------|---------|
| `default.html` | Demo entry point |
| `js/main.js` | Core widget (`paintInit`) |
| `js/tools.js` | Helpers and result accessors (required) |
| `js/overlay.js`, `js/drawsketch.js`, `js/infoblock-js.js` | Lazy-loaded UI modules |
| `css/bard-room-planner.css` | Styles |
| `img/` | Grid, cursors, scale assets |
