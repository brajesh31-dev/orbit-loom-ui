# Orbit Loom architecture

```text
Top-level control folder  →  index.js (one registration)
                          →  styles.css (that control)
                          →  index.html (standalone route)
                          →  package.json (zero runtime dependencies)
Component map             →  offline pack and checksum verification
Canonical root modules    →  compatible umbrella and optional subpaths
Pages build               →  gallery, standalone routes, data, legacy aliases
```

## One component at a time

Individual modules use the platform custom element registry and guard against duplicate definitions. Importing one component in a fresh document registers one tag. Importing the umbrella still registers the six original controls; optional tools like Tether Field import separately. The independent package separates both installed bytes and registrations. An umbrella subpath only separates the registrations.

Each folder is the source of truth for its geometry, styles and behavior. The Observatory’s original six and flagship render into the light DOM and accept declared theme tokens from their surroundings. Phase Alignment uses an isolated shadow root so that each instance owns its native range IDs and styles. Their templates use static markup or `textContent` for labels and notices. Browser entry points do not call a service or require credentials.

## A single committed state, multiple visual layers

1. **Input:** a native option/range/button, or a captured pointer for a draggable mechanism.
2. **Preview:** live lever position or tether tension is allowed to change without committing a state.
3. **Commit:** a valid release or keyboard action updates semantic state and dispatches its public event. Pointer cancellation restores the previous committed state; it is not a successful commit.
4. **Visual response:** geometry and lamps can continue through a brief response or settle. Decorative completion does not delay semantics.

For Tether Field the carrier travels in a bounded spring loop, the cable shape responds to tension, and the receiving jaws close before station-specific confirmation. Rendering stops after settling. Most other instruments use bounded CSS transitions; there is no global animation engine or idle render loop. See [material mechanics](materials.md) for the per-control motion.

## Verify before distributing

The test sequence checks syntax, unit math, archive file sets, offline installation and isolated registrations. Playwright checks interactions and simultaneous compatibility of the generated Pages forwarding routes. The Pages builder emits the exact workflow SHA in `version.json` and re-hashes archive bytes before copying them. Registry publication is its own authenticated gate.

## Where state and motion meet

```mermaid
flowchart TD
    Start["Pointer, keyboard, or native control"] --> Preview["Preview locally if the control supports it"]
    Preview --> Decision{"Is this a valid commit?"}
    Decision -->|Yes| State["Store the new committed state"]
    Decision -->|No or cancelled| Restore["Keep the last committed state"]
    State --> Event["Dispatch the public event"]
    Event --> Feedback["Update lamps, needles, and status"]
    Restore --> Feedback
    Feedback --> Ready["Settle, or snap in reduced motion"]
```

In Tether Field the cable and springs visualize an in-progress drag; the last confirmed station remains the application state until a valid release or button activation. This is why the gallery and consuming apps can subscribe to the [public event](components.md) without owning the animation loop. In Phase Alignment the two native range values produce a normalized shortest signed deviation. The shadow-root stylesheet governs needle motion, but lock eligibility comes from the numeric deviation, not the rendered angle. A locked reading disables the ranges until Unlock. See the [worked bearing comparison](../README.md#build-a-bearing-comparison).

## Registration and distribution boundaries

| Entry | Registry behavior | Packaging behavior |
| --- | --- | --- |
| Root umbrella | Registers the original six tags and exposes the established helper API | Includes the suite and optional subpaths |
| Umbrella `/tether`, `/loom-tether`, or `/phase-alignment` | Registers only the selected optional instrument on an otherwise clean page | Still installs the umbrella archive |
| Independent scoped package | Registers one tag on a clean page | Ships one control, its demo, styles, README, and license |
| Generated Pages shortcuts under `src/` | Forward to the canonical modules without defining another control | Exist only in build output for earlier public links |

When an individual module and the umbrella are both loaded, guarded registration preserves the already-defined custom element. That guard is not a cross-version compatibility guarantee: choose one version of an instrument per document so the active definition and CSS are from the same release.

## Tracing a regression

If a control renders but another application sees the wrong value, follow the public event before looking at geometry. If a control doesn't register, first check the module URL, then its isolated package export, then the integration page. If the root gallery works but a published standalone route does not, compare the build's `version.json` commit with the live deployment and check the route under that same base path. Never fix a generated shortcut by creating a second canonical copy of the control.
