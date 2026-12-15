# Install and verify Orbit Loom UI

Each top-level component directory is canonical and contains its own module, stylesheet, demo, manifest, README and MIT notice. It intentionally has no dependency on another control or on the umbrella.

| Delivery | Where to get it | What you install |
| --- | --- | --- |
| Standalone files | [Gallery](https://brajesh31-dev.github.io/orbit-loom-ui/) and the component directory | One module and its stylesheet; the adjacent HTML is a demo |
| Independent npm-format archives | [Pages download manifest](https://brajesh31-dev.github.io/orbit-loom-ui/downloads/components/index.json) and [checksum list](https://brajesh31-dev.github.io/orbit-loom-ui/downloads/components/SHA256SUMS) | Exactly the scoped component you select |
| Umbrella GitHub Release | [v1.4.0 assets](https://github.com/brajesh31-dev/orbit-loom-ui/releases/tag/v1.4.0) | The unscoped `orbit-loom-ui` archive containing the original suite and subpaths |
| GitHub Packages | [Umbrella package](https://github.com/users/brajesh31-dev/packages/npm/package/orbit-loom-ui) and [independent Meter example](https://github.com/users/brajesh31-dev/packages/npm/package/orbit-loom-ui-orbit-meter) | Scoped umbrella and eight independent component packages via authenticated GitHub npm registry |
| Public npm and npm-backed CDNs | Not asserted here | A GitHub release, GitHub Package, or offline archive is not npmjs.com publication |

## Option A · local or downloaded archive

To build fresh archives from a checkout run `npm run pack:components`. Each archive is packed, installed in an isolated consumer, and tested for exactly one custom element registration. It writes `component-dist/index.json` and `component-dist/SHA256SUMS`. On Pages the same generated inventory is under `downloads/components/`.

Put your downloaded archive and checksum list in one directory. For example:

```sh
grep 'brajesh31-dev-orbit-loom-ui-orbit-meter-1.0.0.tgz$' SHA256SUMS | sha256sum --check -
npm install --offline --ignore-scripts ./brajesh31-dev-orbit-loom-ui-orbit-meter-1.0.0.tgz
```

Check that the exact requested filename reports `OK` before installing. Import `@brajesh31-dev/orbit-loom-ui-orbit-meter` and its `/styles.css` subpath in your bundler, or serve the installed files unchanged. For the umbrella release tarball, use its separate release checksum list and import `orbit-loom-ui`.

## Option B · authenticated GitHub Packages

Route only this scope to GitHub by adding `@brajesh31-dev:registry=https://npm.pkg.github.com` to your project’s `.npmrc`. [Authenticate with a read-only packages credential](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry#authenticating-to-the-github-packages-registry) before installing; never commit tokens.

```sh
npm install @brajesh31-dev/orbit-loom-ui@1.4.0
# Or install only one instrument:
npm install @brajesh31-dev/orbit-loom-ui-orbit-meter@1.0.0
```

The scoped umbrella import is `@brajesh31-dev/orbit-loom-ui`. Fetching or importing `/orbit-meter` from that umbrella does not make it a separate package. The [v1.4.0 umbrella workflow](https://github.com/brajesh31-dev/orbit-loom-ui/actions/runs/49321123507) and [independent package workflow](https://github.com/brajesh31-dev/orbit-loom-ui/actions/runs/49321124512) verify those channels separately. To install Phase Alignment on its own, request `@brajesh31-dev/orbit-loom-ui-phase-alignment@1.0.0`. Use the version from the download manifest when selecting another archive. The checksummed Pages tarballs are the no-authentication alternative.

## Keep earlier imports working

| Earlier path | Canonical entry |
| --- | --- |
| `orbit-loom-ui` or Pages `/src/orbit-loom.js` | `orbit-loom.js`; original six classes, helper exports and registry API |
| `orbit-loom-ui/styles.css` or Pages `/src/orbit-loom.css` | `styles.css`; umbrella stylesheet |
| `orbit-loom-ui/tether` or Pages `/src/loom-tether.js` | `loom-tether/index.js`; only the Tether Field |
| Root Pages gallery | Unchanged |

The Pages builder writes thin compatibility files to the output directory only; no canonical `src/` directory exists in the checkout. Source links pinned to old tags stay immutable. Standalone packages expose `.`, `./styles.css`, and `./demo` (HTML). Browsers must serve ES modules over HTTP rather than expecting `file://` module imports to work.
