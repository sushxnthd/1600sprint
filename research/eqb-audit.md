# Released-question snapshot audit — 2026-11-29

## Coverage and provenance
Read both indexes in [44fey/sat-practice-tool](https://github.com/44fey/sat-practice-tool): 596 reading and writing and 826 math records, 1,422 unique question IDs combined. The upstream repository reports filtering active Bluebook items; its snapshot is not a fresh live College Board verification. No question text, explanations, or answers are stored in this repository. Blob IDs: reading 20a09824ca8ddc257fb8a4b5af09584f3449738b; math f175293002f3dc7b27c463d1563c3ffa6d1cdabe. Normalize skill-label capitalization and trailing whitespace. 10 reading skills and 19 math skills. The aggregate CSV is derived from metadata, not an examination blueprint.

Reading: {"E":192,"M":194,"H":210}. Math: {"E":265,"M":299,"H":262}.

## Initial qualitative audit
16 targeted hard items, sampled from higher score-band records where available, not representative or exhaustive. Reviewed official-style rationales in the third-party snapshot. Derived reasoning patterns:
- Inferences: distinguish logically necessary implications from newly introduced details.
- Cross-text: distinguish qualification from rejection; independently verify both halves of a comparison.
- Words in context: infer meaning from contrast and restatement before checking definitions.
- Boundaries: match delimiters around nonessential asides; avoid punctuation inside essential name/identifier phrases.
- Form, Structure, and Sense: agreement with singular distributive subjects; distinguish plurality and possession.
- Command of Evidence: verify the evidence addresses the actual claim, especially motive versus outcome.
- Circles: unit-circle coordinates and angle interpretation.
- Trigonometry: complementary acute angles when sine and cosine are equal.
- Nonlinear functions: use symmetry of equal outputs; account for shifts and the requested output.
- Nonlinear equations: discriminate zero for one real solution; preserve coefficient signs.
- Linear systems: same coefficient ratios with inconsistent constants imply no solution.
- Conditional probability: use the conditioning group's total.
No prevalence estimates for these patterns from 16 examples.

## Student plan
Bluebook Practice 4: 43/54 RW and 38/44 Math. Most misses reportedly corrected without answer key. Prioritize verified execution, grammar, cross-text, vocabulary, hard algebra and Math module 2 timing. Practice original official items through the official bank with Exclude Active Questions enabled; then log first attempt, blind retry, confidence, timing, cause and prevention rule. Distinguish recurrence from simple familiar-item retention. Use fresh Bluebook mocks as scaled outcome.
Next drill: 5 hard boundaries, 5 hard form/structure/sense, 5 hard cross-text, 5 hard vocabulary. Math: 5 hard nonlinear equations/functions, 5 systems/linear equations, 5 circles/trig, 5 mixed data. Adjust after actual errors.
No guarantee of 1600, no item-level full-bank analysis completed. Further analysis requires access to a complete authorized source and checking active item status. These files are excluded from Pages by the existing deployment workflow.

## Expanded qualitative audit — 37 hard rationales, 29/29 skills sampled
The initial 16 plus 21 additional explanations were inspected. Modern records use detail.rationale; legacy records use detail.answer.rationale. Math expressions embedded as images in legacy items were not reconstructed, so the textual rationale is the source of these qualitative rules. These are derived study rules, not item copies or estimates of frequency.

| Skill | Recognition and prevention rule |
|---|---|
| Inferences | Predict a narrow implication of the final evidence. Reject invented facts and unjustified causal claims. |
| Central Ideas and Details | Choose the claim the entire passage supports; distinguish stated comparison from invented comparison. |
| Command of Evidence | Identify the specific claim, including motive versus outcome or direction of effect; compare like with like. |
| Words in Context | Predict an approximate meaning before looking at choices; verify the contrast, definition, or restatement. |
| Text Structure and Purpose | Identify the sentence's role in the paragraph rather than merely paraphrasing it; check direction of example versus claim. |
| Cross-Text Connections | Reduce each text to its claim; test both halves of any comparison independently. Qualification does not mean outright rejection. |
| Rhetorical Synthesis | Read the rhetorical goal first; match audience knowledge and select only relevant facts. |
| Transitions | Identify the logical relation between adjacent ideas: contrast, cause, example, emphasis, restatement, continuation. |
| Form, Structure, and Sense | Locate the grammatical subject; distinguish singular/plural and possessive forms; remove intervening modifiers. |
| Boundaries | Find clause boundaries and both ends of nonessential information; avoid separating essential identifiers. |
| Linear equations in one variable | Expand and compare coefficient and constant terms; distinguish necessary from merely possible conditions. |
| Linear equations in two variables | Extract slope/intercept from the given graph, then account for any transformed output. |
| Linear inequalities | Translate every constraint, including physical positivity and non-strict inequality language. |
| Systems of linear equations | Equal coefficient ratios with unequal constant ratios imply inconsistency; use elimination to verify. |
| Linear functions | Treat the function's actual input as a variable; solve the composition/shift rather than substitute the wrong quantity. |
| Nonlinear equations and systems | Exactly one quadratic solution implies zero discriminant; preserve signed coefficients. |
| Equivalent expressions | Rewrite roots as fractional powers; combine like bases and solve the exponent equation. |
| Nonlinear functions | Equal outputs identify symmetry; use vertex form and undo output shifts before answering. |
| Inference from sample statistics and margin of error | Distinguish an interval estimate from certainty; do not claim values outside the interval are impossible. |
| Percentages | Use the current baseline for sequential percent change; do not confuse percentage change with absolute increase. |
| Probability and conditional probability | Restrict the denominator to the conditioned subset. |
| Ratios, rates, proportional relationships, units | Track dimensions; convert rate information into the required quantity before applying geometry. |
| Two-variable data | Compute the slope using the fitted line, not isolated data points; the visible left edge is not necessarily the intercept. |
| One-variable data | Recover unknown values from total and mean; enforce integer and range constraints together. |
| Evaluating statistical claims | Generalization follows the sampling population, not a broader group; distinguish sampling from causal assignment. |
| Lines, angles, triangles | Label relationships sequentially; combine vertical, supplementary, triangle-sum and parallel-line facts. |
| Area and volume | Length, area and volume scale with powers 1, 2 and 3 respectively. |
| Right triangles and trigonometry | Use complementary-angle sine/cosine identities and side ratios; check the requested trig function. |
| Circles | Identify center and radius; distinguish angles in radians from degrees and verify coordinates geometrically. |

## Reproducible aggregate explanation scan
research/analyze-eqb.mjs reads the pinned public snapshot at 97931c6ae63c9151b307ec5296e07f5b812c350d, verifies coverage and aggregates explanation availability, formats, and 15 multi-label textual heuristics by skill and difficulty. The GitHub Actions workflow Released SAT snapshot audit executes the scan without running upstream code and uploads only aggregate CSV/JSON, never the source files. The synthetic parser/aggregation test passed. The full workflow run and artifacts have not been verified. Pattern hits measure wording in explanations, not ground-truth archetypes or distractor prevalence. A complete semantic item-by-item audit is not claimed.

## Exam-preparation loop
Prioritize official timed questions and unseen Bluebook for benchmarking. Use the hosted tutor for supplementary original drills, error records, and exportable progress. Never treat a repeated item or estimated difficulty as scaled-score evidence. The site does not currently render official question texts. If using external official practice, record each skill and first-attempt outcomes in the site. After each mock: blind retry, classify root cause, solve fresh questions with the same pattern, then retest under the module clock. During Math module 2 flag stalls early; during English and Math module 1 spend spare time verifying uncertain answers by an independent method. Maintain sleep before December 5.
