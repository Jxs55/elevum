# Elevum — How to get the most out of the skill

**Design higher.** A practical guide for users and agents working on a new site or broad redesign. The collaborative workflow is the default. Critiques and small refinements use only relevant steps. This is a workflow, not a visual template or a guarantee of awards.

## Start here

Install Elevum according to the repository README, open your project in your coding agent, and invoke the skill by its supported name (for example, `$elevum` in Codex or `/elevum` in Claude Code if exposed as a command). Supply existing brand assets, site screenshots, business goals, constraints and references. Tell the agent which decisions are already approved and whether it may edit files. Do not repeat settled questions.

```text
Use Elevum in collaborative mode to design or redesign this website.
Guide me through the creative foundation and propose alternatives for unresolved decisions.
Plan the page architecture, then design and approve one section at a time.
Prototype complex assets separately; use real visual evidence, preserve working behavior,
and stop at each unapproved gate. Keep a decision journal and a bounded iteration budget.
```

## Phase 1 — Creative foundation

1. **Discovery:** answer focused questions about product value, audience, positioning, desired action, tone, emotional impact, existing functionality, constraints and brand assets. Record facts separately from assumptions.
2. **Art direction:** explore distinct creative territories if unresolved. Use research and explain the principles behind references, rather than copying their appearance. Choose an original creative concept and approve it.
3. **Color:** compare coherent palette options when needed, with hex values, roles, light/dark usage and contrast. A 60/30/10 dominant/supporting/accent allocation is a useful starting heuristic, not a mandatory ratio or a substitute for accessible contrast. Preserve established brand colors unless changes are authorized.
4. **Typography:** compare suitable font combinations with specimens when available; select display, interface and optional technical roles. Check readability, scale, weights, language support, licenses and loading. Record actual font choices and fallback behavior.
5. **Visual protagonist or motif:** define what people should recognize, what it means, why it fits the product and what can evolve. Explore alternatives if undecided. It might be a sculpture, product, person, illustration, typographic composition, photographic treatment or recurring graphic grammar. A pet website does not inherently require a 3D dog; a 2D illustration, photograph or no recurring object may fit better.
6. **Logo and brand assets:** if a logo exists, audit it without altering it; propose improvements only when useful and ask before changing it. If the owner wants it preserved, honor that decision. If there is no logo, explore a brand-appropriate mark and wordmark if in scope. Validate small-size readability and variants. Explore an optional relationship to the protagonist or opening transition without forcing one.
7. **Production plan:** compare feasible techniques for complex assets when unresolved. Approve medium, asset rights, editable master, delivery format, static fidelity, motion feasibility, runtime cost, accessibility and fallback. Define motion intent early enough that the asset can support it, even if detailed choreography is refined later.
8. **Confirm the foundation:** record the approved palette, type, logo direction, protagonist, materials, spacing, motion language, production strategy and constraints. Mark unresolved details. Ask approval before proceeding; do not assume silence is approval.

## Phase 2 — Story and section architecture

9. **Map the experience:** agree on section order, purpose, content, action, focal hierarchy, narrative progression and the role or intentional absence of the protagonist. Plan transitions at a high level. Use real product information, not metaphor alone. Do not implement the entire page.
10. **Design the active section:** typically start with the hero. Present exactly three genuinely different concepts for each new section in collaborative mode (unless an already-approved design satisfies that gate). Use visual mockups, wireframes or other available design evidence; do not claim to generate images if the tooling is absent. Recommend one and stop for selection. Refine the selected composition, desktop/mobile layout, copy, sizing, states and transitions. Obtain design approval and implementation authorization.

## Phase 3 — Build and validate the protagonist, when relevant

11. **Isolated asset prototype:** for a complex protagonist, build a dedicated lab or equivalent scoped prototype before integration. Match the approved reference and evaluate the asset without unrelated UI. For a simple static asset, a separate lab may be unnecessary.
12. **Static fidelity:** evaluate silhouette, form, proportions, material, lighting or graphic construction as relevant. Use the four evidence-driven refinement principles: annotated critique, isolated validation, controlled before/after comparisons, and targeted refinement over regeneration. Preserve the baseline and verify improvements. Record remaining defects and obtain acceptance or explicit provisional approval with limitations.
13. **Motion planning and implementation:** decide entry, rest, hover/focus, activation, transformations, exit and optional loader handoff as applicable. Define one owner per animated property, interruption rules, reduced motion and performance constraints. Work through complex behaviors one at a time; review recordings or actual interactive output before advancing. Avoid motion if it adds no value. Validate deformability before freezing any complex geometry.
14. **Opening / loading:** if justified, connect the logo or motif to the hero using appropriate media. Loading must reflect actual readiness, not an artificial delay. Preserve a usable fallback and do not block essential content or interaction.

## Phase 4 — Section implementation and integration

15. **Integrate only the approved section:** build real semantic UI, approved content and responsive composition. Add purposeful microinteractions; preserve design tokens, working behavior, navigation and accessibility. Verify actual renders and interactions. Obtain acceptance before moving on.
16. **Repeat the section loop:** understand → three concepts → select → refine → approve → implement → validate → document → accept. Do not reopen approved decisions without a material reason. Plan connections between adjacent sections and maintain a cohesive visual language without repeating the hero everywhere.
17. **Final integration:** verify transitions, consistency, mobile/touch, keyboard, reduced motion, error paths, performance and existing functionality. Audit on representative environments; disclose untested dimensions. Address deferred issues and obtain final acceptance.

## Across every phase

- Keep a local decision journal, sanitized references, approved vs rejected alternatives, source revisions, actual before/after evidence, model/skill version when known, test results and unresolved limitations. Documentation begins at discovery, not after launch.
- Agree on a bounded iteration budget. Stop repetitive refinements with marginal gains; propose a targeted fix, a different technique or an explicitly accepted deferral. Critical functionality, accessibility or feasibility blockers are not polish debt.
- Record reusable skill gaps separately from project-specific preferences. Propose a general rule, counterexample and validation plan; upstream changes require permission. Never silently rewrite the installed skill.
- Keep the human in control. Autonomous mode requires explicit delegation; it retains staged checks and does not imply human approval. Planning-only mode does not authorize implementation.
- An agent can plan, implement and review, or hand off a structured plan to another model. See [model orchestration](orchestration.md). Extra agents are optional, not a requirement.

## Case note — Elevum's own landing (work in progress)

The project selected Carbon, Soft Ivory and Lime with a 60/30/10 starting allocation; Bodoni Moda, Geist Sans and Geist Mono; an abstract ascending stone sculpture, Elevum Helix; and a curved two-band Helix Mark. A hero concept was selected, then a separate 3D Sculpture Lab was iterated using real comparisons. Persistent differences in sculptural curvature, material and lighting motivated the evidence-driven refinement and iteration-budget guidance. The next proposed step is an isolated First Ascent motion prototype, with remaining visual polish recorded as debt. This is a project-specific sequence, not a completed benchmark or proof of general effectiveness. The foundation and hero mockup may evolve together before implementation; the steps above express decision dependencies, not a claim that the original project followed a perfectly linear timeline.

See the [canonical collaborative workflow](../skills/elevum/references/collaborative-workflow.md), [signature experience](../skills/elevum/references/signature-experience.md), [visual critique](../skills/elevum/references/visual-critique.md) and [iteration budget](../skills/elevum/references/iteration-budget.md).
