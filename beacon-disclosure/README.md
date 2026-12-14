# Beacon Disclosure

Open a six-blade iris and light the lens to disclose station notes.

Serve this folder and open `index.html`, or load its stylesheet and module. This registers only `<beacon-disclosure>`.

```html
<link rel="stylesheet" href="./styles.css">
<script type="module" src="./index.js"></script>
<beacon-disclosure label="Station notes"><p>Loop 07 is clear for tether alignment.</p></beacon-disclosure>
```

Generate a local archive with `npm pack . --ignore-scripts` from this folder. In another project, install that file offline with `npm install --offline --ignore-scripts /path/to/brajesh31-dev-orbit-loom-ui-beacon-disclosure-1.0.0.tgz`. Import `@brajesh31-dev/orbit-loom-ui-beacon-disclosure` and `@brajesh31-dev/orbit-loom-ui-beacon-disclosure/styles.css` in a browser bundle, or serve their unchanged files directly. A local tarball does not imply a public npm release.

Use native summary activation. Add `open` to start open.

Event: `loom-beacon` with detail `{open: boolean}`. Reduced motion preserves the interaction without the decoration.

MIT © 2026 Brajesh Kumar.
