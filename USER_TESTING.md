# Moderated usability test

## Objectives

Check whether readers can find exact counts, compare change, interpret map shading and missing observations, follow linked updates and complete a keyboard-only task. Identify where the interface causes hesitation or errors.

## Participant sheet

Assign a random participant code. Record only what is useful for the test. Do not collect names, contact details, diagnoses or credentials.

| Participant code | Date | Browser and viewport | Input method | Chart familiarity, optional | Consent to anonymous notes | Build |
|---|---|---|---|---|---|---|
| | | | | | | |

## Procedure

1. Explain that participation is voluntary, the dashboard is being evaluated and the participant may stop at any time. Ask for permission to take anonymous notes. Do not record the screen or audio without separate consent.
2. Open a fresh build and check the data have loaded. Offer the participant their preferred input method. Ask them to think aloud if comfortable. Avoid demonstrating the controls.
3. Reset before each task. Read one scenario, then start timing when the participant begins. Stop on their final answer or decision to abandon. Ask what evidence they used. Record assistance separately.
4. Mark independent success, assisted success, incorrect or abandoned. Use the answer key only after the participant answers. Record wrong turns even after recovery.
5. Ask the feedback questions, thank the participant and keep notes outside the public repository. Prioritize improvements and repeat affected tasks with the revised build.

## Scenarios to read aloud

1. Which country had the most people in 2023? Give its exact population.
2. Find Indonesia’s population in 2000.
3. Compare Indonesia and India from 1950 to 2023. Which gained more people in absolute terms? Show the evidence.
4. Which continent had the largest population in 2023?
5. Move from 2023 to 2000. Describe two views that changed and identify the new leading country.
6. Using only the keyboard, focus Japan, open its country data table, close it and reset the dashboard.
7. Look up Fiji in 10,000 BCE. What does the displayed value tell you?

## Facilitator key

1. India, 1,438,069,597.
2. 216,077,789 people.
3. India. Check the difference between each series' endpoints using the trend table. A percentage alone does not establish absolute change.
4. Asia, 4,776,659,631 in the OWID series.
5. China leads. Accept any two correct changes in the KPI counts, map classes, ranking, region values or trend guide.
6. Observe keyboard-only focus, dialog open and close and return to Indonesia, 2023.
7. No observation is available. Zero cannot be inferred.

## Task completion and time on task

Use one row per participant and task. Record elapsed seconds as stop minus start, excluding interruptions. Keep abandoned times separate.

| Code | Task | Start | Stop | Paused seconds | Elapsed seconds | Answer and evidence | Outcome | Assistance |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

### Interview results

| Code | S1 (s) | S2 (s) | S3 (s) | S4 (s) | S5 (s) | S6 (s) | S7 (s) | Recorded observations |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| A01 | 8 | 15 | 8 | 1 | 34 | 14 | 34 | S5: identified ranking and trend. S6: failed. S7: mentioned population trends. |
| A02 | 6 | 10 | 17 | 17 | 10 | 37 | 42 | S6: succeeded. S7: reported that Fiji was not yet available. |
| A03 | 32 | 17 | 17 | 40 | 15 | — | 14 | S6 entry recorded as `1.20`. |
| A04 | 4 | 10 | 15 | 22 | 8 | — | 25 | S6 entry recorded as `1.05`. |
| A05 | 10 | 7 | 3 | 4 | 12 | 40 | 34 | — |

The S6 entries for A03 and A04 need confirmation before conversion to seconds. Outcomes and assistance are only recorded where the interview notes specify them.

## Error log

| Code | Task | Elapsed time | Action or misunderstanding | Impact | Recovered how | Prompt given |
|---|---|---|---|---|---|---|
| | | | | | | |

## Feedback questionnaire

Rate each statement from 1 (strongly disagree) to 5 (strongly agree), or skip if inapplicable.

- I could tell which country and year were active.
- I could find exact population counts.
- I could explain the difference between a gray country and a pale teal country.
- I could compare trends and explain the growth period.
- I could recover from an unwanted selection.
- I could complete the keyboard task.

Which step took the most effort? What did you expect instead? What one change would help you most?

| Code | Ratings in order | Hardest step | Expected behavior | Suggested change |
|---|---|---|---|---|
| | | | | |

### Interview ratings and suggestions

Ratings Q1–Q6 follow the order of the statements above.

| Code | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Participant suggestions |
|---|---:|---:|---:|---:|---:|---:|---|
| A01 | 5 | 5 | 5 | 5 | 4 | 1 | Extend the trend range to 10,000 BCE. Make the year slider easier to use or allow typing a year. Improve keyboard accessibility. |
| A02 | 2 | 5 | 4 | 5 | 5 | 3 | Improve the India–Indonesia population trend comparison. Show the modal immediately at the top when a trend range is entered. The third suggestion repeated the modal request. |
| A03 | 5 | 4 | 5 | 5 | 5 | 5 | Improve keyboard controls. Add guidance or in-app help. The third suggestion repeated the keyboard request. |
| A04 | 5 | 4 | 5 | 5 | 4 | 4 | Allow removing the only selected country in Compare without first adding another. Provide an × control to close the view. Make values clickable to reveal exact counts. |
| A05 | 5 | 5 | 5 | 5 | 5 | 4 | Allow comparisons further back in time because the slider covers a limited year range. Allow direct year entry. Provide a slider or typed input. |

## Usability issues

Rate severity by impact. A blocker prevents completion, major requires assistance and minor causes recoverable friction.

| Issue ID | Evidence codes and task | Observed problem | Severity | Frequency | Proposed action |
|---|---|---|---|---|---|
| | | | | | |

## Design improvement log

| Issue ID | Previous behavior | Change and reason | Owner | Revision | Retest task | Observed result | Status |
|---|---|---|---|---|---|---|---|
| | | | | | | | |
