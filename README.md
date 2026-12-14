# Orbit Loom UI

![A brass and teal observatory dial with paired bearings](docs/orbit-banner.svg)

[![Live observatory](https://img.shields.io/badge/Demo-Live%20observatory-237a83)](https://brajesh31-dev.github.io/orbit-loom-ui/) [![GitHub Release v1.4.0](https://img.shields.io/badge/Release-v1.4.0-64455e)](https://github.com/brajesh31-dev/orbit-loom-ui/releases/tag/v1.4.0) [![GitHub Packages](https://img.shields.io/badge/GitHub%20Packages-8%20standalone-233e5d)](https://github.com/brajesh31-dev/orbit-loom-ui/packages) [![MIT license](https://img.shields.io/badge/License-MIT-95684c)](LICENSE)

**Web Components · Motion design · Custom elements · Reduced motion**

A browser-native observatory: turn a bearing, watch a moon cross a dial, and connect a carrier to a relay over a spring-loaded cable. Each instrument is an independent custom element with its own authored vector geometry, touch and keyboard input, and reduced-motion behavior. No bundled fonts, stock assets, framework, or runtime dependencies.

[Live observatory](https://brajesh31-dev.github.io/orbit-loom-ui/) · [Stable v1.4.0](https://github.com/brajesh31-dev/orbit-loom-ui/releases/tag/v1.4.0) · [Downloads and checksums](https://brajesh31-dev.github.io/orbit-loom-ui/downloads/components/index.json) · [Installation](docs/distribution.md) · [Architecture](docs/architecture.md)

## Try one instrument

| Standalone instrument | Try this | Package suffix |
| --- | --- | --- |
| [Orbit Switch](https://brajesh31-dev.github.io/orbit-loom-ui/orbit-switch/) | Drag the lever across center to expose the current; Space does the same. | `orbit-switch` |
| [Vector Selector](https://brajesh31-dev.github.io/orbit-loom-ui/vector-selector/) | Move between three bearings and watch the etched chart shift independently. | `vector-selector` |
| [Orbit Meter](https://brajesh31-dev.github.io/orbit-loom-ui/orbit-meter/) | Scrub around 50% and see the moon overlap the illuminated disk. | `orbit-meter` |
| [Beacon Disclosure](https://brajesh31-dev.github.io/orbit-loom-ui/beacon-disclosure/) | Open the iris to reveal a note; the moving blades and lamp track the same state. | `beacon-disclosure` |
| [Tether Tabs](https://brajesh31-dev.github.io/orbit-loom-ui/tether-tabs/) | Use Left/Right or Home/End on a tab; the gimbal follows the active pane. | `tether-tabs` |
| [Thread Notice](https://brajesh31-dev.github.io/orbit-loom-ui/thread-notice/) | Send the carriage, then dismiss the persistent status to retrieve it. | `thread-notice` |
| [Tether Field](https://brajesh31-dev.github.io/orbit-loom-ui/loom-tether/) | Hold the brass carrier, arm a station, and release. A miss returns the carrier to its prior link. | `loom-tether` |
| [Phase Alignment](https://brajesh31-dev.github.io/orbit-loom-ui/phase-alignment/) | Compare the two bearings, align within tolerance, and lock the reading. New in v1.4.0. | `phase-alignment` |

The scope joins the suffix: `@brajesh31-dev/orbit-loom-ui-orbit-meter` is the independent Orbit Meter package.

## Use it

**No package registry:** copy one component directory and serve its two entry files. This example works from a page next to that directory; serve over HTTP.

```html
<link rel="stylesheet" href="./orbit-meter/styles.css">
<script type="module" src="./orbit-meter/index.js"></script>
<orbit-meter label="Sync level" value="42"></orbit-meter>
<script type="module">
  document.querySelector("orbit-meter").addEventListener("loom-meter", ({ detail }) => {
    console.log(detail.value);
  });
</script>
```

**Offline tarball or GitHub Packages:** use the [channel-specific steps](docs/distribution.md). The unchanged umbrella entry registers the original six controls; `orbit-loom-ui/tether` is the separate, opt-in Tether Field. You can also import a single umbrella subpath, but that still installs the whole umbrella tarball. GitHub Packages and public npm are not interchangeable.

**Develop locally:**

```sh
python3 -m http.server 8080 --bind 127.0.0.1
npm run check
npm run pack:components
npm run build:pages
```

Open `http://localhost:8080/` from the checkout. See [browser checks and release gates](docs/release.md) for Chromium setup. Changes to code, lock behavior, or reduced motion belong in browser regression tests, not only screenshots.

## Reference

[Component events](docs/components.md) · [Keyboard, touch and reduced motion](docs/accessibility.md) · [Materials and choreography](docs/materials.md) · [Support](SUPPORT.md) · [Machine-readable documentation index](llms.txt)

MIT © 2026 Brajesh Kumar. The implementation and original geometry are covered by [LICENSE](LICENSE); retain it when distributing a standalone folder or tarball.
