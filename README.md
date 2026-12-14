# Orbit Loom UI

Seven accessible, zero-dependency web components with constellation and tether motion. Each component is interactive in the included gallery; the gallery’s orbit art and all component visuals were created with original SVG and CSS. No fonts, images, or media are bundled from third parties.

## Gallery

Open the [GitHub Pages gallery](https://brajesh31-dev.github.io/Orbit-Loom-UI/) once deployment has succeeded, or serve this checkout locally with `python3 -m http.server 8080` and open `http://localhost:8080/`.

## Components

| Element | Purpose |
| --- | --- |
| `loom-tether` | Drag-and-release constellation with elastic trail, station-specific signal responses, and keyboard controls |
| `orbit-switch` | A binary switch with a gliding satellite |
| `vector-selector` | Three native radio choices with spring motion |
| `orbit-meter` | Native range input plus a tracing sync arc |
| `beacon-disclosure` | Details disclosure with a short beacon pulse |
| `tether-tabs` | Linked panels with arrow-key navigation |
| `thread-notice` | Dismissible status notice with a threaded entrance |

The [observatory material guide](docs/materials.md) explains the mechanisms, pointer cancellation and keyboard equivalents.

## Use in HTML

Copy `src/` into the app’s static files and add:

```html
<link rel="stylesheet" href="./src/orbit-loom.css">
<script type="module" src="./src/orbit-loom.js"></script>
<orbit-switch label="Tracking enabled"></orbit-switch>
```

With a bundled npm-format tarball, install the downloaded file using `npm install ./orbit-loom-ui-1.0.0.tgz`, then import `orbit-loom-ui` and `orbit-loom-ui/styles.css`. The flagship Tether Field is exported separately as `orbit-loom-ui/tether`; import it and add `<loom-tether></loom-tether>` to the page. Tarball availability does not imply publication to a package registry.

## Checks and documentation

- `npm run check`: source syntax and unit tests
- `npm run test:browser`: browser interactions at desktop and mobile widths (Chromium or Chrome required)
- `npm pack --dry-run`: package inventory
- [Component API](docs/components.md) · [Accessibility](docs/accessibility.md) · [Contributing](CONTRIBUTING.md) · [Release procedure](docs/release.md)

MIT © 2026 Brajesh Kumar. The license covers the original implementation and artwork.
