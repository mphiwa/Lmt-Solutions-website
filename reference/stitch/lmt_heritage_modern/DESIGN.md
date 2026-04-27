---
name: LMT Heritage Modern
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#45464c'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#575e70'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#141b2b'
  on-primary-container: '#7d8497'
  inverse-primary: '#c0c6db'
  secondary: '#1b6b4f'
  on-secondary: '#ffffff'
  secondary-container: '#a6f2cf'
  on-secondary-container: '#247155'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#001d35'
  on-tertiary-container: '#5587bc'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dce2f7'
  primary-fixed-dim: '#c0c6db'
  on-primary-fixed: '#141b2b'
  on-primary-fixed-variant: '#404758'
  secondary-fixed: '#a6f2cf'
  secondary-fixed-dim: '#8bd6b4'
  on-secondary-fixed: '#002115'
  on-secondary-fixed-variant: '#00513a'
  tertiary-fixed: '#d0e4ff'
  tertiary-fixed-dim: '#9ccaff'
  on-tertiary-fixed: '#001d35'
  on-tertiary-fixed-variant: '#03497a'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  h1:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  h2:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 20px
  container-max: 1200px
---

## Brand & Style

The design system for LMT Solutions is built on the foundation of **Corporate Modernism** with a distinct local South African warmth. It avoids the cold, detached nature of global tech startups in favor of a "Practical Creative" aesthetic. The interface prioritizes clarity and approachability, signaling to local businesses that LMT is a professional partner that is both accessible and highly skilled.

The visual direction uses expansive white space and clear structural divisions to evoke trustworthiness. Soft, mint-to-blue gradients are utilized sparingly as atmospheric backgrounds or subtle accents, mirroring the calm confidence of the brand's primary visual identity.

## Colors

This design system utilizes a high-contrast palette grounded in Dark Navy and Charcoal for critical UI elements, ensuring maximum readability and professional weight. 

- **Primary & Accents:** The Dark Navy (#111827) is the workhorse color, used for typography, borders, and high-priority CTA buttons.
- **Brand Gradients:** A signature gradient is formed between Mint (#A7F3D0) and Soft Aqua (#93C5FD). This should be used for hero backgrounds, card hover states, or section dividers to inject the "creative" element of the agency.
- **Surface:** The primary background remains a clean white (#FFFFFF) or a very light gray (#F9FAFB) to maintain a sense of order and cleanliness.

## Typography

The typography is centered on **Plus Jakarta Sans**, chosen for its modern geometry and excellent legibility on mobile devices. It bridges the gap between a friendly "creative" feel and a "corporate" structure. 

Headlines should use tighter letter spacing and heavier weights to command attention, while body text remains generously spaced to ensure comfort during long-form reading. To maintain the "Practical" brand pillar, keep font sizes slightly larger than industry standard to aid accessibility for a broad local demographic.

## Layout & Spacing

This design system employs a **Fixed Grid** philosophy for desktop layouts, transitioning to a fluid single-column layout for mobile. A 12-column grid is used for the web, ensuring that creative portfolio pieces and service cards align with mathematical precision.

Spacing follows an 8pt rhythm, emphasizing "breathing room" to avoid a cluttered or "cheap" appearance. Generous vertical margins (Section Spacing: `xl`) are used to separate service offerings, allowing each creative solution to stand on its own.

## Elevation & Depth

To maintain a grounded and professional feel, depth is communicated through **Tonal Layers** and **Low-contrast Outlines** rather than aggressive shadows.

- **Surface Levels:** Use a light gray background (#F9FAFB) for the main page body, with white (#FFFFFF) cards sitting "on top."
- **Borders:** Subtle 1px borders in a muted version of the primary navy (approx 10% opacity) define card boundaries.
- **Shadows:** When necessary for interactivity (like a button hover), use a single, highly diffused "Ambient Shadow" with 4% opacity to create a soft lift without looking "tech-heavy."

## Shapes

The shape language is consistently **Rounded (8-12px)**. This radius is applied to cards, buttons, and input fields. It is soft enough to be approachable but sharp enough to feel professional and architectural. 

Circular shapes are reserved exclusively for the LMT Solutions logo and specific profile avatars to provide a rhythmic counterpoint to the rectangular grid of the agency's portfolio.

## Components

### Buttons
Primary buttons use the Dark Navy (#111827) background with White text for maximum contrast and "action" clarity. Secondary buttons should use a ghost style with a 1px border.

### Cards
Cards are the primary content vessel. They feature a white background, 1px subtle border, and 12px corner radius. On hover, cards can transition to a very soft Mint gradient border to signify engagement.

### Input Fields
Inputs are clean with 8px rounded corners and a 1px border. Focus states use the Mint (#A7F3D0) color for the border to provide a soft, non-aggressive signal of activity.

### Portfolio Chips
Use small, pill-shaped tags with a light Mint background (#A7F3D0 at 20% opacity) and Dark Navy text to categorize projects (e.g., "Social Media," "Branding").

### Navigation
The navigation bar should be sticky with a subtle backdrop blur effect to maintain context as the user scrolls through the agency's services.