# Changes in node-vscp-tcp

Every change that goes into a release is listed here, newest release first.
Add each change under **Unreleased** when it is made. When a release is
tagged, rename **Unreleased** to the version and date, and start a new
**Unreleased** section above it.

## Unreleased

- Docs: link to the documentation at the top of the README
- No changes since the last release.

## v1.1.7 - 2026-12-01

- Received events are parsed with node-vscp and emitted as `vscp.Event`
  objects. A line with `timestamp_ns` (empty datetime) was read as the legacy
  microsecond timestamp and gave a wrong time; both the legacy and the new
  string format now give `timestamp_ns`. The old `vscpHead`/`vscpClass`/...
  names still work, and `JSON.stringify(event)` gives the VSCP JSON event
  schema with `timestamp_ns` as a hex string.
- A `-OK` line in the receive loop is reported as an error instead of being
  emitted as an event.
- node-vscp ^1.3.3. New offline test: `npm run test:offline`.

## v1.1.6 - 2026-12-01

- Replaced the external README logo with a locally included, attributed VSCP logo.
- Updated node-vscp to ^1.3.1 (fixes the missing node-vscp-class runtime
  dependency).
- node-vscp-class / node-vscp-type devDependencies updated to ^1.0.24 / ^1.0.23.
- Excluded local .codacy config from the npm package and git.
- Restored package.json and updated vulnerable development dependencies
  (brace-expansion, cross-spawn, js-yaml, @humanfs/node, minimatch,
  serialize-javascript, and flatted).
- Fixed outdated funding (f690d33)
- Updated copyright (151c4ca)
- Bump brace-expansion from 1.1.11 to 1.1.18 (165da11)
- Bump js-yaml from 4.2.0 to 4.3.1 (ab3bd87)
- Bump js-yaml from 4.1.1 to 4.2.0 (2946320)
- Bump picomatch from 2.3.1 to 2.3.2 (6ee4243)
- Bump flatted from 3.3.1 to 3.4.2 (1bcaa6d)
- Bump minimatch (0e201db)
- Bump tar and npm-check-updates (f228045)
- Security update (589f61d)
- Bump js-yaml from 4.1.0 to 4.1.1 (e14c936)

## v1.1.5 - 2024-07-30

- Fixed known vulnerabilities (c276954)
- Bump braces from 3.0.2 to 3.0.3 (5070e3e)
- Bump ip from 2.0.0 to 2.0.1 (dd51250)
- Bump word-wrap from 1.2.3 to 1.2.4 (8044f22)
- Bump yaml from 2.2.1 to 2.2.2 (fc4ff3f)
- Bump cacheable-request and npm-check-updates (102479b)
- Bump http-cache-semantics from 4.1.0 to 4.1.1 (f9486dd)
- Bump minimatch from 3.0.4 to 3.1.2 (73f38c4)
- Bump json5 from 2.2.1 to 2.2.3 (b201a5a)
