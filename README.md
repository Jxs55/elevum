# Elevum

**Design higher.**

**A practical Agent Skill for distinctive, award-worthy web experiences.**

English · [Español](README.es.md) · [Contribution guide](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

Turn generic AI-generated websites into intentional, recognizable experiences without sacrificing accessibility, performance or existing functionality. The skill is a reusable design and engineering workflow, not a UI library, template, or guarantee of awards.

## What it does

- Adaptive art direction, typography, composition, brand-specific materials and an anti-slop protocol.
- Collaborative creative foundation: palette, typography, signature visual entity, its production approach and brand language.
- Section-by-section workflow: three concepts, human selection, design approval, implementation and review.
- Nine phases from discovery to refinement, scaled to the task.
- Storyboards and meaningful motion: a signature entity's symbolism, narrative states, interactions and optional identity-led opening; no mandatory GSAP, 3D, loader or parallax.
- Preservation of existing systems, progressive enhancement and evidence-based quality gates.
- Consistent sizing and spacing, contextual design adaptation, and purposeful microinteractions.
- Trusted specialist skill discovery for the selected stack, without automatic installation.
- Evidence-driven refinement: annotated visual critique, isolated validation, comparable before/after regression checks and targeted fixes over unnecessary regeneration.
- Modular references, creative patterns and optional visual evidence collector.

## Install

Run from the project you want to improve:

```bash
npx skills add Jxs55/elevum --skill elevum
```

Select your agent when prompted. For explicit targets:

```bash
npx skills add Jxs55/elevum --skill elevum -a codex
npx skills add Jxs55/elevum --skill elevum -a claude-code
```

For a local checkout, run `npx skills add /path/to/this/repository --skill elevum` from your target project. Alternatively, copy the entire [skill directory](skills/elevum/) to your agent's supported skills directory, keeping its name and relative paths. The CLI's Node requirements and agent locations are documented in [skills CLI](https://github.com/vercel-labs/skills). No dependency is required for the instructions themselves. Compatibility is designed around the [Agent Skills specification](https://agentskills.io/specification); end-to-end installation and agent execution have not yet been validated.

## Use

Ask your coding agent in your preferred language, for example:

> Use elevum to redesign this landing page, section by section. Start by asking me about the creative foundation. Preserve functionality. Propose three directions for each section and wait for my selection and approval before implementing. Keep a decision journal and verify the actual result before we move on.

### How the collaboration works

1. **Creative foundation:** confirm goals, palette, typography, visual protagonist or recurring motif, how it will be created and animated (if applicable), materials, spacing and motion language. Compare viable production approaches before committing to an asset or technology.
2. **Website architecture:** agree on section order, story and the signature entity's evolving role (or absence); do not implement the whole page yet.
3. **One section at a time:** explore three distinct designs within the approved identity, select one, refine it and approve the specification.
4. **Build and review:** prototype complex assets separately, approve static fidelity before motion and integration, implement only the approved section, audit actual renders and get acceptance before continuing.
5. **Integrate and validate:** connect approved sections, check responsiveness, accessibility, performance and consistency; keep a traceable journal.

For a new site or full redesign, collaboration is the default. A full-page redesign request is not permission to skip approvals. If you explicitly want the agent to proceed independently, ask for autonomous mode; it still follows the staged workflow and records its decisions. For critique or small edits, use the lighter scope-specific workflow. [Detailed workflow](skills/elevum/references/collaborative-workflow.md) · [Usage guide](docs/usage.md)

[Step-by-step workflow](docs/workflow.md) · [Optional model orchestration](docs/orchestration.md)

For a smaller task:

> Critique the current hero using elevum. Do not edit code; identify the three highest-impact visual issues with concrete fixes.

For signature experiences, ask Elevum to define the protagonist's meaning, production approach, motion states and optional opening before coding. See [signature experience](skills/elevum/references/signature-experience.md). Share reproducible skill gaps and proposed improvements with the maintainer; the agent does not silently modify the skill.

## Repository structure

```text
skills/elevum/
  SKILL.md           Core workflow and quality gates
  references/        On-demand design and engineering guidance
  assets/            Creative brief, storyboard and audit templates
  scripts/           Optional Playwright evidence collector and tests
docs/                Spanish guide and publishing instructions
examples/            Example briefs and benchmark protocol
```

The installable skill uses English as its canonical language and instructs agents to respond in the user's language. The Spanish guide is available in [docs/guide.es.md](docs/guide.es.md). The optional [audit script](skills/elevum/references/audit-script.md) collects screenshots and browser observations, not design scores.

## Evidence and status

This is a release candidate for v1.1.0. [Example briefs](examples/README.md) are illustrative, not claimed outputs. No benchmark results, real before/after images, award nominations or cross-agent compatibility results are claimed yet. Use the [benchmark protocol](examples/benchmark.md) to contribute reproducible evaluations. Run `node --test skills/elevum/scripts/visual-audit.test.mjs` for the dependency-free script unit tests; browser integration requires Playwright.

## Contributing and license

See [CONTRIBUTING.md](CONTRIBUTING.md). MIT. Copyright notice: Jxs55 (GitHub handle). See [LICENSE](LICENSE) and [the bundled license](skills/elevum/LICENSE). The maintainer must confirm rights before publication. See [credits and references](docs/credits.md). Not affiliated with or endorsed by Awwwards or the referenced tools.

## Support Elevum

If Elevum helps you improve a design, [star the repository](https://github.com/Jxs55/elevum), share a reproducible before/after example, or [open an issue](https://github.com/Jxs55/elevum/issues). Feedback and honest comparisons are especially welcome.

Created and maintained by [Jxs55](https://github.com/Jxs55).
