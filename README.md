# Orbit Loom UI

![A brass and teal observatory dial with paired bearings](docs/orbit-banner.svg)

[![Live observatory](https://img.shields.io/badge/Demo-Live%20observatory-237a83)](https://brajesh31-dev.github.io/orbit-loom-ui/) [![GitHub Release v1.4.0](https://img.shields.io/badge/Release-v1.4.0-64455e)](https://github.com/brajesh31-dev/orbit-loom-ui/releases/tag/v1.4.0) [![GitHub Packages](https://img.shields.io/badge/GitHub%20Packages-8%20standalone-233e5d)](https://github.com/brajesh31-dev/orbit-loom-ui/packages) [![MIT license](https://img.shields.io/badge/License-MIT-95684c)](LICENSE)

**Web Components · Motion design · Custom elements · Reduced motion**

A browser-native observatory: turn a bearing, watch a moon cross a dial, and connect a carrier to a relay over a spring-loaded cable. Each instrument is an independent custom element with its own authored vector geometry, touch and keyboard input, and reduced-motion behavior. No bundled fonts, stock assets, framework, or runtime dependencies.

[Live observatory](https://brajesh31-dev.github.io/orbit-loom-ui/) · [Stable v1.4.0](https://github.com/brajesh31-dev/orbit-loom-ui/releases/tag/v1.4.0) · [Downloads and checksums](https://brajesh31-dev.github.io/orbit-loom-ui/downloads/components/index.json) · [Installation](docs/distribution.md) · [Architecture](docs/architecture.md)

## 🧭 Contents

- [Try one instrument](#try-one-instrument)
- [Use it](#use-it)
- [Build a bearing comparison](#build-a-bearing-comparison)
- [How the observatory works](#how-the-observatory-works)
- [Verify a change](#verify-a-change)
- [Project handbook](#project-handbook)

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

## Build a bearing comparison

Use Phase Alignment when a user needs to compare a reference with an observed bearing and explicitly accept the result. Both controls are native sliders. No circular gesture is required.

```html
<script type="module" src="./phase-alignment/index.js"></script>
<phase-alignment reference="0" observed="359" tolerance="6"></phase-alignment>
<output id="accepted-bearing">No bearing accepted.</output>
<script type="module">
  const instrument = document.querySelector("phase-alignment");
  const accepted = document.querySelector("#accepted-bearing");

  instrument.addEventListener("loom-phase-lock", ({ detail }) => {
    accepted.textContent = detail.locked
      ? `Accepted ${detail.observed}° (deviation ${detail.deviation}°).`
      : "No bearing accepted.";
  });
</script>
```

In this example, 359° is one degree counterclockwise from 0°. The signed deviation is **−1°**, not 359°, so the lock is available within the six-degree tolerance. Move the observed bearing out of tolerance to see the lock become unavailable. Accepting the bearing does not persist it anywhere: keep that decision in your application or form if you need it later.

To run the same example from the umbrella installation, import its `/phase-alignment` subpath instead of the relative file. The root umbrella import intentionally registers only the original six controls; Tether Field and Phase Alignment remain opt-in.

## How the observatory works

```mermaid
flowchart LR
    A["Native input or captured pointer"] --> B["Preview the motion"]
    B --> C{"Interaction confirms?"}
    C -->|Yes| D["Commit state and dispatch event"]
    C -->|No| E["Restore the previous state"]
    D --> F["Settle the mechanism"]
    E --> F
```

A graphical effect never has to finish for the committed state to be available to your app. The public event reports that state; no app should infer it from an SVG angle or a decorative lamp. Reduced motion shortens or removes decorative movement without changing the decision or the state returned. See [architecture](docs/architecture.md) for the boundaries, [materials](docs/materials.md) for the motion cues, and [accessibility](docs/accessibility.md) for keyboard and touch behavior.

## Verify a change

From a checkout, use Node 20 or newer and run these commands before starting the local server:

```sh
npm run check
npm run pack:components
npm run build:pages
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://localhost:8080/` from the checkout. See [browser checks and release gates](docs/release.md) for Chromium setup. Changes to code, lock behavior, or reduced motion belong in browser regression tests, not only screenshots.

## Project handbook

| What you need | Where to go |
| --- | --- |
| Copy a module, install from GitHub Packages, or verify a download | [Distribution and checksums](docs/distribution.md) |
| Listen to committed events and inspect their payloads | [Component API](docs/components.md) |
| Trace registration, input, and Pages build output | [Architecture](docs/architecture.md) |
| Verify pointer cancellation, keyboard parity, and reduced motion | [Accessibility](docs/accessibility.md) |
| Change a control or submit a focused PR | [Contributing](CONTRIBUTING.md) |
| Check the exact commit and release channels | [Release verification](docs/release.md) |
| Ask for help or report a vulnerability | [Support](SUPPORT.md) · [Security](SECURITY.md) |
| Track published changes or find the plain-text docs index | [Changelog](CHANGELOG.md) · [Documentation index](llms.txt) |

MIT © 2026 Brajesh Kumar. The implementation and original geometry are covered by [LICENSE](LICENSE); retain it when distributing a standalone folder or tarball.
