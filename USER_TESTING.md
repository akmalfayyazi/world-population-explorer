# Moderated usability test

## Objectives

Check whether readers can find exact counts, compare change, interpret map shading and missing observations, follow linked updates and complete a keyboard-only task. Identify where the interface causes hesitation or errors.

## Participant sheet

Assign a random participant code. Record only what is useful for the test. Do not collect names, contact details, diagnoses or credentials.

| Participant code | Date | Browser and viewport | Input method | Chart familiarity, optional | Consent to anonymous notes | Build |
|---|---|---|---|---|---|---|
| A01 | 2026-12-14 | Chrome, 2133 × 1200 | Trackpad, keyboard only for S6 | Often | Yes, verbal | Before fixes |
| A02 | 2026-12-14 | Chrome, 2133 × 1200 | Trackpad, keyboard only for S6 | Often | Yes, verbal | Before fixes |
| A03 | 2026-12-14 | Chrome, 2133 × 1200 | Trackpad, keyboard only for S6 | Rarely | Yes, verbal | Before fixes |
| A04 | 2026-12-14 | Chrome, 2133 × 1200 | Trackpad, keyboard only for S6 | Often | Yes, verbal | Before fixes |
| A05 | 2026-12-14 | Chrome, 2133 × 1200 | Trackpad, keyboard only for S6 | Often | Yes, verbal | Before fixes |
| B01 | 2026-12-15 | Chrome, 2133 × 1200 | Trackpad for S1–S5 and S7, keyboard only for S6 | Often | Yes, verbal | After fixes |
| B02 | 2026-12-15 | Chrome, 2133 × 1200 | Trackpad for S1–S5 and S7, keyboard only for S6 | Rarely | Yes, verbal | After fixes |
| B03 | 2026-12-15 | Chrome, 2133 × 1200 | Trackpad for S1–S5 and S7, keyboard only for S6 | Often | Yes, verbal | After fixes |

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
| A01 | S1 | 22:32:00 | 22:32:08 | 0 | 8 | “india, 1.438 miliar” | Independent success | None |
| A01 | S2 | 22:32:30 | 22:32:45 | 0 | 15 | “216.078 juta penduduk” | Independent success | None |
| A01 | S3 | 22:33:02 | 22:33:10 | 0 | 8 | “india kenaikannya lebih dari indonesia” | Independent success | None |
| A01 | S4 | 22:33:13 | 22:33:14 | 0 | 1 | “asia” | Independent success | None |
| A01 | S5 | 22:33:16 | 22:33:50 | 0 | 34 | “yang pasti nilai world population berubah, terus sekarang china nomer satu” | Independent success | None |
| A01 | S6 | 22:33:55 | 22:34:09 | 0 | 14 | “ini harus close indonesia sama india dulu ya berarti, nah udah terus buka tabel, terus close, terus refresh ya” | Independent success | None |
| A01 | S7 | 22:34:09 | 22:34:43 | 0 | 34 | “ohh ini fiji belum ada 10.000SM masehi” | Independent success | None |
| A02 | S1 | 22:40:00 | 22:40:06 | 0 | 6 | “india, 1.438 miliar” | Independent success | None |
| A02 | S2 | 22:40:10 | 22:40:20 | 0 | 10 | “216.078 juta penduduk” | Independent success | None |
| A02 | S3 | 22:40:20 | 22:40:37 | 0 | 17 | “india” | Independent success | None |
| A02 | S4 | 22:40:37 | 22:40:54 | 0 | 17 | “asia” | Independent success | None |
| A02 | S5 | 22:40:54 | 22:41:04 | 0 | 10 | “angka-angka berubah sama china top 1" | Independent success | None |
| A02 | S6 | 22:41:04 | 22:41:41 | 0 | 37 | "ini pake tab kan berarti” | Independent success | None |
| A02 | S7 | 22:41:41 | 22:42:23 | 0 | 42 | “ini fiji berarti belum ditemuka 10.000SM soalnya datanya ga ada” | Independent success | None |
| A03 | S1 | 22:47:23 | 22:47:55 | 0 | 32 | “india, 1.438 miliar” | Independent attempt | None |
| A03 | S2 | 22:47:55 | 22:48:12 | 0 | 17 | “216.078 juta penduduk” | Independent attempt | None |
| A03 | S3 | 22:48:12 | 22:48:29 | 0 | 17 | "india" | Independent attempt | None |
| A03 | S4 | 22:48:29 | 22:49:09 | 0 | 40 | “asia” | Independent attempt | None |
| A03 | S5 | 22:49:09 | 22:49:24 | 0 | 15 | "semua nilai di dashboard gasih, ini keliatan china no 1 | Independent attempt | None |
| A03 | S6 | 22:49:24 | 22:50:44 | 0 | 80 | "ga bisa ga sih ini masa pake keyboard doang" | Assisted attempt | Prompted to use Tab and Shift+Tab |
| A03 | S7 | 22:50:44 | 22:50:58 | 0 | 14 | "ini fiji ga ada datanya" | Independent attempt | None |
| A04 | S1 | 22:55:58 | 22:56:02 | 0 | 4 | “india, 1.438 miliar” | Independent attempt | None |
| A04 | S2 | 22:56:02 | 22:56:12 | 0 | 10 | “216.078 juta penduduk” | Independent attempt | None |
| A04 | S3 | 22:56:12 | 22:56:27 | 0 | 15 | "india" | Independent attempt | None |
| A04 | S4 | 22:56:27 | 22:56:49 | 0 | 22 | “asia” | Independent attempt | None |
| A04 | S5 | 22:56:49 | 22:56:57 | 0 | 8 | "populasi dunia, populasi indonesia, angka-angka lainnya berubah. China paling banyak" | Independent attempt | None |
| A04 | S6 | 22:56:57 | 22:58:02 | 0 | 65 | "hah gimana caranya" | Assisted attempt | Prompted to use Tab and Shift+Tab |
| A04 | S7 | 22:58:02 | 22:58:27 | 0 | 25 | "fiji ga ada datanya di 10.000SM | Independent attempt | None |
| A05 | S1 | 23:03:27 | 23:03:37 | 0 | 10 | “india, 1.438 miliar” | Independent attempt | None |
| A05 | S2 | 23:03:37 | 23:03:44 | 0 | 7 | “216.078 juta penduduk” | Independent attempt | None |
| A05 | S3 | 23:03:44 | 23:03:47 | 0 | 3 | "india keliatan nih grafiknya" | Independent attempt | None |
| A05 | S4 | 23:03:47 | 23:03:51 | 0 | 4 | “asia” | Independent attempt | None |
| A05 | S5 | 23:03:51 | 23:04:03 | 0 | 12 | "angka populasi berubah. china nomer 1" | Independent attempt | None |
| A05 | S6 | 01:00:03 | 01:00:43 | 0 | 40 | "hmm bentar pake tab bisa ga ya" | Independent attempt | None |
| A05 | S7 | 01:00:43 | 01:01:00 | 0 | 17 | "kayanya fiji ga ada datanya ini" | Independent attempt | None |
| B01 | S1 | 01:01:00 | 01:01:09 | 0 | 9 | “india, 1.438 miliar” | Independent attempt | None |
| B01 | S2 | 01:01:09 | 01:01:18 | 0 | 9 | “216.078 juta penduduk” | Independent attempt | None |
| B01 | S3 | 01:01:18 | 01:01:29 | 0 | 11 | "india" | Independent attempt | None |
| B01 | S4 | 01:01:29 | 01:01:34 | 0 | 5 | “asia” | Independent attempt | None |
| B01 | S5 | 01:01:34 | 01:01:44 | 0 | 10 | "jumlah populasi dunia, china peringkat 1" | Independent attempt | None |
| B01 | S6 | 01:01:44 | 01:02:02 | 0 | 18 | "oke udah" | Independent attempt | None |
| B01 | S7 | 01:02:02 | 01:02:12 | 0 | 10 | "fiji belum ada ada penduduknya 10.000SM" | Independent attempt | None |
| B02 | S1 | 01:05:00 | 01:05:02 | 0 | 2 | “india, 1.438 miliar” | Independent attempt | None |
| B02 | S2 | 01:05:02 | 01:05:07 | 0 | 5 | “216.078 juta penduduk” | Independent attempt | None |
| B02 | S3 | 01:05:07 | 01:05:27 | 0 | 20 | "india" | Independent attempt | None |
| B02 | S4 | 01:05:27 | 01:05:28 | 0 | 1 | “asia” | Independent attempt | None |
| B02 | S5 | 01:05:28 | 01:05:40 | 0 | 12 | "jumlah populasi dunia, china no 1 | Independent attempt | None |
| B02 | S6 | 01:05:40 | 01:06:15 | 0 | 35 | "pake apa ini pindah pindahnya" | Independent attempt | None |
| B02 | S7 | 01:06:15 | 01:06:27 | 0 | 12 | "fiji belum ada datanya di 10.000SM" | Independent attempt | None |
| B03 | S1 | 01:10:00 | 01:10:07 | 0 | 7 | “india, 1.438 miliar” | Independent attempt | None |
| B03 | S2 | 01:10:07 | 01:10:15 | 0 | 8 | “216.078 juta penduduk” | Independent attempt | None |
| B03 | S3 | 01:10:15 | 01:10:23 | 0 | 8 | "india lah keliatan" | Independent attempt | None |
| B03 | S4 | 01:10:23 | 01:10:26 | 0 | 3 | “asia” | Independent attempt | None |
| B03 | S5 | 01:10:26 | 01:10:40 | 0 | 14 | "jumlah penduduknya berubah sama paling atas china" | Independent attempt | None |
| B03 | S6 | 01:10:40 | 01:11:00 | 0 | 20 | "ohh pencet tab shift tab" | Independent attempt | None |
| B03 | S7 | 01:11:00 | 01:11:21 | 0 | 21 | "ga ada datanya nih populasi fiji 10.000 tahun lalu" | Independent attempt | None |

### Interview results

| Code | S1 (s) | S2 (s) | S3 (s) | S4 (s) | S5 (s) | S6 (s) | S7 (s) | Recorded observations |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| A01 | 8 | 15 | 8 | 1 | 34 | 14 | 34 | All tasks attempted without assistance. |
| A02 | 6 | 10 | 17 | 17 | 10 | 37 | 42 | All tasks attempted without assistance. |
| A03 | 32 | 17 | 17 | 40 | 15 | 80 | 14 | S6: prompted to use Tab and Shift+Tab. |
| A04 | 4 | 10 | 15 | 22 | 8 | 65 | 25 | S6: prompted to use Tab and Shift+Tab. |
| A05 | 10 | 7 | 3 | 4 | 12 | 40 | 17 | All tasks attempted without assistance. |
| B01 | 9 | 9 | 11 | 5 | 10 | 18 | 10 | All tasks attempted without assistance. |
| B02 | 2 | 5 | 20 | 1 | 12 | 35 | 12 | All tasks attempted without assistance. |
| B03 | 7 | 8 | 8 | 3 | 14 | 20 | 21 | All tasks attempted without assistance. |

The updated notes record time and assistance but do not verify answer correctness for each task.

## Error log

| Code | Task | Elapsed time | Action or misunderstanding | Impact | Recovered how | Prompt given |
|---|---|---|---|---|---|---|
| A03 | S6 | 80 s | Questioned whether the task could be done using only the keyboard. | Needed a moderator prompt. | The notes record an assisted attempt. Recovery was not confirmed. | Use Tab and Shift+Tab. |
| A04 | S6 | 65 s | Asked how to do the keyboard-only task. | Needed a moderator prompt. | The notes record an assisted attempt. Recovery was not confirmed. | Use Tab and Shift+Tab. |
| A05 | S6 | 40 s | Hesitated and wondered aloud whether Tab would work. | Showed uncertainty about which key to use. | Attempted the task independently. The next action was not recorded. | None |
| B02 | S6 | 35 s | Asked which key to use to move between controls. | Showed uncertainty about switching between controls. | Attempted the task independently. The next action was not recorded. | None |

Elapsed time is the full task duration from the task table. The time at which each issue occurred was not recorded.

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
| A01 | 5, 5, 5, 5, 4, 1 | Setting the trend range to 10,000 BCE | A slider that is easier to use or a way to type the year | Improve keyboard accessibility. |
| A02 | 2, 5, 4, 5, 5, 3 | Comparing the India and Indonesia population trends | A modal should appear at the top when entering the trend range. | Show that modal at the top. |
| A03 | 5, 4, 5, 5, 5, 5 | Keyboard navigation | On-screen guidance or a feature that helps with navigation | Improve keyboard controls. |
| A04 | 5, 4, 5, 5, 4, 4 | Removing the only selected country without first selecting another | An × control should let the user remove the selection. | Make the values clickable to show exact counts. |
| A05 | 5, 5, 5, 5, 5, 4 | Comparing years further back than the current slider range | The user should be able to type a year directly. | Provide a slider or direct year entry. |
| B01 | 5, 5, 5, 5, 5, 5 | Keyboard controls | A short video at the start showing how to move between controls with Tab | Add a keyboard navigation tutorial. |
| B02 | 5, 5, 5, 5, 4, 3 | Keyboard controls | Arrow keys should move between controls. | Improve keyboard navigation. |
| B03 | 5, 5, 5, 5, 5, 4 | Keyboard controls | A single key should move to the previous control. | Improve keyboard navigation. |

### Interview ratings and suggestions

Ratings Q1–Q6 follow the order of the statements above.

| Code | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Participant suggestions |
|---|---:|---:|---:|---:|---:|---:|---|
| A01 | 5 | 5 | 5 | 5 | 4 | 1 | Extend the trend range to 10,000 BCE. Make the year slider easier to use or allow typing a year. Improve keyboard accessibility. |
| A02 | 2 | 5 | 4 | 5 | 5 | 3 | Improve the India–Indonesia population trend comparison. Show the modal immediately at the top when a trend range is entered. The third suggestion repeated the modal request. |
| A03 | 5 | 4 | 5 | 5 | 5 | 5 | Improve keyboard controls. Add guidance or in-app help. The third suggestion repeated the keyboard request. |
| A04 | 5 | 4 | 5 | 5 | 4 | 4 | Allow removing the only selected country in Compare without first adding another. Provide an × control to close the view. Make values clickable to reveal exact counts. |
| A05 | 5 | 5 | 5 | 5 | 5 | 4 | Allow comparisons further back in time because the slider covers a limited year range. Allow direct year entry. Provide a slider or typed input. |
| B01 | 5 | 5 | 5 | 5 | 5 | 5 | Keyboard controls were the hardest part. Suggested a short video tutorial at the start showing how to navigate with Tab. |
| B02 | 5 | 5 | 5 | 5 | 4 | 3 | Keyboard controls were the hardest part. Suggested arrow-key navigation. |
| B03 | 5 | 5 | 5 | 5 | 5 | 4 | Keyboard controls were the hardest part. Suggested a single key for moving to the previous control instead of a key combination. |

## Usability issues

Rate severity by impact. A blocker prevents completion, major requires assistance and minor causes recoverable friction.

| Issue ID | Evidence codes and task | Observed problem | Severity | Frequency | Proposed action |
|---|---|---|---|---|---|
| U1 | A03–A04 and B01–B03, S6 | Two initial participants needed a keyboard prompt. All follow-up participants named keyboard controls as their hardest step. | Major in the initial sessions | 2/5 needed prompting before the fixes, 0/3 afterward | Add visible keyboard instructions. |
| U2 | A02, S3 feedback | The participant wanted to reach the trend chart more easily after changing the comparison range. | Minor (before fixes) | 1/5 reported | Bring the trend panel above the map during comparison. |
| U3 | A01 and A05, year control feedback | Participants wanted to type years and reach earlier years more easily. | Minor (before fixes) | 2/5 reported | Add editable year controls with suggestions. |
| U4 | A04, country selection feedback | The participant had to add another country before removing the last selection. | Minor (before fixes) | 1/5 reported | Allow removing each selected country and add a single-country focus action. |

## Design improvement log

| Issue ID | Previous behavior | Change and reason | Owner | Revision | Retest task | Observed result | Status |
|---|---|---|---|---|---|---|---|
| U1 | Keyboard navigation depended on familiarity with Tab and Shift+Tab. | Added a bordered keyboard guide above the dashboard. | nazhif | `4485d55` | S6 | 3/5 attempted the task without assistance before the fixes and 3/3 afterward. All three follow-up participants still identified keyboard controls as the hardest part. | Retested |
| U2 | The trend chart was below the map and ranking. | Moved the trend panel above the map when comparison is active. | nazhif | `4485d55` | S3 | Median elapsed time was 15 s before the fixes and 11 s afterward. | Retested |
| U3 | Year selection relied on dropdowns or a slider. | Made the selected year and both trend range fields editable, with suggestions. | Seifeldein | `4485d55` | S7 | Median elapsed time was 25 s before the fixes and 12 s afterward. | Retested |
| U4 | The last selected country could not be removed. | Made every country chip removable and added Focus only. | Seifeldein | `4485d55` | S6 | The user successfully closed the tab for an irrelevant country while using the keyboard. | Retested |
