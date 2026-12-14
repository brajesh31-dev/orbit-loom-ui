# Component API

The flagship Tether Field is registered separately via `import 'orbit-loom-ui/tether'` (or load `loom-tether/index.js` directly).

All attributes are read when the custom element first mounts. Add event listeners to the elements or delegate from any container. Each custom event bubbles and crosses shadow boundaries. Component interactions are client-side and do not persist. An individual browser folder or scoped install registers only its own element; see [distribution](distribution.md).

| Element | Initial input | Custom event and detail |
| --- | --- | --- |
| loom-tether | No attributes; starts unlinked | `loom-tether`: `{outcome: 'linked' or 'miss', station: 'vesper', 'lumen', 'echo' or null, source: 'pointer' or 'keyboard-or-button'}` |
| orbit-switch | `label`, optional boolean `checked` | `loom-toggle`: `{checked: boolean}` |
| vector-selector | `label`; initial choice Steady | `loom-vector`: `{value: "inward"\|"steady"\|"outward"}` |
| orbit-meter | `label`, numeric `value` (defaults to 42, clamped to 0–100) | `loom-meter`: `{value: number}` |
| beacon-disclosure | `label`, optional `open`, child content | `loom-beacon`: `{open: boolean}` |
| tether-tabs | optional `label`; immediate children with `data-tab="Title"` | `loom-tab`: `{index: number, label: string}` |
| thread-notice | `label`, optional `message` | `loom-notice`: `{open: boolean}` |

```js
document.querySelector('orbit-meter').addEventListener('loom-meter', ({detail}) => {
  console.info(detail.value);
});
```

Visual tokens: `--loom-paper`, `--loom-line`, `--loom-text`, `--loom-soft`, `--loom-aqua`, `--loom-lilac`, and `--loom-spring`. Override at the container or component level. These components use light DOM and can inherit styles; avoid globally styling native buttons when you need exact kit visuals.

## Phase Alignment (source preview)

The optional `phase-alignment/index.js` registers one element and loads its colocated shadow stylesheet. The `reference`, `observed`, and `tolerance` attributes set initial values. `loom-phase` and `loom-phase-lock` both report `{reference, observed, deviation, aligned, locked}` (see [standalone API](../phase-alignment/README.md)). The umbrella root still registers the original six only.
