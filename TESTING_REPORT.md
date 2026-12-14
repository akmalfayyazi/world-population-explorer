# World Population Explorer · Test report

**14 December 2026 · Group 6 – MUNGKENNN**

The production build and all nine Node tests passed. The offline export generated Explorer.html and Safari-check.html.

## Execution and scope

Tested revision 56d0092 on Windows (build 26300) with Node.js v24.15.0. The export command built the dashboard with Vite 6.4.1 and packaged the local JavaScript, CSS, Plotly and datasets.

| Test area | Status | Evidence and scope |
|---|---|---|
| Data parsing and population calculations | Passed | Node tests covered historical dates, missing observations, rankings, map matching, growth and invalid CSV rows. |
| Filter and selection state | Passed | A Node test checked coordination between country selection, year range and focus. |
| Contrast and reduced motion | Passed | Node tests checked selected palette pairs and the stylesheet rules for reduced motion. |
| Production build and offline export | Passed | npm run safari completed and generated both HTML files. |
| Safari dashboard interactions | Pending | Safari-check.html was generated. Its checks still need to run in Safari. |
| Manual accessibility and responsive layout | Pending | Keyboard navigation, VoiceOver, browser zoom and visual layout still need browser verification. |
| Hosted dashboard | Pending | Deployment paths and HTTP behavior were outside this run. |
| Usability sessions | Pending | The protocol is available in USER_TESTING.md. Participant observations have yet to be collected. |

## Reproduction

1. Run npm ci, npm test and npm run safari from the project directory.
2. Open Safari-check.html in Safari. Record the Safari and macOS versions, the check totals and any captured errors.
3. Open Explorer.html for the dashboard and follow the manual checks in ACCESSIBILITY.md. Record the tested revision, steps and observed results.
