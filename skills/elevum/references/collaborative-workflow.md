# Creative collaboration: one section at a time

## 1. Global creative foundation (approval gate)

For new sites and broad redesigns, start in planning mode. Inspect the existing project, capture baseline when permitted, inventory approved decisions, assets and constraints. Ask a compact set of questions only about unanswered essentials; offer recommendations rather than asking the user to invent design vocabulary. If there are many unanswered decisions, group related choices and work through them in short rounds. Ask before making consequential changes to an existing brand. Do not repeat answered questions.

Resolve and explicitly confirm:

- Purpose, audience, primary action, message, tone, differentiation, existing features and scope to preserve.
- Color palette: actual hex values, semantic roles, accent usage, contrast, light/dark variants if needed; present up to three palette directions if unresolved. Existing approved brand colors are constraints, not suggestions.
- Typography: display/body/technical roles, proposed licensed families, scale, weight, tracking, fallback; show up to three candidate pairings if unresolved.
- **Visual protagonist / signature entity:** ask what represents the brand. It can be a product, person, sculpture, recurring typographic composition, illustration, material, or a coherent visual motif. If unresolved, offer three distinct candidates and explain their symbolism, shape, visual treatment, narrative potential and cost. It need not be 3D or a mascot. A deliberately typography-led or non-object-led identity is valid. Give the chosen recurring entity a project-specific name where useful; record its role, asset source and how it may evolve across sections. Do not force its appearance into every section.
- Logo/wordmark treatment, grid, sizing/spacing system, material/light/imagery rules, signature interaction (if appropriate), motion personality, accessibility and performance constraints.

If overall identity is unclear, propose three coherent brand concepts combining these decisions rather than unrelated palettes and protagonists. Reconcile selections into a single system, explain tradeoffs, and present a concise foundation for approval. Approval of one choice does not imply approval of the entire foundation. Wait for explicit confirmation before detailed section designs. Store approved choices and rationale in [project foundation](../assets/project-foundation.md) when authorized.

Example (illustrative, not a universal aesthetic): a project about raising design standards may choose a charcoal/ivory/lime palette, an editorial serif with functional sans, and a named ascending sculpture such as Elevum Helix, with stone bands and lime interior light. The recurring sculpture then informs the visual narrative instead of becoming generic decoration. Other brands need their own language.

## 2. High-level website architecture (approval gate)

Propose the section order and information architecture, with each section's purpose, real content needs, focal point, intensity (1–5), role in the story, transition intent and responsive considerations. Plan shared nav/footer, routes and design tokens once. For an existing site, map preserved features and baseline sections; do not assume a new IA is needed. Request approval of the map. This is a storyboard, not a set of detailed designs or a whole-page implementation. Keep unapproved sections untouched or, for new projects, omit them or use explicitly agreed placeholders. Do not add fake social proof or unrequested sections.

## 3. Section Design Loop (repeat independently)

Select one active section (usually hero first). Read the approved foundation, storyboard and any neighboring approved designs. Ask only section-specific questions that affect its purpose, copy, assets, interaction or constraints. Keep approved global choices fixed.

**A — Explore:** Present exactly three meaningfully different alternatives for the active section, not three recolors. Each uses the same approved identity and truthful content but explores different composition, scale, focal hierarchy, protagonist treatment, interaction or storytelling. Include a name, idea, layout, text/CTA, visual treatment, mobile behavior, motion and transition intent, feasibility and risks. Compare them against user goals, brand fit and technical budget; recommend one without selecting for the user. Use actual visual sketches/mockups when supported and authorized; otherwise use descriptive wireframes, ASCII, or written concept cards. Never claim images were rendered if they were not. Do not build three production implementations.

**B — Select:** Stop and ask the user which concept to develop, combine or reject. Do not advance on silence. If they supplied an already approved exact reference, record it as the selected concept and do not reopen it unless requested. If the user requests more options, generate another set within scope.

**C — Refine and approve design:** Produce a detailed selected-section specification: desktop and mobile layout, typography and spacing tokens, copy/CTA, assets, microinteraction states, motion timing, reduced-motion fallback, transition intent and acceptance criteria. Incorporate feedback. Present the refined design and ask for explicit approval before editing production code. A user message explicitly selecting and approving a sufficiently specified design and asking to implement can satisfy both B and C; do not ask twice unnecessarily. Selection alone is not implementation approval. A planning-only request remains planning-only until implementation is explicitly requested.

**D — Implement and verify:** With approval and authorization, implement only the active section and necessary scoped/shared primitives. Consult trusted specialist skills per [skill discovery](skill-discovery.md) for chosen complex techniques. Static first, then motion, then polish. Check real renders across sizes, existing functionality, accessibility, interactive states, performance and relevant quality gates. Keep pending sections untouched. If shared tokens must change, surface impact and obtain approval before altering previously approved work.

**E — Review and accept:** Show actual rendered evidence if available, compare with the approved design, disclose tests run, defects, limits and decisions. Iterate on feedback, using the existing quality gate guidance; do not silently progress after a failed gate. Request acceptance of the implemented section. If only designing, record the design as approved but implementation pending; proceed to the next design section only if the user requests a planning-only sequence. Never present a mockup as a real implementation.

**F — Continue:** Record acceptance and the next section. Stop until the user requests/authorizes advancing (acceptance and explicit next-section instruction can be combined). In the next section preserve visual grammar but adapt composition to content. When a transition crosses two sections, prototype it once both adjacent designs are approved; do not introduce unrelated changes. Do not copy the hero composition into every section.

## 4. Integration and final validation

After all in-scope sections are accepted, connect adjacent sections and routes, audit consistency, responsive layout, native navigation, accessibility and performance. Verify previously accepted behavior, motion preferences and all real CTA paths. Report any residual issues or untested areas. Request approval for material changes to approved designs. Final review is not permission to redesign the entire site again.

## 5. Resumable creative journal

Keep a project-local Markdown record, e.g. `docs/elevum/foundation.md`, `docs/elevum/storyboard.md`, `docs/elevum/sections/01-hero.md`, `docs/elevum/experiments/`, `docs/elevum/audits/`, if file changes are authorized; otherwise output copyable records. Reuse project conventions and existing documentation. Store links to reference sources and assets, rejected options and why, user-approved decisions, exact copy, prompts (sanitized), model/agent/skill versions if known, code revision if available, screenshots/mockups labeled as such, actual render evidence, metrics with conditions, issues, fixes, and next gate. Mark unknown facts as unknown. Never fabricate approval, evidence, testimonials or measurements. Do not publish or expose private data, prompts, credentials or copyrighted assets without permission.

Record state: `foundation-pending` → `foundation-approved` → `map-approved` → for each section `exploring` → `selected` → `design-approved` → `implementation-pending` / `implemented` → `review-pending` → `accepted`; then `integration` → `final-review`. A planning-only run can have multiple design-approved sections with implementation pending. At each turn consult the latest state and stop at the next unapproved gate. Never infer approval from silence, a generic redesign request, or previous approval of another section. If a user explicitly delegates decisions, document autonomous mode and use the same sequence with agent decisions labeled as such; do not claim user approval. Targeted polish and critique use the lighter workflows in SKILL.md, not mandatory three-way exploration unless asked.
