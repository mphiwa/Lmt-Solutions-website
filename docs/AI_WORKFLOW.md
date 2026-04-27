# AI Workflow — LMT Solutions Website

## Core loop

Use this loop for every Codex task:

1. State the task
2. Read relevant files
3. Propose a plan
4. Wait for approval
5. Implement the smallest useful slice
6. Verify
7. Summarize changes
8. Commit only when asked

## Tool roles

### Codex

Use Codex for:

- Inspecting the Stitch design export
- Planning the frontend structure
- Creating the React/Vite/Tailwind scaffold
- Implementing pages/components
- Fixing build/type errors
- Improving responsiveness
- Reviewing its own diff before commit

### Claude Code

Optional later. Use Claude only for:

- Final review
- Finding missed visual/technical issues
- Second-opinion architecture review
- Refactoring after the first working version exists

## First implementation order

Recommended order:

1. Project scaffold
2. Global layout, theme, navigation, footer
3. Homepage
4. Services page/section
5. Work page/section
6. Pricing page/section
7. Contact page/section
8. Mobile responsiveness pass
9. Production build verification

## Rules for Codex

- Do not implement all pages in one huge uncontrolled diff.
- Start with scaffold + homepage only.
- Use the Stitch files as visual reference.
- Ask before adding libraries.
- Keep the first version simple.
- Prefer clean components over copied generated HTML.
- Do not add backend functionality.

## Verification checklist

After each implementation slice:

- Confirm the dev server runs.
- Check the relevant page in browser.
- Compare against the Stitch reference.
- Check mobile width.
- Run production build.
- Summarize remaining mismatches.
