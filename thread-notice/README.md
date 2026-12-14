# Thread Notice

Send a small carriage to the dock; dismiss the notice to retrieve it.

Serve this folder and open `index.html`, or load its stylesheet and module. This registers only `<thread-notice>`.

```html
<link rel="stylesheet" href="./styles.css">
<script type="module" src="./index.js"></script>
<thread-notice label="Secure thread" message="Thread secured."></thread-notice>
```

Generate a local archive with `npm pack . --ignore-scripts` from this folder. In another project, install that file offline with `npm install --offline --ignore-scripts /path/to/brajesh31-dev-orbit-loom-ui-thread-notice-1.0.0.tgz`. Import `@brajesh31-dev/orbit-loom-ui-thread-notice` and `@brajesh31-dev/orbit-loom-ui-thread-notice/styles.css` in a browser bundle, or serve their unchanged files directly. A local tarball does not imply a public npm release.

Use native buttons to open and dismiss. Dismissal returns focus to the trigger.

Event: `loom-notice` with detail `{open: boolean}`. Reduced motion preserves the interaction without the decoration.

MIT © 2026 Brajesh Kumar.
