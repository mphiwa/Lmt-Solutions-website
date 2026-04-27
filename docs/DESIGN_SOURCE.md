# Design Source — Google Stitch Reference

## Location

The Google Stitch export is stored in:

`reference/stitch/`

Expected folders include:

- `homepage`
- `our_services`
- `our_work`
- `pricing_packages`
- `contact_us`
- `lmt_heritage_modern`

## How Codex should use the Stitch files

Codex must inspect the relevant Stitch files before implementation.

Priority order:

1. Screenshots/images for visual fidelity
2. Design markdown/spec files for layout and style intent
3. Generated HTML/CSS as reference only

Generated Stitch code may be useful, but Codex should not blindly copy it if it creates poor project structure.

## Visual fidelity requirements

The coded website should preserve:

- Overall page structure
- Hero layout
- Navigation style
- Section ordering
- Typography hierarchy
- Color palette
- Spacing rhythm
- Card layouts
- Button styles
- Mobile-first responsiveness

## Acceptable improvements

Codex may improve:

- Accessibility
- Semantic HTML structure
- Responsive behavior
- Component reuse
- Tailwind organization
- Image optimization
- Code readability

## Not allowed without approval

Codex must not:

- Change the brand direction
- Replace the design with a generic agency template
- Add fake advanced functionality
- Add backend features
- Add unnecessary animation libraries
- Add fake claims, fake clients, or fake testimonials
