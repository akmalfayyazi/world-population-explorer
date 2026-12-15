# World Population Explorer · Test report

Group 6 – MUNGKENNN · 15 December 2026 · `main` at `9bba55b`

**9 of 9 Node tests and 40 of 40 native Safari checks passed.** Safari displayed `Captured errors []` followed by `Finished`. The browser run used the dashboard embedded in the locally generated `Safari-check.html`.

## Environment and results

macOS 26.1 (25B78), Safari 26.1, Node.js 22.12.0 and Vite 6.4.1. The export ran in a temporary copy of the project using the installed dependencies.

| Check | Result | Evidence |
|---|---|---|
| `npm test` | 9 passed | Six data and state tests covered sparse dates, rankings, map matches, growth, selection, range changes and invalid CSV input. Three checked palette pairs and reduced-motion CSS. |
| `npm run safari` | Built | Vite produced the production bundle. The packaging script generated `Explorer.html` and `Safari-check.html` with local assets and data. |
| Safari data and interactions | 16 passed | Initial values and charts, text contrast, map tooltip and selection, ranking selection, search, coordinated year changes, map navigation, Plotly hover and zoom, World log view, BCE and global reset. |
| Safari dialogs and labels | 13 passed | Five tables opened with rows and scoped headers. Each close button returned focus to the opener. Other checks covered headings and control names, isolated motion rules and billion labels. |
| Safari layout | 11 passed | Bar alignment and document width passed at 1920, 1280, 768, 390 and 320 CSS pixels. Simulated double text kept the document at 1280 pixels. |

Separate Node spot checks confirmed that `-10000`, `10,000 BCE` and `10000 SM` parse to the same year. Applying `focus-only` to Fiji from World mode produced one selection in Countries mode. Removing Fiji left an empty selection. These checks exercised the parser and reducer separately from the browser suite.

## Usability evidence

[USER_TESTING.md](USER_TESTING.md) records five initial Chrome sessions on 14 December and three follow-up sessions on 15 December after revision `4485d55`. The groups used a 2133 × 1200 viewport.

| Task | Initial group | Follow-up group |
|---|---:|---:|
| S3 · Compare India and Indonesia, median time | 15 s | 11 s |
| S6 · Keyboard task, participants needing a prompt | 2/5 | 0/3 |
| S7 · Find Fiji in 10,000 BCE, median time | 25 s | 12 s |

The medians use elapsed seconds from the task log, calculated as stop time minus start time and any pauses.

All three follow-up participants still described keyboard controls as the hardest step. The study recorded attempts, assistance and time. It did not verify every answer. Small, different groups limit conclusions about the effects of the changes.

## Reproduce and extend

1. From a fresh checkout run `npm ci`, `npm test` and `npm run safari`.
2. Open `Safari-check.html` in Safari. Wait for `Finished`. Count PASS and FAIL lines, look for ERROR and inspect the captured error list. The browser runner dispatches events and calls Plotly inside a frame.
3. Open `Explorer.html` for manual checks. Test keyboard navigation through year suggestions, **Focus only**, last-chip removal, comparison layout and Escape in dialogs. The 40 checks do not cover those complete input sequences.
4. Follow the [accessibility checklist](ACCESSIBILITY.md) for VoiceOver, native zoom, system motion settings and visual inspection. Verify the deployed Pages URL separately. This run covered the local export only.

## Earlier run

On 14 December, revision `56d0092` passed nine Node tests and the production export on Windows build 26300 with Node.js 24.15.0. That run stopped after generating the Safari files.
