# Iteration budget and diminishing returns

Use when refining an existing design, complex asset or motion prototype. The aim is to maximize meaningful improvement per unit of time, compute and user attention, not to hit an arbitrary score.

## Establish the budget

- Agree on scope, acceptance criteria, critical blockers and a time/iteration budget before substantial refinement. Default to the core workflow's maximum three rounds unless the user authorizes another budget; a new agent is not a reset of the budget.
- Preserve the best baseline, approved strengths and working behavior. Record the expected impact, cost and uncertainty of each proposed change. Do not fabricate token usage or cost; use observed data when available.
- Distinguish must-fix issues (functional, accessibility, major identity/fidelity or feasibility failures) from optional polish. A subjective score is not a substitute for evidence or approval.

## Evaluate after each pass

Compare real before/after evidence using the visual critique protocol. Identify which issue IDs improved, regressed, stayed unchanged or were not tested. If a pass yields little improvement, diagnose why before attempting another. If two consecutive passes show negligible progress, or the agreed budget is exhausted, stop repetitive work and report the options below. This is a decision trigger, not a universal numerical quality rule.

| Decision | When appropriate |
|---|---|
| Targeted refinement | A concrete root cause remains and a bounded fix has meaningful expected benefit. |
| Change production strategy | Evidence suggests the current approach cannot meet a material requirement economically; explain alternatives, costs, risks and approval needed. |
| Provisional acceptance | Remaining issues are explicitly noncritical or a reversible next-stage prototype can answer a feasibility question without hiding the issue. Ask for human approval in collaborative mode. |
| Stop / defer | The budget is exhausted or further work is low value. Record unfinished work and conditions for revisiting it. |

## Provisional gates and polish debt

Never silently promote a failed gate to passed. Record the exact accepted baseline, remaining defects, user authorization, next-stage scope, risks and a mandatory review checkpoint. Do not defer critical safety, accessibility, functionality or hard dependencies. If geometry is not fully approved but a motion feasibility study is authorized, keep it isolated and reversible; do not mark the asset production-ready or make downstream dependencies irreversible. Revisit deferred polish at integration/final review, or earlier if it affects feasibility. In autonomous mode record the agent's decision and rationale rather than pretending the user approved it.

## Context and handoff efficiency

Read the core skill and only relevant references. Reuse existing decisions and compact evidence instead of repeating discovery, giant prompts or full audits on every pass. A new agent should receive a structured plan, baseline, exact file paths, constraints, acceptance criteria and known issues. Route bounded mechanical tasks to cheaper tools/models only when suitable; reserve complex decisions for capable reasoning. Avoid parallel edits to shared geometry, tokens or animation state. Model handoffs never waive approval gates, permissions or validation.

## Delivery record

- Baseline / current gate / iteration count / budget used (if measured).
- Highest-impact unresolved issues and evidence.
- Improvement versus previous pass / regressions / missing tests.
- Recommended next decision and why; alternatives and estimated tradeoffs (label estimates).
- Explicit user decision or autonomous assumption; deferred items, owner and revisit gate.
