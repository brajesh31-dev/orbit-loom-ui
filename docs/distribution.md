# Folder, package, and compatibility map

Each component's folder is the canonical source. A component folder contains only its own implementation, styles and demo. `component-pack-map.json` lists the seven scoped local package names and their single custom-element tags. Validated tarballs are written to `component-dist/` by `npm run pack:components`; do not commit that generated directory.

| Deliverable | Meaning |
| --- | --- |
| Standalone demo | Top-level folder route, e.g. `/Orbit-Loom-UI/orbit-switch/`, with its own local script and stylesheet |
| Local scoped npm-format package | Install the exact generated tarball using an offline npm command. A verified Pages build also includes the generated tarballs and checksum map under `/downloads/components/` |
| Umbrella package or subpath | One installation containing all seven folders; importing a subpath does not split the installation |
| Public npm or GitHub Packages | Separate registries; a tarball pack or Pages deploy does not imply either is published |

## Compatibility retained

| Existing route or export | New target |
| --- | --- |
| `orbit-loom-ui` and raw browser `/src/orbit-loom.js` on Pages | `orbit-loom.js`; registers the original six and preserves their classes, helper exports and registry API |
| `orbit-loom-ui/styles.css` and raw browser `/src/orbit-loom.css` on Pages | `styles.css`; includes each control stylesheet |
| `orbit-loom-ui/tether` and raw browser `/src/loom-tether.js` on Pages | `loom-tether/index.js`; registers only Tether Field |
| Root Pages gallery | Still at `/Orbit-Loom-UI/` |

The Pages builder emits thin `/src/` forwarding files during deployment; there is no checked-in root `src/` directory. Paths already pinned to earlier Git tags remain unchanged; the new virtual routes apply only to Pages deployments. Component packages expose `.`, `./styles.css`, and `./demo` and never install or register another component. Named registration is tested after loading each installed tarball in a fresh process and each standalone module in a fresh browser document.
