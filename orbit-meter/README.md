# Orbit Meter

Watch the moon cross a luminous disk while the ring tracks its precise value.

Serve this folder and open `index.html`, or load its stylesheet and module. This registers only `<orbit-meter>`.

```html
<link rel="stylesheet" href="./styles.css">
<script type="module" src="./index.js"></script>
<orbit-meter label="Sync level" value="42"></orbit-meter>
```

Generate a local archive with `npm pack . --ignore-scripts` from this folder. In another project, install that file offline with `npm install --offline --ignore-scripts /path/to/brajesh31-dev-orbit-loom-ui-orbit-meter-1.0.0.tgz`. Import `@brajesh31-dev/orbit-loom-ui-orbit-meter` and `@brajesh31-dev/orbit-loom-ui-orbit-meter/styles.css` in a browser bundle, or serve their unchanged files directly. A local tarball does not imply a public npm release.

The native range supports arrow keys and Home/End. The optional initial value is bounded to 0–100.

Event: `loom-meter` with detail `{value: number}`. Reduced motion preserves the interaction without the decoration.

MIT © 2026 Brajesh Kumar.
