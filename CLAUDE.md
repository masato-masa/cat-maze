# ねこめいろ (cat-maze) — Claude Code Game Studios

> This repository is the game **ねこめいろ** with Claude Code Game Studios
> (Donchitos/Claude-Code-Game-Studios v1.3.0) copied in. Open Claude Code **at
> this folder** so the hooks and rules load. The game's own conventions come
> first; see "Project rules (ねこめいろ)" at the end of this file.

## Claude Code Game Studios -- Game Studio Agent Architecture

Indie game development managed through 49 coordinated Claude Code subagents.
Each agent owns a specific domain, enforcing separation of concerns and quality.

## Technology Stack

- **Engine**: Web (Vite 8.2.2; no game library — DOM + CSS + SVG)
- **Language**: TypeScript
- **Version Control**: Git with trunk-based development
- **Build System**: Vite — `npm run build` (the project's own scripts; no single-file build)
- **Asset Pipeline**: the project's own, as it is (`src/assets/` imported in the code, `public/` for icons)

> **Note**: Engine-specialist agents exist for Godot, Unity, and Unreal with
> dedicated sub-specialists. Use the set matching your engine.

## Project Structure

@.claude/docs/directory-structure.md

## Engine Version Reference

<!-- ENGINE-REFERENCE-IMPORT: the line under this comment is engine-specific,
     and there is none until an engine is set. /setup-engine, the grow's record
     step and /project-settings (engine.name) write
     @docs/engine-reference/<engine>/VERSION.md here for the chosen engine. Skills
     that need the pinned version read that file on demand either way. -->
@docs/engine-reference/web/VERSION.md


## Technical Preferences

`project.yaml` at the repo root is the primary config store — engine, specialists,
naming, platform, performance, modes. Skills resolve it via `resolve_config`
(see `.claude/docs/config-resolution.md`).

`.claude/docs/technical-preferences.md` is the **legacy fallback**, read on demand
when a key is absent from `project.yaml`. It is not imported here: before
`/setup-engine` runs it is almost entirely `[TO BE CONFIGURED]` placeholders, and
after it runs `project.yaml` holds the real values.

## Coordination Rules

@.claude/docs/coordination-rules.md

## Collaboration Protocol

**User-driven collaboration, not autonomous execution.**
Every task follows: **Question -> Options -> Decision -> Draft -> Approval**

- Agents MUST ask "May I write this to [filepath]?" before using Write/Edit tools
  (exempt: `active.md` appends, agent memory, a subagent's new file at the path
  its orchestrating skill named; see `.claude/rules/agent-memory.md`)
- Agents MUST show drafts or summaries before requesting approval
- Multi-file changes require explicit approval for the full changeset
- No commits without user instruction
- A skipped or dismissed question is not an answer: act on nothing, re-ask in
  plain text and wait
- Started outside this file's folder? Warn first: hooks, deny rules and the
  ask-first mode load only when Claude Code starts here

See `docs/COLLABORATIVE-DESIGN-PRINCIPLE.md` for full protocol and examples.

> **First session?** Say "make me a game" (`/prototype`), or run `/start` to begin
> the guided onboarding flow.

## Coding Standards

@.claude/docs/coding-standards.md

## Context Management

Read `.claude/docs/context-management.md` on demand — it is a reference, not
session context. Two of its conventions are load-bearing and cited by name
elsewhere in the repo, so they are restated here rather than lost:

- **`production/session-state/active.md` is the session checkpoint.** The file is
  the memory, not the conversation. Read it first after any compaction, crash, or
  `/clear`.
- **Helpers in `.claude/scripts/` emit observations, never verdicts.** A script
  that scores or judges will eventually contradict a mode or override it cannot
  see. (Cited by `artifact-check.sh` and `adr-dep-graph.sh`.)


## Project rules (ねこめいろ)

These come from the owner and override the studio defaults where they differ.

- **Automation is `autonomous`** (`project.yaml`): the owner asked that a brushup
  or fix just goes ahead without confirmation. Decisions are logged in
  `production/session-logs/decision-log.md`. Changing the **core rules** of the
  puzzle (how slides, walking, the hole, stones, fish or the house work) still
  needs the owner's yes.
- **Rules live in one place**: `src/core/` is the pure rule engine; the solver,
  the CLI and the UI all call it. Never re-implement a rule in the UI.
- **Every stage's optimal move count is solver-verified.** After touching
  `src/levels/` or `src/core/`, run `npm run verify` and `npm test`.
- **UI is based on にゃんどく (masato-masa/nyandoku)** and the shared chrome in
  `src/styles/shared/` and `src/ui/shared/` (from masato-masa/shared-ui): home,
  stage select, header and sheets keep that look.
- **Assets**: keep the existing generated art and recorded sound
  (`src/assets/`). No code-drawn or code-synthesized replacements; new art or
  sound is generated (see `/art-bible`, `/asset-spec`).
- **Publishing**: after every change, `npm run deploy` (builds and pushes
  `dist/` to the `gh-pages` branch) so https://masato-masa.github.io/cat-maze/
  is current, and keep the game shelf entry in masato-masa/all-game
  (`index.html` row and README table) current.
- Third-party code reuse is listed in `THIRD_PARTY_NOTICES.md`.
