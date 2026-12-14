# World Population Explorer

Information Visualization · Group 6 – MUNGKENNN · Track D, Assignment 2 Dashboard

This standalone React and Vite project extends the earlier view-only Vega-Lite dashboard. It preserves the original geography, ranking, World series and Indonesia focus. It adds coordinated filters, country comparisons, six continents and keyboard-accessible data exploration. The original dashboard is unchanged.

## Open directly in Safari

Run `npm run safari` after installing dependencies to generate both offline files. Open Explorer.html in Safari for the tested offline demo. It includes the same production bundle, Plotly, styles, CSV and GeoJSON. Open Safari-check.html separately to rerun the Safari checks. Both files are self-contained. The ordinary index.html entry still requires Vite or static hosting.

## Run

Use Node.js 22.12 or later in the 22 series and npm. From the extracted project directory run

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Use an HTTP server because the app fetches two local data files. After installation the main experience needs no internet access. No credentials or backend are required.

## Build and check

```sh
npm test
npm run build
npm run preview
```

Open the preview URL in Safari. To regenerate the standalone dashboard and native Safari test page, run the following after installation.

```sh
npm run safari
open -a Safari Safari-check.html
```

Wait for Finished and check the results and error list. The script builds the files. Opening the test page runs the checks. Do not publish the test page as the dashboard.

The ZIP also includes a prebuilt dist directory. To serve that copy without npm dependencies run `python3 -m http.server 8000 --directory dist` and open http://localhost:8000/. Rebuild after source changes.

## GitHub Pages

In a repository dedicated to this project, run the build and publish the **contents** of dist at the root of a dedicated gh-pages branch. Include assets, data and vendor alongside index.html. In Settings → Pages choose Deploy from a branch, gh-pages and /(root). If using an existing course repository, keep its other pages intact and put the built files in a new subdirectory of its current published folder. Vite uses relative URLs so both arrangements work. Check the deployed URL with a hard reload and test a year change. Never publish participant notes.

## Explore

- Start at 2023 with Indonesia and India, 1950–2023. Search and press Enter or choose a map shape or ranking bar. The newest choice becomes the focus and returns the trend to Countries. Choose a chip to refocus. Keep one to five selections. A sixth replaces the oldest.
- The year menu covers all observed dates. The slider traverses the current interval by observation index. Selecting a year outside the interval extends it. Changing endpoints clamps the selected year into the new interval. All years expands the range while keeping the selected date.
- Compare linear or logarithmic trends. Switch to World to see the global series. Drag to zoom, then use Reset zoom. Changing filters resets trend zoom. The map has independent zoom buttons and drag panning when enlarged.
- Choose Top 5, 10 or 20. Open Table in any chart for exact counts. Reset filters restores every initial control and zoom.

## Data and assumptions

[Our World in Data, Population, 10,000 BCE to 2023](https://ourworldindata.org/grapher/population?tab=map), 2024 classroom snapshot compiled from HYDE, Gapminder and UN World Population Prospects. The live source may change. See the publisher for source-specific licensing and methodology. The supplied CSV is unchanged, with 58,824 records, 269 entities and 265 unique years. Papa Parse validates fields, integer dates and nonnegative integer counts and detects duplicate entity-years. Missing observations remain null and display as N/A.

World uses only its named row. Regions use Africa, Asia, Europe, North America, South America and Oceania. UN, EU and income aggregates are excluded. Country scope follows Assignment 2's three-letter uppercase identifiers plus OWID_KOS for Kosovo. This includes territories and a historical code such as ANT. Former unions with other nonstandard identifiers are outside this comparison set. No totals are inferred from country rows.

The original [Natural Earth Admin 0](https://github.com/nvkelso/natural-earth-vector) simplified 1:110m GeoJSON uses iso3_eh, with KOS explicitly crosswalked to OWID_KOS. Antarctica is omitted. Exact identifier matches support 173 of 239 selectable places. Unmatched boundaries are gray. The map table lists all selectable places, including those without a polygon. Boundaries reflect the supplied modern geography throughout history. Historical estimates carry substantial uncertainty.

Negative years display as BCE. Zero stays 0 at its recorded numeric position. The CSV does not establish a conversion to a particular civil date. No extra year or population is inserted. Lines link observed points with elapsed-year spacing and break at missing entries in the shared year list. Line segments are visual guides only. Growth equals 100 × (selected count − start count) / start count when both exist and the start is positive. It is cumulative, rounded to two decimal places at most. Sparklines use independent vertical scales from start through selected year. Bar labels use compact rounding. Map bins include the lower bound and exclude the next threshold.

## Structure and checks

- src/utils/data.js contains parsing, joins, ranking, growth and the shared state reducer.
- src/components contains filters, KPIs, tables, projected SVG geography, HTML bars and the Plotly trend.
- public/vendor contains the Plotly.js 2.35.3 distribution module from the locally installed Jupyter renderer with a standalone browser wrapper and notices. All chart assets are local.
- tests/data.test.js checks the frozen CSV and reducer. tests/contrast.test.js checks color pairs and motion rules. tests/offline.mjs packages the offline pages. tests/safari.js exercises the app in a local Safari frame.
- TESTING_REPORT.md records results, limitations and the test environment. ACCESSIBILITY.md contains manual verification steps. DESIGN_RATIONALE.md, USER_TESTING.md and DEMO_GUIDE.md cover design decisions, participant forms and the defence.
