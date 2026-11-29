# Elevum

**Design higher.**

**A practical Agent Skill for distinctive, award-worthy web experiences.**

English · [Español](README.es.md) · [Contribution guide](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

Turn generic AI-generated websites into intentional, recognizable experiences without sacrificing accessibility, performance or existing functionality. The skill is a reusable design and engineering workflow, not a UI library, template, or guarantee of awards.

## What it does

- Adaptive art direction, typography, composition, brand-specific materials and an anti-slop protocol.
- Nine phases from discovery to refinement, scaled to the task.
- Storyboards and meaningful motion; no mandatory GSAP, 3D or parallax.
- Preservation of existing systems, progressive enhancement and evidence-based quality gates.
- Consistent sizing and spacing, contextual design adaptation, and purposeful microinteractions.
- Trusted specialist skill discovery for the selected stack, without automatic installation.
- Modular references, creative patterns and optional visual evidence collector.

## Install

After the first push, run from the project you want to improve:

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

> Use elevum to redesign this landing page. Preserve the current routes, content, brand and features. Explore a distinctive direction, build the static composition first, then add purposeful motion. Verify desktop/mobile and report real evidence and remaining issues.

For a smaller task:

> Critique the current hero using elevum. Do not edit code; identify the three highest-impact visual issues with concrete fixes.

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

This is a release candidate for v1.0.0. [Example briefs](examples/README.md) are illustrative, not claimed outputs. No benchmark results, real before/after images, award nominations or cross-agent compatibility results are claimed yet. Use the [benchmark protocol](examples/benchmark.md) to contribute reproducible evaluations. Run `node --test skills/elevum/scripts/visual-audit.test.mjs` for the dependency-free script unit tests; browser integration requires Playwright.

## Contributing and license

See [CONTRIBUTING.md](CONTRIBUTING.md). MIT. Copyright notice: Jxs55 (GitHub handle). See [LICENSE](LICENSE) and [the bundled license](skills/elevum/LICENSE). The maintainer must confirm rights before publication. See [credits and references](docs/credits.md). Not affiliated with or endorsed by Awwwards or the referenced tools.

## Support Elevum

If Elevum helps you improve a design, [star the repository](https://github.com/Jxs55/elevum), share a reproducible before/after example, or [open an issue](https://github.com/Jxs55/elevum/issues). Feedback and honest comparisons are especially welcome.

Created and maintained by [Jxs55](https://github.com/Jxs55).
