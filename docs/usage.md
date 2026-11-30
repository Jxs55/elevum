# Using Elevum

For the complete practical sequence, see [How to get the most out of Elevum](workflow.md). For optional planner/executor/reviewer handoffs, see [model orchestration](orchestration.md).

## New website or full redesign (default)

```text
Use Elevum to redesign this website section by section.
Start with discovery and ask me to approve the global creative foundation:
color palette, typography, visual protagonist or motif, its meaning,
production approach, materials and motion. Define its narrative role,
signature interactions and whether an opening/loading transition is justified.
Plan the section map. For each section, propose three distinct directions,
wait for selection, refine the design and ask for approval before implementing.
Document decisions and review real rendered evidence before moving on.
Preserve existing functionality and approved decisions.
```

Follow the [collaborative workflow](../skills/elevum/references/collaborative-workflow.md). The agent should stop at each unapproved gate. Typical conversation: approve foundation → approve map → pick hero concept B → request refinement → approve hero design and authorize implementation → review result → accept and request next section. Repeat. User approval can combine adjacent gates when the decision and scope are explicit.

## Signature experience / complex visual asset

```text
Use Elevum to define our signature visual entity before implementing it.
Explore its symbolism, original form, production options and narrative role.
Define entry, idle, hover/activation, transformation and exit as applicable.
Decide whether a branded opening is justified; keep loading tied to readiness.
Compare viable techniques and wait for approval. Prototype the static asset,
then motion, then integration. Review each stage and record evidence and risks.
```

For a project with no recurring object, use an appropriate visual motif or explicitly record that the pattern is not applicable. See [signature experience](../skills/elevum/references/signature-experience.md). Do not repeat approved questions. Record skill gaps after each section, with examples and a validation plan; report them to the maintainer rather than silently editing the skill.

## Planning only

```text
Use Elevum to plan this website. Do not edit implementation code.
Work through the creative foundation and one section at a time.
```

Approved mockups remain design decisions, not implemented features. Ask to proceed to the next design when ready.

## Targeted polish / critique

```text
Use Elevum to critique the existing hero without editing code.
Preserve our current visual identity. Identify high-impact improvements.
```

A small edit does not need the full discovery process or three alternatives unless requested.

## Evidence-driven refinement

```text
Use Elevum to refine this existing section without redesigning it from scratch.
Preserve the approved identity and working parts. Record the baseline.
Annotate specific visual issues, isolate relevant design dimensions and diagnose
root causes. Make targeted corrections and compare before/after under equivalent
conditions. Retest each issue and report unresolved or untested items.
Ask before a consequential replacement or change to approved design.
```

For complex 3D assets, request matched silhouette, clay, wireframe and material/lighting views when useful. For UI, request layout/token and interaction-state checks; for motion, request recordings or traces when available. Annotations and comparisons must come from actual evidence, not invented screenshots. See [evidence-driven refinement](../skills/elevum/references/visual-critique.md#evidence-driven-refinement).

## Explicit autonomous mode

```text
Use Elevum in autonomous mode. I delegate creative choices for this full redesign.
Follow the staged section workflow internally and log choices and evidence.
```

The agent still preserves functionality, respects constraints and permission boundaries, and validates sections incrementally; it does not claim human approval.

## Resume a project

```text
Use Elevum. Read our existing design decision journal and resume the next
pending gate. Do not reopen approved decisions unless there is a conflict.
```

Use [foundation](../skills/elevum/assets/project-foundation.md), [storyboard](../skills/elevum/assets/storyboard.md) and [section decision](../skills/elevum/assets/section-decision.md) templates or existing project equivalents. Journal records must distinguish proposals, approved designs, implemented renders and untested claims. Public case studies and testimonials require actual evidence and permission. No automatic publishing.
