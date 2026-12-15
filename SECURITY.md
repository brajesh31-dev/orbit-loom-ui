# Security policy

Orbit Loom runs in the embedding page. It has no backend, runtime dependencies, accounts, or credentials. The controls render local state and dispatch browser events. This policy covers the official source, the GitHub Pages build, GitHub Releases, and the scoped GitHub Packages linked in the [distribution guide](docs/distribution.md).

## Report privately

Use **Report a vulnerability** on the repository's [Security Advisories page](https://github.com/brajesh31-dev/orbit-loom-ui/security/advisories/new). Do not open a public issue containing vulnerability details, credentials, or private data. If the form is unavailable, use a private route to the maintainer rather than posting details in an issue.

Please include the version or commit, the component or build path, the official channel you installed from, the browser when relevant, and an explanation of what an affected consumer could experience. Use only synthetic data and a local test page. If you suspect a distribution mismatch, include the filename and expected and observed public archive checksums rather than uploading an unknown archive.

## Supported versions

The latest published version receives fixes. Older tags and their archives remain immutable; a fix is shipped in a new version when needed. An independently versioned control and the umbrella archive may have different version numbers. Check the [release notes](https://github.com/brajesh31-dev/orbit-loom-ui/releases) and the [download manifest](https://brajesh31-dev.github.io/orbit-loom-ui/downloads/components/index.json) for the exact artifacts you use.

## Use and verify safely

- Pin an exact version in production. Check download hashes before unpacking or installing, and do not assume the npmjs.com registry hosts an official copy.
- Scope registry credentials to the intended GitHub namespace and use read-only packages credentials when installing. Do not expose tokens in client-side JavaScript.
- Keep untrusted text out of HTML passed into your host application. A control's intended light-DOM child content is markup supplied by that host; the library is not an HTML sanitizer.
- Treat UI state as input. A locked bearing or confirmed station is not an authorization decision; server-side consumers must validate submitted values themselves.
- Check exact-commit CI and native security findings separately when reviewing a release. A green workflow is not evidence that every alert has been resolved.
