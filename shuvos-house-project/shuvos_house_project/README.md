# Shuvo's House — Ghusuri, Kaliganj, Satkhira, Bangladesh

Interactive web project featuring a Three.js 3D homestead scene, 7-scene showcase & local photo/video previewer, Leaflet map for Ghusuri, Kaliganj, Satkhira (`22.4550° N, 89.0350° E`), and direct social/WhatsApp links.

## Project Structure
- `index.html` — Ready-to-open single-file version with all styles and scripts included.
- `css/styles.css` — Extracted custom CSS variables, glassmorphism effects, and responsive rules.
- `js/app.js` — Extracted Three.js 3D engine, 7-scene showcase & vault handlers, Leaflet map, and WhatsApp composer.
- `README.md` — Project overview and usage instructions.

## How to Run
1. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari).
2. For local development with modular files or server-hosted assets, run a simple local server in this folder:
   ```bash
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080`.
