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
