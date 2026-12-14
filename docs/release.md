# Release procedure

1. Verify `npm run check`, `npm run test:browser` and `npm pack --dry-run`.
2. Run the GitHub Pages workflow on main with Pages Source set to GitHub Actions in Settings. Open the deployed gallery and exercise at least one control at desktop and mobile widths.
3. Confirm that the intended source is on main. Tag without moving or replacing prior tags.
4. Build the package with `npm pack --ignore-scripts`; optionally include it in a GitHub release alongside its SHA-256 checksum. Install the resulting tarball into an isolated consumer before announcing it.
5. Public registry publication is separate. Report only channels that are actually verified.

Before a modular distribution, run `npm run pack:components` and verify the checksum list in `component-dist/SHA256SUMS`. Do not overwrite a prior version or claim registry delivery on the strength of a local build. Pages builds generate legacy `/src/` forwarders; verify the live marker and the standalone routes against the intended commit.
