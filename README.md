# World Population Explorer

Information Visualization · Group 6 – MUNGKENNN · Track D, Assignment 2 Dashboard

Explore population estimates from 10,000 BCE to 2023. The dashboard opens in 2023 with Indonesia in focus, India alongside it and a trend range of 1950–2023. The map, country ranking, continent totals and trend guide share the selected year.

## Run locally

Use Node.js 22.12 or later in the 22 series and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open the URL Vite prints. The app loads its CSV, GeoJSON and Plotly bundle locally. Serve the regular build over HTTP. Opening the source `index.html` directly skips Vite.

## Test and preview

```sh
npm test
npm run build
npm run preview
```

The tests cover data handling, selection state, selected contrast pairs and reduced-motion CSS. The preview serves the production build from `dist/`. Check that Indonesia shows **281,190,068** in 2023. Enter **2000** in **Selected year** and press Enter. Indonesia should show **216,077,789** and China should lead the ranking.

## Deploy with GitHub Actions

In **Settings → Pages**, set the publishing source to **GitHub Actions**. The [Pages workflow](.github/workflows/pages.yml) runs on pushes to `main`. To redeploy manually, open **Actions → Deploy dashboard to Pages → Run workflow** and select `main`.

1. The `build` job uses Node.js 22, configures Pages, runs `npm ci` and `npm run build`, then uploads `dist/` as the Pages artifact.
2. The `deploy` job waits for the build and publishes that artifact to the `github-pages` environment. Vite uses relative paths so assets resolve under the repository URL. No separate publishing branch is needed.
3. Open the deployment URL from the workflow run. Reload and repeat the 2023 and 2000 checks above. Verify that the map and trend both render.

Run tests locally before pushing. The workflow only builds and deploys. Keep private notes outside `public/` because Vite copies that directory into the published site.

## Offline demo and Safari checks

Run `npm run safari` to rebuild and generate two self-contained files in the repository root. Open **Explorer.html** for the demo. Open **Safari-check.html** in Safari to run the interaction checks against an embedded copy of the dashboard. Wait for **Finished**, review any **FAIL** or **ERROR** lines and check **Captured errors**. Generating the files alone does not run the browser tests. Both files stay outside the Pages artifact.

## Explore

- **Select places.** Type a name in **Search countries** and press Enter for the first match, or choose a map shape or ranking bar. The first chip controls the country cards. Select a chip to refocus it. A sixth distinct choice drops the last chip.
- **Isolate or clear.** Choose **Focus only** beside a search result to keep one place. Open **Indonesia data** (or the current country's equivalent) for its exact count. Remove any chip with ×. With no selections, the country cards show N/A. Search again or choose **World** for the global trend.
- **Change time.** Type a recorded year in **Selected year**, the trend panel or either **Trend range** field. Try `-10000`, `10,000 BCE` or `10000 SM`. Use ↑/↓ and Enter for suggestions. Escape cancels an open list. The slider steps through observations in the current range. A year outside the range extends it. Editing the endpoints keeps the selected year inside them. **All years** restores the full interval.
- **Compare trends.** Use **Show comparison above map** to move the trend panel. Adding a second place through search or changing the range with several places selected also brings it to the top. Switch between **Countries** and **World**, or **Linear** and **Logarithmic**. Drag to zoom and choose **Reset zoom** to return to the current range.
- **Inspect values.** Choose Top 5, 10 or 20. Open **Table** for exact chart values and press Escape to close. Zoom and pan the map independently. **Reset filters** restores the initial layout, zoom and selections.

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

## Project documentation

- [Demo guide](DEMO_GUIDE.md) for the three-minute walkthrough and offline backup
- [Design rationale](DESIGN_RATIONALE.md) for chart choices and changes after interviews
- [Usability sessions](USER_TESTING.md) for the tasks, participant responses and follow-up observations
- [Test report](TESTING_REPORT.md) for Node and Safari results and timing limitations
- [Accessibility evaluation](ACCESSIBILITY.md) for measured results and manual checks
