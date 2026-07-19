# Failure Modes and Corrective Actions

## “Looks close” completion

**Symptom:** Agent stops after opening the local page once.

**Correction:** Require reference/actual/diff artifacts, baseline self-diff, numeric metrics, and a viewport/state matrix.

## Functional Playwright tests mistaken for visual tests

**Symptom:** Buttons work, but spacing and typography are wrong.

**Correction:** Separate functional assertions, geometry measurements, and pixel comparison.

## Whole-page implementation in one pass

**Symptom:** Many small errors compound; the agent cannot locate root causes.

**Correction:** Implement and verify one bounded region/state at a time.

## Inspecting only desktop

**Symptom:** Mobile is a compressed desktop layout.

**Correction:** Inspect every required viewport independently and record layout transformations.

## Guessing styles from screenshots only

**Symptom:** Wrong font, line height, grid gap, image crop, or breakpoint.

**Correction:** Combine screenshots with computed-style and geometry extraction.

## Copying generated DOM/CSS blindly

**Symptom:** Fragile markup, inaccessible controls, framework mismatch.

**Correction:** Treat reference DOM as evidence; reconstruct using repository architecture and semantics.

## Wrong reference variant

**Symptom:** Text, prices, announcement bar, or images never match.

**Correction:** Pin locale, currency, cookies, account, and experiment/campaign state before styling.

## Font fallback ignored

**Symptom:** Nearly every text block is a few pixels wrong.

**Correction:** verify font source, load status, weight availability, line height, and screenshot environment.

## Full-page diff used too early

**Symptom:** One header-height error shifts the entire page and dominates the diff.

**Correction:** use region captures and geometry checks first; full page last.

## Random pixel pushing

**Symptom:** Negative margins and transforms accumulate.

**Correction:** diagnose parent geometry and layout algorithm before adjusting children.

## Overusing masks

**Symptom:** Tests pass while visible stable content is wrong.

**Correction:** require a documented volatility reason for every hidden/masked selector.

## Baseline update abuse

**Symptom:** Agent replaces expected images with local output.

**Correction:** baselines come only from the approved reference; updating them requires explicit reference change.

## Design-system dogmatism

**Symptom:** Agent rounds measured values to existing tokens and loses fidelity.

**Correction:** reuse canonical primitives when accurate; add narrowly scoped measured tokens when needed.

## Premature abstraction

**Symptom:** Generic components make exact differences hard to express.

**Correction:** build one accurate instance, then extract repeated contracts.

## Asset substitution

**Symptom:** Layout is structurally correct but visually unlike the reference.

**Correction:** inventory asset provenance early; use approved exact assets or explicitly score/document the deviation.

## Dynamic baseline mistaken for implementation failure

**Symptom:** Diff changes on every run.

**Correction:** compare reference against itself before comparing local output.

## Agent self-review bias

**Symptom:** Implementer describes its own result as acceptable without strong evidence.

**Correction:** use a read-only visual auditor/subagent when available and require evidence-based findings.
