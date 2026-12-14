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
