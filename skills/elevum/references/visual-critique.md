# Evidence-based visual critique

Use the quality gates in SKILL.md throughout production, not just at the end. For substantial work collect baseline and after captures at consistent desktop (1440×900) and mobile (390×844) sizes, additional relevant widths, key interaction states, and scroll samples at ~5% intervals if scroll is important. Capture video or trace for motion where tools permit; screenshots cannot demonstrate smoothness. Check actual rendered images, not only generated file names. Run relevant build/tests, keyboard/reduced-motion checks, contrast and lab performance. Do not run tests on private or third-party pages without authorization. Report limitations.

Review from five perspectives: creative director (concept, identity), senior visual designer (composition, detail, type), motion designer (intent, rhythm, continuity), engineer (performance, regression, accessibility), first-time visitor (clarity, action, memorability). Identify real defects, fewer than three if warranted; never invent defects to fill a quota. Prioritize by user impact and confidence. Use a fresh reviewer when available, authorized and proportionate; no claim of independent review otherwise.

## Evidence-driven refinement

Apply these four principles to substantial visual critique and refinement; scale the evidence to the task. A small spacing adjustment does not need a full report. Never claim evidence you could not collect.

### 1. Annotated Visual Critique

- Preserve original captures. Create separate annotated copies with numbered callouts, arrows or crops when image tooling is available and authorized. Otherwise identify the exact component, region, viewport and interaction state in text. Use readable annotations that do not hide defects.
- For each issue record: ID, observed symptom, evidence path/region, impact and priority, suspected cause (explicitly a hypothesis until inspected), proposed correction and observable acceptance criterion. Distinguish approved project references from inspiration, concept art and actual renders.
- Use approved visual targets for fidelity checks, without copying unrelated references. Do not infer geometry, code or performance solely from a screenshot; inspect the implementation or disclose uncertainty.

### 2. Isolated Validation

- Separate relevant dimensions before diagnosing: composition/spacing, typography, imagery/materials, contrast/light, motion, interaction and rendering quality. Use temporary diagnostic views or controlled experiments, not changes to the approved production identity.
- For complex 3D assets, when applicable inspect silhouette and proportions with matched camera/framing, neutral clay material, topology/wireframe, cross-sections or close-ups, then material, lighting, ground contact and final composited render. Inspect additional angles for hidden defects; test required future deformability separately. Do not equate a wireframe with verified topology or a still with verified motion.
- For UI, use grids/token measurements, static and interactive states, viewport/zoom checks and motion-disabled views as relevant. For motion, use recordings or traces and inspect start/end poses, interruption and reduced motion.
- Resolve the underlying defect before masking it with effects. Use only the diagnostics that materially help; disclose unavailable tools.

### 3. Visual Regression Control

- Preserve a reproducible baseline before authorized changes, using existing snapshots, source revision or local evidence. Never commit, stash, reset or create branches without permission.
- Capture before/after at equivalent viewport, device pixel ratio, browser, content, scroll and interaction state, loaded fonts/assets and motion phase. For 3D lock camera/framing, exposure, lighting and render settings when testing geometry; change only the intended variable when possible. If a setting is itself the target of refinement, record that difference and provide a separate controlled comparison where useful. Document intentional differences and limitations.
- Use side-by-side views, overlays or image diffs where suitable. Pixel differences are diagnostic, not proof of quality; tolerate nondeterminism transparently. Recheck approved neighboring views and relevant functionality, accessibility, responsive behavior and performance.
- Retest each issue by ID and report fixed, partial, unresolved or untested with evidence. Do not claim improvements without supporting results.

### 4. Refinement over Regeneration

- Identify and protect strengths, approved decisions and working behavior. Prioritize the highest-impact defects, inspect root causes, and make the smallest coherent correction that resolves them. Avoid blind parameter increases, generic effects and unrelated rewrites.
- Validate incrementally, preserve useful work and retain the baseline for comparison. If targeted fixes cannot meet requirements, explain the structural limitation, alternatives, tradeoffs, migration/regression risks and requested scope; obtain approval for a consequential redesign or replacement in collaborative mode.
- Stop at the next approval gate or the agreed iteration budget. Report remaining defects without inflating scores or claiming acceptance. Keep project-specific findings separate from generalized skill feedback.

## Internal rubric (optional, not an award prediction)

Score 1–10 only for dimensions supported by evidence: originality, identity, composition, typography, storytelling, motion, usability, accessibility, performance, consistency, emotional impact. Mark N/A or untested rather than inventing scores. Each score needs a reason and evidence. 10 = sector reference (strong comparative evidence), 9 = outstanding execution with no material observed defects, 8.5 = strong with minor observed defects, 7 = adequate but generic or visibly flawed, ≤5 = major confusion or breakage. These are subjective internal anchors. Awwwards is an external judgment; consult its current criteria if asked, and do not present internal estimates as jury scores.

A target of 8.5 is a refinement trigger, not a requirement to inflate ratings. Critical accessibility, functionality or performance regressions take priority over aesthetics. Fix issues by impact, rerun affected checks, max three rounds or agreed scope. Deliver outstanding blockers and no false claims of completion.

## Comparative evaluation

Compare against selected relevant references for principles, not appearance: hierarchy, spacing, typography, craft, interaction and accessibility. Record observable differences and how to close them without copying. To test the skill itself use the same model, prompt, assets, baseline, environment and budget with/without it. Ideally repeat and use blind external reviewers; randomize order, record subjective and technical outcomes, and publish failures as well as wins. Do not infer causation from a single cherry-picked example. See the repository's benchmark protocol for a reproducible experiment.

## Detail checks
For relevant changes, sample actual spacing, control sizing, alignment and repeated variants against tokens. Review interactive state coverage, keyboard/touch equivalents, feedback timing and reduced motion. Identify forced layouts or effects and record intentional exceptions. Verify specialist sources consulted and note any unavailable guidance. Use [design system](design-system.md), [microinteractions](microinteractions.md) and [skill discovery](skill-discovery.md).

## Section acceptance
Compare the actual active-section render with its approved specification. Record defects, tests, unresolved issues and evidence in the section decision log. Request user acceptance before advancing in collaborative mode; final integration audits cross-section consistency and transitions without reopening accepted designs unnecessarily.
