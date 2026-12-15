# Accessibility evaluation · Safari on macOS

The dashboard targets WCAG 2.2 AA. This is a scoped review. Full conformance has not been established. See the [test report](TESTING_REPORT.md) for the measured results.

## Evidence from the current build

On 15 December 2026, Safari 26.1 on macOS 26.1 passed all 40 automated dashboard checks at `9bba55b`. The following results describe the accessibility-related subset.

| Area | Evidence | Limits |
|---|---|---|
| Structure and tables (1.1.1, 1.3.1, 4.1.2) | The runner found one H1, a main landmark and labels or text on controls. The focused country, map, ranking, trend and continent tables contained rows and scoped headers. | VoiceOver speech and the quality of each accessible name need review. |
| Focus (2.1.1, 2.4.3, 2.4.7) | After the runner focused each table opener, opened its dialog and activated Close, focus returned to that opener in all five cases. | Check Escape, full keyboard paths and obscured focus manually. |
| Color (1.4.1, 1.4.3, 1.4.11) | The minimum among 106 sampled HTML text elements was 5.58:1. Node palette checks measured 7.56:1 for blue focus on white and at least 3.65:1 for sampled bars on tracks. | The text sample excludes SVG. Review adjacent map classes, selection outlines and interaction states separately. |
| Reflow (1.4.4, 1.4.10) | Bar tracks aligned and document width stayed within 1920, 1280, 768, 390 and 320 CSS pixels. Simulating double text at 1280 pixels produced no page overflow. | The simulation excluded SVG and Plotly descendants. Width checks can miss clipping or overlap. |
| Motion | The runner applied the reduced-motion CSS in isolation. Source review also found a system preference check before the trend panel's 240 ms animation. | The runner did not change macOS settings or verify the animation under that setting. |

## Interaction design

- **Skip to filters** targets the main landmark. The visible guide explains Tab, Shift+Tab and Enter. Search reports match counts through a status region. The population cards use a polite live region.
- The editable year controls use a combobox and listbox with an active option. Invalid entries link to an alert. The slider exposes the formatted year through its value text.
- Country search and ranking buttons offer alternatives to clicking map polygons. Zoomed maps expose pan buttons. Trend range inputs offer an alternative to dragging for time selection. Tables provide exact values alongside color, symbols and line patterns.
- In the keyboard-only task, two of five initial participants needed a prompt and none of three follow-up participants did. All three follow-up participants still named keyboard controls as their hardest step. See [USER_TESTING.md](USER_TESTING.md).

## Manual verification procedure

The automated run did not cover the full keyboard sequence, VoiceOver speech, native browser zoom or system motion settings. The steps below describe how to check those areas.

### 1. Local HTTP and console

1. From the project root run `npm ci`, then `npm run dev`. Open the exact URL printed by Vite in Safari.
2. Open Web Inspector with Option–Command–I. If unavailable, enable the web developer features in Safari’s Advanced settings. In Network, reload and confirm population.csv and countries.geojson load successfully. Verify Indonesia shows 281,190,068 for 2023.
3. Open Console, change the year to 2000, choose a map country, switch to World, zoom and reset. Record errors or missing assets. Repeat on `npm run build` followed by `npm run preview` and on the intended Pages URL.

### 2. Keyboard and focus

1. Open Explorer.html or the served page. Use Option–Tab if Tab skips links and buttons in Safari. Use Shift+Tab to move backward. Activate Skip to filters with Return.
2. Find Search countries, type Japan and press Return. Check its focus chip, growth card and line. Tab to **Japan data**.
3. Open the table with Return and close it with Escape. Confirm focus returns. Try a partial search, Tab to a result, then press Escape. Confirm the list closes and focus returns to search. Replace the query with Japan and Tab through the result to **Focus only**. Activate it, then remove the last chip. Verify focus returns to search, the country cards show N/A and the Countries view offers a way forward.
4. Reset. Use ↑/↓ in **Start year**, then Escape to cancel. Enter `10000 SM` and press Return. Check for **10,000 BCE**, the pressed state of **Show comparison above map** and the trend heading before the map. Use the toggle to restore the map-first order.
5. Try `2024` in **Selected year**. Check the error and correct it to `2023`. Press Left on the slider and verify 2022 in both selected-year fields. Check that long suggestion lists keep the active item visible.
6. Open each chart table and **About the data**, then press Escape. Check focus return. Zoom the map, activate each pan direction, reset, then activate ranking bars and trend controls. Check for keyboard traps, hidden focus and tooltip dismissal.

### 3. VoiceOver in Safari

1. Start from the normal dashboard. Turn on VoiceOver with Command–F5, using Fn if needed. VO below means Control–Option.
2. Use VO–U to open the rotor. Inspect headings and landmarks. Navigate to the main content and verify the chart headings are meaningful.
3. Use VO–Right Arrow to reach search. Interact using VO–Shift–Down Arrow if required. Type Japan and press Return. Listen for meaningful result and KPI updates without duplicated or stale speech.
4. Navigate to the year slider and change it. Check that VoiceOver speaks the year rather than only the numeric index. Test 10,000 BCE and year 0.
5. Select Fiji and set the year to 10,000 BCE. Activate **Fiji data** with VO–Space. Check that the dialog identifies Fiji, that the Year and People headers supply context and that the N/A value is understandable. Press Escape and confirm focus returns.
6. Record the exact spoken output and any missing context. Restore the original VoiceOver state. An accessibility-tree label alone cannot establish spoken behavior.

### 4. Native text enlargement and reflow

1. Use Safari’s View menu to increase text size only, holding Option if required, to approximately 200%. Separately try browser zoom to 200% and 400% from a 1280-pixel-wide content area.
2. Check headings, chips, year menus, exact numbers, chart ticks, legends and dialogs at each setting. Try five long country names and Top 20. Check clipping, overlap, loss of functionality and horizontal scrolling outside charts or tables.
3. Reset zoom with Command–0. Record the settings and any failed view.

### 5. Motion, color and contrast

1. Note the current macOS setting in System Settings → Accessibility → Display. Enable Reduce motion, reload and try selection, zoom, reset and dialogs. Verify no nonessential animation or smooth scrolling. Restore the original setting.
2. Use a contrast analyzer on default, hover, active and focus states, including native controls and SVG graphics. Check 4.5:1 for normal text, 3:1 for large text and 3:1 for required graphical and control boundaries.
3. Inspect the map in grayscale and with color-vision simulation. Check whether focus, missing records and low values can be distinguished. Confirm exact values are available in tables.
