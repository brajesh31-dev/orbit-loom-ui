# Orbit Switch

Track a brass carrier against the rail, then snap the shutters open to expose current.

Serve this folder and open `index.html`, or load its stylesheet and module. This registers only `<orbit-switch>`.

```html
<link rel="stylesheet" href="./styles.css">
<script type="module" src="./index.js"></script>
<orbit-switch label="Tracking enabled"></orbit-switch>
```

Generate a local archive with `npm pack . --ignore-scripts` from this folder. In another project, install that file offline with `npm install --offline --ignore-scripts /path/to/brajesh31-dev-orbit-loom-ui-orbit-switch-1.0.0.tgz`. Import `@brajesh31-dev/orbit-loom-ui-orbit-switch` and `@brajesh31-dev/orbit-loom-ui-orbit-switch/styles.css` in a browser bundle, or serve their unchanged files directly. A local tarball does not imply a public npm release.

Use Space or Enter, or drag the lever. Cancellation preserves the last committed boolean.

Event: `loom-toggle` with detail `{checked: boolean}`. Reduced motion preserves the interaction without the decoration.

MIT © 2026 Brajesh Kumar.
