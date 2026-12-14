# Phase Alignment

Compare two bearings, show the shortest signed angular deviation, and lock inside a chosen tolerance. The teal reference and brass observation needle point to physical angles; the highlighted arc spans only the error.

Serve the folder and open `index.html`, or load the module next to its stylesheet:

```html
<script type="module" src="./phase-alignment/index.js"></script>
<phase-alignment reference="45" observed="80" tolerance="6"></phase-alignment>
```

Initial `reference` and `observed` are integers from 0–359, and `tolerance` from 1–30 degrees. Defaults are 45, 80, and 6; non-numeric values fall back and out-of-range values clamp. At exactly 180° the signed deviation is −180°. Move either native range with arrows, Home, End, or pointer. Lock phase becomes available only once the measured deviation is within tolerance. Unlock restores editability. Reduced motion removes needle travel and latch pulses without affecting the readout or lock.

`loom-phase` fires on an input update; `loom-phase-lock` fires on successful lock and unlock. Both carry `{ reference, observed, deviation, aligned, locked }` and bubble through shadow boundaries. The local package is `@brajesh31-dev/orbit-loom-ui-phase-alignment`. A staged archive does not establish registry availability.

MIT © 2026 Brajesh Kumar.
