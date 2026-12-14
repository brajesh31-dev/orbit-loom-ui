# Tether Tabs

Aim the observatory’s sprung gimbal and bend its wire as you move between panels.

Serve this folder and open `index.html`, or load its stylesheet and module. This registers only `<tether-tabs>`.

```html
<link rel="stylesheet" href="./styles.css">
<script type="module" src="./index.js"></script>
<tether-tabs label="Station views"><section data-tab="Map"><p>Three relay nodes are in range.</p></section><section data-tab="Signal"><p>Signal is steady on band 5.</p></section><section data-tab="Log"><p>Last sync finished at 14:06 UTC.</p></section></tether-tabs>
```

Generate a local archive with `npm pack . --ignore-scripts` from this folder. In another project, install that file offline with `npm install --offline --ignore-scripts /path/to/brajesh31-dev-orbit-loom-ui-tether-tabs-1.0.0.tgz`. Import `@brajesh31-dev/orbit-loom-ui-tether-tabs` and `@brajesh31-dev/orbit-loom-ui-tether-tabs/styles.css` in a browser bundle, or serve their unchanged files directly. A local tarball does not imply a public npm release.

Use Left/Right, Home and End to move the tab stop and activate a panel.

Event: `loom-tab` with detail `{index: number, label: string}`. Reduced motion preserves the interaction without the decoration.

MIT © 2026 Brajesh Kumar.
