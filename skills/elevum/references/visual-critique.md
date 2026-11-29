# Evidence-based visual critique

Use the six quality gates in SKILL.md throughout production, not just at the end. For substantial work collect baseline and after captures at consistent desktop (1440×900) and mobile (390×844) sizes, additional relevant widths, key interaction states, and scroll samples at ~5% intervals if scroll is important. Capture video or trace for motion where tools permit; screenshots cannot demonstrate smoothness. Check actual rendered images, not only generated file names. Run relevant build/tests, keyboard/reduced-motion checks, contrast and lab performance. Do not run tests on private or third-party pages without authorization. Report limitations.

Review from five perspectives: creative director (concept, identity), senior visual designer (composition, detail, type), motion designer (intent, rhythm, continuity), engineer (performance, regression, accessibility), first-time visitor (clarity, action, memorability). Identify real defects, fewer than three if warranted; never invent defects to fill a quota. Prioritize by user impact and confidence. Use a fresh reviewer when available, authorized and proportionate; no claim of independent review otherwise.

## Internal rubric (optional, not an award prediction)

Score 1–10 only for dimensions supported by evidence: originality, identity, composition, typography, storytelling, motion, usability, accessibility, performance, consistency, emotional impact. Mark N/A or untested rather than inventing scores. Each score needs a reason and evidence. 10 = sector reference (strong comparative evidence), 9 = outstanding execution with no material observed defects, 8.5 = strong with minor observed defects, 7 = adequate but generic or visibly flawed, ≤5 = major confusion or breakage. These are subjective internal anchors. Awwwards is an external judgment; consult its current criteria if asked, and do not present internal estimates as jury scores.

A target of 8.5 is a refinement trigger, not a requirement to inflate ratings. Critical accessibility, functionality or performance regressions take priority over aesthetics. Fix issues by impact, rerun affected checks, max three rounds or agreed scope. Deliver outstanding blockers and no false claims of completion.

## Comparative evaluation

Compare against selected relevant references for principles, not appearance: hierarchy, spacing, typography, craft, interaction and accessibility. Record observable differences and how to close them without copying. To test the skill itself use the same model, prompt, assets, baseline, environment and budget with/without it. Ideally repeat and use blind external reviewers; randomize order, record subjective and technical outcomes, and publish failures as well as wins. Do not infer causation from a single cherry-picked example. See the repository's benchmark protocol for a reproducible experiment.

## Detail checks
For relevant changes, sample actual spacing, control sizing, alignment and repeated variants against tokens. Review interactive state coverage, keyboard/touch equivalents, feedback timing and reduced motion. Identify forced layouts or effects and record intentional exceptions. Verify specialist sources consulted and note any unavailable guidance. Use [design system](design-system.md), [microinteractions](microinteractions.md) and [skill discovery](skill-discovery.md).

## Section acceptance
Compare the actual active-section render with its approved specification. Record defects, tests, unresolved issues and evidence in the section decision log. Request user acceptance before advancing in collaborative mode; final integration audits cross-section consistency and transitions without reopening accepted designs unnecessarily.
