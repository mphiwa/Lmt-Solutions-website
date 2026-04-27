---
description: LMT Solutions website project rules for Cursor/Codex
alwaysApply: true
---

# LMT Solutions Website — Cursor/Codex Rules

## Project goal

Build a fresh marketing website for LMT Solutions, a graphic design and web development business.

The coded website must closely follow the Google Stitch design references stored in `reference/stitch/`.

## Source of truth

Before editing, Codex must inspect:

- `docs/PROJECT_BRIEF.md`
- `docs/DESIGN_SOURCE.md`
- `docs/AI_WORKFLOW.md`
- The relevant files inside `reference/stitch/`

Do not invent a new design direction unless explicitly asked.

## Working style

- Plan before editing.
- Read the relevant files before proposing changes.
- Keep changes small and reviewable.
- Implement one page or one section at a time.
- After changes, summarize files touched and why.
- Always provide verification steps after edits.

## Design rules

- The Google Stitch output is the visual reference.
- Preserve the overall layout, spacing, hierarchy, and page structure from the Stitch designs.
- Improve code quality, responsiveness, and accessibility where needed.
- Do not blindly copy messy generated code if cleaner React/Tailwind structure is better.
- Use the official LMT logo from `src/assets/` once provided.
- Do not use placeholder branding if the real logo is available.

## Technical guardrails

- Do not add backend, database, authentication, payments, or dashboard functionality.
- This is a public marketing website only.
- Do not add unnecessary dependencies.
- Do not edit environment files or add secrets.
- Do not create fake client testimonials, fake portfolio items, or fake company claims unless clearly marked as placeholder.

## Verification

Default checks after implementation:

- Run the dev server.
- Check the website in the browser.
- Confirm mobile responsiveness.
- Run the production build.
- Report any remaining visual mismatches from the Stitch reference.
