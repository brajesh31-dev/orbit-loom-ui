# Contributing to Orbit Loom UI

Orbit Loom's instruments should be usable with their decoration turned off. The same state must be available when someone uses a finger, the keyboard, or a reduced-motion preference. Changes are welcome when they improve that experience, make installation clearer, or fix a documented problem. Before starting, read the [architecture](docs/architecture.md) and [accessibility guide](docs/accessibility.md).

## Choose the right scope

- For a documentation change, identify the install channel and the version the example actually uses. Run the example from the entry point it names.
- For a defect, reproduce it in the smallest standalone folder first. Try the gallery next to see whether it is an instrument issue or an integration issue.
- For a motion change, state what decision or feedback the motion explains. Read [materials and choreography](docs/materials.md) before changing the timing of an existing instrument.
- Keep original geometry and artwork intact unless the change specifically requires it. Do not bundle external assets without recording their source and rights.

## Local workflow

Use Node 20 or newer. The hosted workflow uses Node 24; match it when investigating a CI failure. Runtime modules have no dependencies to install.

```sh
npm run check
npm run pack:components
npm run build:pages
python3 -m http.server 8080 --bind 127.0.0.1
```

Check the checkout at `http://127.0.0.1:8080/` and generated output at `http://127.0.0.1:8080/site/`. Serve the files rather than double-clicking HTML. To test one instrument, open its directory directly and check the console for missing modules or CSS. Use the [browser setup](docs/release.md) to run Playwright against the built routes. Stop the local server when finished.

## Changing an interaction

1. Reproduce the problem against an unchanged copy and record the input method.
2. Separate the committed value from any drag preview. A miss, Escape, or cancelled pointer must not dispatch a successful commit.
3. Use a native labelled input or action where possible. Where several controls share a keyboard model, keep focus and semantics in sync.
4. Check keyboard-only interaction and touch at a narrow width. Test both motion preferences and verify state, not just animation duration.
5. Listen for the instrument's public event. Confirm its payload reflects the displayed value and that one successful action does not emit duplicate commits. If you change events intentionally, update the [API guide](docs/components.md) and explain the compatibility impact.
6. Run the isolated browser and package tests. Keep generated archives, browser installations, and Pages build output out of the change.

For Phase Alignment, compare 0° and 359° before testing Lock and Unlock; the expected shortest deviation is −1°. For Tether Field, link to a station first, then drag outside the station: the unsuccessful attempt should preserve the previous link. Check the same outcome with reduced motion.

## Send a reviewable change

Describe the affected instrument or guide, what changed, why, and what you tested. For a visual regression attach a concise recording or screenshot, then include keyboard and state evidence in text. Keep commits small and avoid unrelated formatting. Include exact workflow or release links when reporting a publishing problem; don't post credentials. To report a suspected vulnerability use [SECURITY.md](SECURITY.md), not a public issue.

Release and registry publication are separate maintainer steps. Merging a docs change does not republish existing versions. See the [release checklist](docs/release.md).
