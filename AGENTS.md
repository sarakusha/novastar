# Repository Instructions

## Internal package dependencies

Use ordinary semver ranges such as `^2.5.1` for dependencies between published
`@novastar/*` packages. Do not use the `workspace:` protocol in a publishable
package manifest: this repository may publish packages directly with `npm
publish`, which does not rewrite workspace ranges.

Before publishing a package, create its tarball and inspect the packaged
`package.json`. After publishing, verify the version, dependency ranges, and
dist-tags from the npm registry. Do not push release commits or tags until those
registry checks pass.

## Commit messages

Use Conventional Commits for all commit messages.

Choose the type by the main purpose of the change. Use `fix` when you can name the specific bug the commit corrects. These entries appear under **Bug Fixes** in the changelog. Use `feat` for new or intentionally enhanced user-facing behavior, including improvements to existing screens.

After each substantial and final change that should be committed separately, immediately suggest a commit message. Put each suggested message in its own fenced code block containing only the commit text so it can be copied in one click.

## Subagent Orchestration Policy

Handle a small task directly when a tool call or a local edit and check would cost less than briefing and reviewing a subagent. For larger tasks, delegate independent pieces where doing so saves effort or materially reduces risk. Group related lookups into one assignment.

### Choose the agent by complexity and cost of failure

By default, call `spawn_agent` with `fork_turns="none"` and explicitly set `model` and `reasoning_effort`. Choose the least expensive available combination that can reliably complete the assignment. Include the relevant decisions, constraints, and file paths in a short, self-contained brief. Use `fork_turns="all"` only when the assignment needs the full history and warrants the parent's model and effort. In that case, omit both overrides.

- For bounded work with an easy check, use a fast, inexpensive model with `low` effort. Examples include tracing callers of a generated setter or adding a fixture with known expected bytes.
- For a feature or fix in a known subsystem that requires following several code paths, use a general-purpose coding model with `medium` effort. Give it ownership of one coherent change and a way to verify it.
- Keep ambiguous or high-impact decisions with the primary agent, especially when interpreting a wire format or changing what gets written to a controller. A cheaper agent can still collect call sites or fixtures. Use a strong model with `high` effort for independent analysis when a second assessment could catch a consequential error.

### Assign clear ownership

Give each subagent the objective, relevant files and known facts, scope, acceptance criteria, and checks to run. Specify whether the assignment is read-only or which files it may edit. Run independent assignments in parallel. Resolve shared contracts first and give each edited file one owner at a time. Preserve existing work in the shared tree.

Subagents may commit only when the assignment explicitly calls for a commit and the change is isolated and verified. Follow the repository's commit conventions above.

### Verify the integrated result

Require a short report of findings or changed files, checks run and their outcomes, remaining uncertainties, and any commit hash. The primary agent inspects the actual diff or supporting evidence, checks how the pieces work together, and runs the checks needed to verify the original request. For example, an adapter test can verify encoded bytes. Claim physical scoreboard compatibility only when supported by a device test.

When review uncovers a defect, give the implementer the failing case or correct it directly, then verify the correction. If the evidence conflicts or a focused retry still fails, the primary agent takes over or escalates the unresolved question to a stronger model. The primary agent owns the final result and reports what was verified and what remains uncertain.
