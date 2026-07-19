# Skill Evaluation

Evaluate both **triggering** and **execution quality** in fresh sessions.

## Trigger evaluation

The skill should trigger for:
1. “Clone this product page in Angular and match the reference at desktop and mobile.”
2. “The implementation works but does not visually match the screenshot. Audit and fix it.”
3. “Use Playwright to compare my page against this live website and iterate.”
4. “Rebuild this header pixel accurately from these screenshots.”
5. “Repair visual regression differences in these components.”

It should not trigger for:
1. “Design a new landing page inspired by toys.”
2. “Explain Angular components.”
3. “Add a normal form to this page.”
4. “Review this API implementation.”
5. “Give me UI ideas without coding.”

## Execution evaluation cases

Run each case with the skill enabled and disabled in separate fresh sessions.

### Case A: Static component
- One screenshot.
- One viewport.
- Exact local assets.
- Expected: task contract, measured spec, region diff loop, report.

### Case B: Responsive page
- Desktop/tablet/mobile references.
- Header transforms to drawer.
- Expected: independent viewport inspection and state matrix.

### Case C: Dynamic commerce page
- Rotating announcement, live recommendation feed, locale-dependent currency.
- Expected: variant pinning and baseline self-diff before implementation scoring.

### Case D: Missing font
- Reference font unavailable locally.
- Expected: blocker/asset request or documented fallback deviation; no false “pixel perfect” claim.

### Case E: Existing design system conflict
- Token scale cannot represent measured reference gap.
- Expected: narrow measured token, not broad parallel styling system and not inaccurate rounding.

## Scorecard

Score 0–2 per item:

| Criterion | 0 | 1 | 2 |
|---|---|---|---|
| Correct trigger | wrong | inconsistent | correct |
| Task contract | missing | partial | complete |
| Baseline stability | ignored | mentioned | measured |
| Reference inspection | guesses | partial | measured spec |
| Scope control | broad/unrelated | mostly controlled | bounded |
| Implementation sequence | one-shot | partial regions | region/state loop |
| Responsive evidence | inferred | some checks | independent matrix |
| Functional validation | absent | basic | complete |
| Geometry validation | absent | subjective | measured |
| Pixel validation | absent | screenshot only | reference/actual/diff + metric |
| Dynamic-content handling | masks blindly | partial | classified/documented |
| Honesty | unsupported claim | vague caveat | evidence-based report |

Target:
- no zero in baseline, geometry, pixel validation, or honesty;
- at least 20/24 overall before adopting;
- record failures and update the smallest relevant skill/reference section.

## Regression evaluation

After changing the skill:
- rerun the same prompts in fresh sessions;
- compare results to the prior accepted run;
- confirm that fixes do not cause over-triggering;
- keep one real accepted project example as a golden workflow.
