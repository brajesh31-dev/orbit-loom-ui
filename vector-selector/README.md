# Vector Selector

Select a bearing on a sprung turret and shift its etched chart with a fine pointer.

Serve this folder and open `index.html`, or load its stylesheet and module. This registers only `<vector-selector>`.

```html
<link rel="stylesheet" href="./styles.css">
<script type="module" src="./index.js"></script>
<vector-selector label="Tether direction"></vector-selector>
```

Generate a local archive with `npm pack . --ignore-scripts` from this folder. In another project, install that file offline with `npm install --offline --ignore-scripts /path/to/brajesh31-dev-orbit-loom-ui-vector-selector-1.0.0.tgz`. Import `@brajesh31-dev/orbit-loom-ui-vector-selector` and `@brajesh31-dev/orbit-loom-ui-vector-selector/styles.css` in a browser bundle, or serve their unchanged files directly. A local tarball does not imply a public npm release.

Use arrow keys in the native radio group. Touch does not require parallax.

Event: `loom-vector` with detail `{value: 'inward' | 'steady' | 'outward'}`. Reduced motion preserves the interaction without the decoration.

MIT © 2026 Brajesh Kumar.
