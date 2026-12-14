# Accessibility evaluation · Safari on macOS

The dashboard targets WCAG 2.2 AA. This is a scoped review. Full conformance has not been established. See TESTING_REPORT.md for the measured results.

## Implemented and examined

- **Structure and alternatives (1.1.1, 1.3.1, 4.1.2).** A skip link targets the main landmark. Native selects, range input and buttons expose labels. The year slider exposes a spoken year string. Chart tables have accessible names and scoped headers. Native dialogs support Escape. The KPI region is polite and search match counts use a status region.
- **Perception (1.4.1, 1.4.3, 1.4.11).** Checks, line symbols, line styles, pressed states, exact values and tables supplement color. The measured text minimum was 5.58:1 for the sampled default HTML elements. The blue focus outline measured 7.56:1 against white. Sampled bars measured at least 3.65:1 against their tracks. Similar map classes and outline visibility still need review. The table is the reliable exact-value alternative.
- **Keyboard and pointer (2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.11, 2.5.7).** Search plus Enter selects a country. Use the range endpoints for temporal exploration. Zoomed maps offer pan buttons. The search field displayed a blue focus ring in Safari. The table close button received focus, and Escape returned it to the opener. Test all paths for obscured focus, including long menus.
- **Reflow (1.4.4, 1.4.10).** Five widths were tested for page overflow. Wide tables can require local scrolling. A double-font simulation excluded SVG and Plotly descendants. It measured page width only.
- **Motion.** A reduced-motion media rule disables transitions, CSS animations and smooth scrolling. The Safari runner checks those declarations in isolation. It does not change system settings.

## Manual verification steps

### 1. Local HTTP and console

1. In the extracted folder run `npm install`, then `npm run dev`. Open the exact URL printed by Vite in Safari.
2. Open Web Inspector with Option–Command–I. If unavailable, enable the web developer features in Safari’s Advanced settings. In Network, reload and confirm population.csv and countries.geojson load successfully. Verify Indonesia shows 281,190,068 for 2023.
3. Open Console, change the year to 2000, choose a map country, switch to World, zoom and reset. Record errors or missing assets. Repeat on `npm run build` followed by `npm run preview` and on the intended Pages URL.

### 2. Keyboard and focus

1. Open Explorer.html or the served page. Use Option–Tab if Tab skips links and buttons in Safari. Shift reverses navigation. Activate Skip to filters with Return.
2. Find Search countries, type Japan and press Return. Check its focus chip, growth card and line. Try a partial search, Tab to a result, then Escape. Confirm focus stays visible and the menu closes.
3. Reach the year slider, press Left once from 2023 and check that the selected year is 2022. Navigate to each Table button, press Return, then Escape. Confirm focus returns to its opener.
4. Zoom the map, activate each pan direction, reset, then activate ranking bars and trend controls. Verify no keyboard traps or hidden focus. Hover a country and press Escape to check dismissal. Review tooltip persistence and hoverability separately.

### 3. VoiceOver in Safari · Pending

1. Start from the normal dashboard. Turn on VoiceOver with Command–F5, using Fn if needed. VO below means Control–Option.
2. Use VO–U to open the rotor. Inspect headings and landmarks. Navigate to the main content and verify the chart headings are meaningful.
3. Use VO–Right Arrow to reach search. Interact using VO–Shift–Down Arrow if required. Type Japan and press Return. Listen for meaningful result and KPI updates without duplicated or stale speech.
4. Navigate to the year slider and change it. Check that VoiceOver speaks the year rather than only the numeric index. Test 10,000 BCE and year 0.
5. Activate a Table button with VO–Space. Interact with the table, navigate cells and verify the country, year and people headers supply context. Check Fiji in 10,000 BCE is announced as unavailable. Press Escape and confirm focus returns.
6. Record the exact spoken output and any missing context. Restore the original VoiceOver state. An accessibility-tree label alone cannot establish spoken behavior.

### 4. Native text enlargement and reflow

1. Use Safari’s View menu to increase text size only, holding Option if required, to approximately 200%. Separately try browser zoom to 200% and 400% from a 1280-pixel-wide content area.
2. Check headings, chips, year menus, exact numbers, chart ticks, legends and dialogs at each setting. Try five long country names and Top 20. Check clipping, overlap, loss of functionality and horizontal scrolling outside charts or tables.
3. Reset zoom with Command–0. Record the settings and any failed view.

### 5. Motion, color and contrast

1. Note the current macOS setting in System Settings → Accessibility → Display. Enable Reduce motion, reload and try selection, zoom, reset and dialogs. Verify no nonessential animation or smooth scrolling. Restore the original setting.
2. Use a contrast analyzer on default, hover, active and focus states, including native controls and SVG graphics. Check 4.5:1 for normal text, 3:1 for large text and 3:1 for required graphical and control boundaries.
3. Inspect the map in grayscale and with color-vision simulation. Check whether focus, missing records and low values can be distinguished. Confirm exact values are available in tables. File unresolved differences in the issue log in USER_TESTING.md.

| Build | Environment | Step | Expected | Observed | Status | Follow-up |
|---|---|---|---|---|---|---|
| | | | | | | |
