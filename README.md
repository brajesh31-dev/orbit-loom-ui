# Orbit Loom UI

Seven browser-native Observatory instruments with original graphite, brass, etched glass and constellation motion. Six traditional controls are registered by the compatible umbrella entry; the Tether Field remains an optional entry.

## Demo and installation

Visit the [GitHub Pages gallery](https://brajesh31-dev.github.io/Orbit-Loom-UI/), or serve this checkout with `python3 -m http.server 8080`. Each top-level component folder is a complete standalone demo and independent npm-format package with only its own styles and module. It has no runtime dependency on the umbrella or on other controls.

- [Orbit Switch](./orbit-switch/): `@brajesh31-dev/orbit-loom-ui-orbit-switch`
- [Vector Selector](./vector-selector/): `@brajesh31-dev/orbit-loom-ui-vector-selector`
- [Orbit Meter](./orbit-meter/): `@brajesh31-dev/orbit-loom-ui-orbit-meter`
- [Beacon Disclosure](./beacon-disclosure/): `@brajesh31-dev/orbit-loom-ui-beacon-disclosure`
- [Tether Tabs](./tether-tabs/): `@brajesh31-dev/orbit-loom-ui-tether-tabs`
- [Thread Notice](./thread-notice/): `@brajesh31-dev/orbit-loom-ui-thread-notice`
- [Tether Field](./loom-tether/): `@brajesh31-dev/orbit-loom-ui-loom-tether`

### Install one component from a local package

Run `npm run pack:components` to generate and verify seven separate tarballs in `component-dist/`. In your application, install only the tarball you need:

```sh
npm install --offline --ignore-scripts /path/to/brajesh31-dev-orbit-loom-ui-orbit-switch-1.0.0.tgz
```

In a bundler, `import "@brajesh31-dev/orbit-loom-ui-orbit-switch"` and import `@brajesh31-dev/orbit-loom-ui-orbit-switch/styles.css`. For unbundled use, serve an individual folder and use its `index.js` and `styles.css`. No CDN, font package, build-time or shared runtime dependency is needed. A local tarball does not imply npmjs.com publication. See [distribution](docs/distribution.md) for routes and verification.

### Keep using the umbrella

The original npm exports `orbit-loom-ui`, `orbit-loom-ui/styles.css` and `orbit-loom-ui/tether` retain their behavior. Individual umbrella imports such as `orbit-loom-ui/orbit-switch` are optional, but still install the umbrella. The canonical browser entries are `orbit-loom.js`, `styles.css`, and `loom-tether/index.js`.

## Checks and documentation

- `npm run check`: source syntax, packaging structure, and unit tests
- `npm run pack:components`: build checksummed per-component archives and verify each with its own offline install and registry
- `npm run test:browser`: Observatory gallery browser fixture
- `npm run test:components:browser`: verify all seven isolated browser routes and compatibility aliases after `npm run build:pages`
- [Component API](docs/components.md) · [Material mechanics](docs/materials.md) · [Accessibility](docs/accessibility.md) · [Distribution](docs/distribution.md)

MIT © 2026 Brajesh Kumar. Original implementation and vector artwork.
