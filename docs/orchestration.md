# Optional model orchestration and plan handoffs

Elevum is agent-neutral. A single capable agent can follow the whole workflow. For complex tasks or constrained usage, separate planning, implementation and verification. Do not require specific vendors or model names in the core skill.

## Roles

- Human: approves creative foundation, section choices, scope, important technical changes and acceptance.
- Planner: inspects actual repository and references; writes a precise plan using the [implementation handoff template](../skills/elevum/assets/implementation-plan.md). Identifies risks, dependencies, validation and escalation criteria. Does not implement in planning-only mode.
- Executor: implements approved steps, uses evidence and tests, stops on material deviations, and hands off results.
- Reviewer: compares actual outputs against the approved plan and baseline; flags unresolved issues. A different model or session can offer another perspective, but independence is not guaranteed.
- Optional helper: bounded read-only discovery, log summarization, file inventories or mechanical documentation based on verified inputs. Do not delegate ambiguous architectural decisions to a helper just because it is cheaper.

## Recommended sequence

1. Plan against the actual code and approved visual context; save the approved plan in the project journal when authorized.
2. Execute with one responsible writer for the active component. Parallelize only independent tasks with clear file ownership. Preserve the baseline.
3. Validate using actual commands and renders; run bounded fixes within approved scope. Escalate when a decision exceeds the plan.
4. Review high-impact issues and stop at the human acceptance gate. Record actual model names and source revisions when available.

## Claude Code example (optional, provider-specific)

See [model configuration](https://code.claude.com/docs/en/model-config) and [subagents](https://code.claude.com/docs/en/sub-agents) for current support. In a compatible CLI, `claude --model opusplan --permission-mode plan` selects Opus in planning mode and Sonnet after exiting planning mode. Confirm the selected model and review the plan before allowing edits. Alternatively, use an Opus session in plan mode, save the approved plan, and start a fresh Sonnet session with that file. A separate session will not inherit unstated conversation context; include references, skill instructions, exact paths, acceptance criteria and outstanding debt in the handoff.

Use Haiku or another efficient model for clearly bounded auxiliary tasks when suitable, not automatically for complex rendering or geometry changes. Custom subagents can have distinct models and tool permissions. Extra agents consume usage and add coordination overhead. Start with a sequential workflow; use a dedicated orchestrator only when repeated, independent tasks justify it. Never use permission bypass to make orchestration easier. A plan is not a guarantee of error-free implementation.
