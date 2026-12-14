# Live demo and defence

Group 6 – MUNGKENNN · Track D · Submission 15 December 2026, 23:59 WIB · Demo 16 December 2026

## Before presenting

Build and open the preview URL. Keep a local copy of dist and test the projector at 1920 × 1080. Reload with internet disconnected, check the map and trend, then reset. Use only real findings from completed user sessions.

## Three-minute walkthrough

| Time | Action | Point to make |
|---|---|---|
| 0:00–0:25 | Show the initial 2023 overview. Open the ranking table. | India leads at 1,438,069,597. Ranked length makes the narrow lead over China easier to judge than the shared map class. |
| 0:25–0:55 | Choose 2000. Observe the map, first bar and Indonesia KPI. | China now leads. Indonesia has 216,077,789 people. The growth baseline stays at 1950. |
| 0:55–1:25 | Click China, then Focus Indonesia. Compare the curves and switch to logarithmic. | Selection updates the focus while retaining comparisons. Equal log steps represent equal ratios. |
| 1:25–1:55 | Restore linear scale, switch to World, select All years, drag to zoom, then reset zoom. | Early observations are unevenly spaced. Markers represent estimates. No intermediate counts were generated. |
| 1:55–2:20 | Choose 10,000 BCE and search for Fiji using Enter. | Missing counts appear as N/A. The map uses modern outlines even for historical estimates. |
| 2:20–3:00 | Reset, show Asia in the continent panel, Tab to Table, press Enter and Escape. | The table provides exact numbers and keyboard access. Explain one observed usability issue and its retest if available. |

## Defence prompts

**Why keep a map?** It shows spatial patterns. For precise comparisons use the ranking and tables. Large land area can attract attention even when population is modest.

**How do you avoid double counting?** World and the six continents are independent source series. The ranking excludes aggregates. No total is computed from the full entity list.

**Why does the slider move by different time spans?** It visits observed years in order. The chart positions observations by elapsed time. Year 0 is kept as recorded.

**What does growth mean?** Subtract the starting population from the selected population, divide by the positive starting value and multiply by 100. This gives cumulative percentage change. Both endpoints are required.

**Why cap the comparison?** Five lines limit overlap and keep symbols distinguishable. World has its own view to preserve country-level detail.

**What remains uncertain?** Ancient values are estimates and some territories lack boundaries. The interface targets WCAG 2.2 AA. Report only completed accessibility checks and genuine participant evidence.
