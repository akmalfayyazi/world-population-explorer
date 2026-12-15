# Design rationale

Students, lecturers and non-specialist readers need to locate a value, compare countries and understand a long historical record during a short demonstration. The dashboard opens with the original Assignment 2 focus on Indonesia and global context. India supplies a second series for immediate comparison.

| Question | View and encoding | Action |
|---|---|---|
| How has the world changed? | World line, numeric time and people | Switch to World, widen range |
| Which places lead? | Sorted horizontal bars on one zero baseline | Change year or list size |
| How do growth patterns differ? | Common axes, direct year observations, distinct symbols and strokes | Add countries, compare slopes or switch scale |
| Where are large populations? | Equal Earth choropleth, fixed ordered teal classes | Hover, select, zoom or inspect table |
| How does Indonesia compare? | Focus count, cumulative growth and country curves | Focus Indonesia, select another chip to compare the same endpoints |
| Which continent is largest? | Descending bars on a separate common zero baseline | Change year and inspect the published totals |

Entity and Code are nominal labels and join keys. Year is a temporal interval variable with irregular spacing. Population is a ratio-scale count of people. Only counts and their documented change are encoded.

## Perception and coordination

Aligned bars preserve length judgments. The geographic overview supports location, while ranking and tables support precise comparisons. Area can draw attention to physically large countries, and tiny islands may disappear at this scale. Fixed bins retain the same meaning across dates at the cost of within-bin precision. Darker shades represent larger totals. Gray, the table and hover text distinguish unavailable values.

The first chip, warm accent, solid outline, bold ranking row and first solid trend line identify focus. Other selections use checks, dashed outlines and different line symbols. Focus styling follows the role when countries are reordered. Map fill always encodes magnitude. World has its own view so its larger scale cannot flatten the country lines. The slider steps evenly through observations, while the trend preserves real differences in elapsed time. BCE labels, marker hover and tables expose the underlying dates.

The linear scale starts at zero for positive counts. Log mode emphasizes ratios, which helps compare differently sized populations. Only positive counts can appear there. Percent change can be large for a small baseline. Read both counts before interpreting it. Independent sparklines convey direction only. A five-country cap reduces overlap, and a longer ranking takes more vertical space. A selected country can fall outside the Top N without changing the ranking.

## Changes after usability interviews

The initial view keeps the map and ranking first. The changes in `4485d55` let readers bring a comparison forward, edit dates directly and clear a selection. The [session log](USER_TESTING.md) records five initial participants and three different follow-up participants.

| Observation | Design decision | Remaining trade-off |
|---|---|---|
| U1 · Two initial participants needed a keyboard prompt. | A visible guide lists Tab, Shift+Tab and Enter. The focused country's data button opens a one-row table. | All three follow-up participants attempted S6 independently but still found keyboard controls hardest. |
| U2 · A participant wanted easier access to the trend after editing the range. | **Show comparison above map** moves the trend to a full-width first row. Adding another country through search or changing the range with multiple selections also activates it. | Moving the chart changes reading order. Users can toggle the layout back. Map and ranking clicks change focus without forcing a layout change. |
| U3 · Two participants wanted faster access to earlier years. | Editable year fields offer suggestions. The trend panel repeats the selected year so users can update the guide beside the chart. | Only recorded dates are valid. A date may exist for just one place. For example, 1555 has a Macao count but no World count. |
| U4 · The last chip previously could not be removed. | Every chip has a remove button. **Focus only** replaces the selection with one search result. | With no country selected, country cards show N/A. The trend prompts users to search or choose World. |

The median time for the comparison task fell from 15 to 11 seconds across groups. The median time for the Fiji lookup was 25 seconds in the initial group and 12 seconds in the follow-up group. Different participants took part in the two rounds, and the notes do not establish answer accuracy.

## Reading the scales

Each bar panel scales its longest bar to the largest available value for that year. Compare lengths within one panel and year. Use the tables for comparisons across panels or dates. For example, India and China occupy the same 1B+ map class in 2023, yet the ranking table shows a difference of 15,484,667 people.
