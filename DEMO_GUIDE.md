# World Population Explorer · Live demo

Group 6 – MUNGKENNN · Track D · Submission 15 December 2026, 23:59 WIB · Demo 16 December 2026

## Prepare

Run `npm ci`, `npm test` and `npm run safari` before presenting. Use `npm run preview` for the local production site. Keep **Explorer.html** ready for an offline demo if the network or server fails. **Safari-check.html** is the test runner. Check the projector at 1920 × 1080 and press **Reset filters** before starting.

## Three-minute walkthrough

| Time | Action | What to explain |
|---|---|---|
| 0:00–0:25 | Open **Country ranking → Table**. Read the first two rows and close with Escape. | In 2023 India had 1,438,069,597 people and China had 1,422,584,930. Both share the 1B+ map class. The table makes the difference visible. |
| 0:25–0:55 | Replace **Selected year** with `2000` and press Enter. Open **Indonesia data** and close it. | China now leads. Indonesia had 216,077,789 people. The map, bars, cards and trend guide follow the same year. |
| 0:55–1:30 | **Reset filters**. Choose **Show comparison above map**. Open the trend table and compare 1950 with 2023. Close it and switch to **Logarithmic**. | India gained 1,091,790,779 people and Indonesia gained 212,391,037. Indonesia’s +308.71% is cumulative growth relative to its own starting value. Equal log steps represent equal ratios. |
| 1:30–1:55 | Return to **Linear**, choose **World**, then **All years**. Drag across recent years and choose **Reset zoom**. | The chart spaces observations by elapsed time. The slider advances one recorded year at a time. Ancient estimates are uncertain. |
| 1:55–2:25 | Type `-10000` in **Selected year** and press Enter. Search for Fiji and choose **Focus only**. Open **Fiji data**, then close it and remove Fiji with ×. | N/A means the source has no observation for Fiji in 10,000 BCE. Removing the last chip clears country focus. The world figure remains available. |
| 2:25–3:00 | Reset. Point out the keyboard guide. In **Search countries**, type Japan and press Enter. Tab to **Japan data**, open it and press Escape. Reset again. | The search adds Japan and moves the trend above the map. In the keyboard task, two of five initial participants needed a prompt. None of the three follow-up participants did, though all three still called keyboard navigation the hardest step. |

In Safari use Option–Tab if Tab skips buttons. If the trend chart fails to draw, use its **Table** for the endpoint counts.

## Questions to expect

**How do we avoid double counting?** World and the six continents use their own published series. Country rankings exclude aggregates. Asia leads the 2023 continent table with 4,776,659,631 people.

**Why limit comparisons to five?** Different strokes and markers help distinguish overlapping curves. A sixth selection replaces the last chip. **Focus Indonesia** brings Indonesia to the front while keeping other selections within that limit.

**How reliable is the map?** It shows population counts within modern outlines for every year. Only 173 of 239 selectable places match boundaries. The map table distinguishes missing geometry from a missing count.

**What did the interviews establish?** The two groups differed in size and membership. Timings and prompts describe those sessions. The notes do not establish answer accuracy or prove the changes caused the differences.
