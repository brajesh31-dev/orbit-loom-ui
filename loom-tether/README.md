# Tether Field

Stretch the cable, arm a constellation junction, and dock to transmit a signal along it.

Serve this folder and open `index.html`, or load its stylesheet and module. This registers only `<loom-tether>`.

```html
<link rel="stylesheet" href="./styles.css">
<script type="module" src="./index.js"></script>
<loom-tether></loom-tether>
```

Generate a local archive with `npm pack . --ignore-scripts` from this folder. In another project, install that file offline with `npm install --offline --ignore-scripts /path/to/brajesh31-dev-orbit-loom-ui-loom-tether-1.0.0.tgz`. Import `@brajesh31-dev/orbit-loom-ui-loom-tether` and `@brajesh31-dev/orbit-loom-ui-loom-tether/styles.css` in a browser bundle, or serve their unchanged files directly. A local tarball does not imply a public npm release.

Drag the carrier or use station buttons, or arrow keys then Enter on the handle. Cancel restores the prior route.

Event: `loom-tether` with detail `{outcome: 'linked' | 'miss', station: string | null, source: 'pointer' | 'keyboard-or-button'}`. Reduced motion preserves the interaction without the decoration.

MIT © 2026 Brajesh Kumar.
