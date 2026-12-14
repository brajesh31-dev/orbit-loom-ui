# Verify and release an Orbit Loom change

Use Node 20 or newer. The hosted verification job currently provisions Node 24 and a pinned Playwright Core for repeatable tests. The library itself has no runtime dependencies.

```sh
npm run check
npm run pack:components
npm run build:pages
```

For the browser gate, install the Playwright Core version used in [.github/workflows/pages.yml](../.github/workflows/pages.yml) into a temporary directory, then set `ORBIT_PLAYWRIGHT_PATH` to its installed module directory and `BROWSER_BIN` to Chrome or Chromium. Run `npm run test:components:browser` after the Pages build. The script runs the combined fixture in normal and reduced motion, operates each independent route, and probes the generated compatibility paths. Do not interpret a lint or screenshot pass as an interaction pass.

## Exact-commit release gate

1. Check that the intended change set is on main and all relevant CI succeeded on the exact SHA; do not retag an existing version.
2. Confirm [live Pages version.json](https://brajesh31-dev.github.io/orbit-loom-ui/version.json) matches the intended deployment. Open the root page and the affected standalone route after deployment.
3. Verify downloadable archives against SHA-256 and install into a separate consumer. Component packages should register only their own tags.
4. Confirm the scoped GitHub Package and version using GitHub Package authentication. Treat npmjs.com and npm-backed CDNs as different channels; list one only after an independent check.
5. Release notes should distinguish docs-only changes, new controls, and actual registry availability. A README change does not require a new tag or mutable prior release artifacts.

Use the [distribution guide](distribution.md) for precise installer commands. The generated `site/` and `component-dist/` directories are build outputs; keep them out of git.
