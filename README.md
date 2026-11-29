# 1600 Sprint

Private, local-first SAT practice companion for the December 5, 2026 exam. It does not guarantee a score.

## Hosted launch
Open https://sushxnthd.github.io/1600sprint/ after Pages deployment succeeds. In repository Settings → Pages, choose GitHub Actions as the source. Then run the Publish 1600 Sprint workflow from Actions if it did not trigger automatically. Private repository Pages requires an eligible GitHub plan; the published application is normally public. The workflow stages only index.html and tutor.html, never the private README or local progress.

## Local launch
Download both HTML files to the same folder and open index.html in Chrome or Edge. The exam screen has a 32-minute Reading and Writing module (27 questions) or a 35-minute Math module (22 questions), shortened sprints, flags, answer elimination, a countdown, notes, a question navigator, delayed feedback and correction logging. The calculator opens external Desmos rather than embedding the official app. tutor.html contains the original adaptive individual-question tutor and shares browser storage on the hosted origin. Export progress JSON after each study session.

## What is implemented
- 52 authored items and 136 programmatically generated math variants (188 items total); not official questions or calibrated difficulty.
- Random answer order, per-question elapsed time, confidence, first-attempt accuracy and adaptive skill prioritization.
- Error cause and prevention rule logging; incorrect and uncertain items become due after 20 minutes, certain correct items after 24 hours. Delayed success and five non-guessed first-attempt correct answers in a row give provisional mastery.
- Official practice coaching: links to the Educator Question Bank, Bluebook and a third-party practice interface; log outcomes, skill, optional source ID and your own prevention rule without copying questions.
- No dependencies, backend, API key or automatic upload. Progress stays in local browser storage and export files.

## Baseline and plan
Practice 4: RW 43/54; Math 38/44. The adaptive priority prior is based on the previous diagnostic and Bluebook domain indicators, not an official scoring algorithm. Most errors were independently correctable on reattempt, per the student. Use official timed mocks as the measure of progress.

Nov 29–30: unseen Bluebook mocks, blind reattempts, error log, targeted drills. Dec 1–4: targeted maintenance, full sleep and board preparation. No mandatory videos. Review every flagged answer and use spare module time to verify independently.

## Provenance and limits
The original items are authored independently. Generated items are parameterized practice variants, not independent calibrated measurements. Official question content is not bundled, scraped or reproduced. A private repository does not confer permission to reproduce copyrighted question banks. See [official SAT practice](https://satsuite.collegeboard.org/practice) and [Educator Question Bank](https://satsuiteeducatorquestionbank.collegeboard.org/digital/search). ModuleDrill is linked only; no upstream code is vendored. No verified API integration or direct score prediction.

## Verification
JavaScript parsed successfully. The initial 182 item IDs are unique; every item has four distinct options and an in-range answer index. A lightweight mock-DOM test exercised initialization, start, correct submission, next unseen item, skip and dashboard rendering. The exam screen also passed simulated interaction checks for module start, navigation, marking, answer persistence, completion and logging. Real Chrome/Edge, local-storage persistence, import/export and visual behavior have not yet been browser-tested. Pages activation and live deployment have not been confirmed. These checks do not establish psychometric validity.
