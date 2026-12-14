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

The first chip, warm accent, solid outline, bold ranking row and first solid trend line identify focus. Other selections use checks, dashed outlines and different line symbols. Focus styling follows the role when countries are reordered. Map fill always encodes magnitude. World has its own view so its larger scale cannot flatten the country lines. The slider steps evenly through observations, while the trend preserves real differences in elapsed time. Negative labels, marker hover and tables expose the underlying dates.

The linear scale starts at zero for positive counts. Log mode emphasizes ratios, which helps compare differently sized populations. Only positive counts can appear there. Percent change can be large for a small baseline. Read both counts before interpreting it. Independent sparklines convey direction only. A five-country cap reduces overlap, and a longer ranking takes more vertical space. A selected country can fall outside the Top N without changing the ranking.
