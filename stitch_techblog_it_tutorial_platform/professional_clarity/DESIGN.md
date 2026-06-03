---
name: Professional Clarity
colors:
  surface: '#faf8ff'
  surface-dim: '#d9d9e5'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3fe'
  surface-container: '#ededf9'
  surface-container-high: '#e7e7f3'
  surface-container-highest: '#e1e2ed'
  on-surface: '#191b23'
  on-surface-variant: '#434655'
  inverse-surface: '#2e3039'
  inverse-on-surface: '#f0f0fb'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#0058be'
  on-secondary: '#ffffff'
  secondary-container: '#2170e4'
  on-secondary-container: '#fefcff'
  tertiary: '#943700'
  on-tertiary: '#ffffff'
  tertiary-container: '#bc4800'
  on-tertiary-container: '#ffede6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc6ff'
  on-secondary-fixed: '#001a42'
  on-secondary-fixed-variant: '#004395'
  tertiary-fixed: '#ffdbcd'
  tertiary-fixed-dim: '#ffb596'
  on-tertiary-fixed: '#360f00'
  on-tertiary-fixed-variant: '#7d2d00'
  background: '#faf8ff'
  on-background: '#191b23'
  surface-variant: '#e1e2ed'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 60px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style

The design system is built on a foundation of **Corporate Modernism**, emphasizing clarity, efficiency, and professional trust. It is designed for SaaS and enterprise environments where information density must be balanced with high legibility. 

The aesthetic is characterized by a "Soft Professional" feel—utilizing subtle depth, generous whitespace, and a refined color palette to reduce cognitive load. The UI should evoke a sense of reliability and precision, making complex tasks feel manageable and structured.

## Colors

The palette is anchored by a deep **Primary Blue (#2563EB)** for core actions and a lighter **Secondary Blue (#3B82F6)** for accents and supportive elements. 

- **Neutral Foundations:** The background uses a cool slate tint (#F8FAFC) to differentiate from pure white surface containers (#FFFFFF), creating a natural hierarchy between the workspace and the content cards.
- **Functional Colors:** Success, Warning, and Error tones have been calibrated for the light theme to ensure AA/AAA accessibility contrast ratios against white and light-gray backgrounds.
- **Borders:** All UI divisions use a soft slate border (#E2E8F0) to maintain structure without creating visual noise.

## Typography

This design system exclusively uses **Plus Jakarta Sans**, a modern geometric sans-serif that offers a friendly yet professional tone. 

- **Hierarchy:** Use Bold (700) and Semi-Bold (600) for headlines to create a clear visual anchor.
- **Body Text:** Use Regular (400) for all long-form content to ensure maximum readability.
- **Spacing:** Negative letter-spacing is applied to larger display sizes to maintain a tight, editorial feel, while labels use slight tracking to improve legibility at small scales.

## Layout & Spacing

The layout follows a **Fluid Grid** philosophy with a standard 12-column system for desktop environments. 

- **Rhythm:** An 8px linear scale is used for all spatial relationships. 4px (xs) is reserved for tight internal component spacing, while 16px (md) and 24px (lg) are the standard for layout gutters and card padding.
- **Breakpoints:**
  - **Mobile (< 768px):** 4-column layout, 16px side margins.
  - **Tablet (768px - 1024px):** 8-column layout, 24px side margins.
  - **Desktop (> 1024px):** 12-column layout, 32px side margins or max-width container of 1440px.

## Elevation & Depth

This design system uses **Tonal Layering** combined with **Ambient Shadows** to define hierarchy. 

- **Level 0 (Canvas):** #F8FAFC. The lowest layer.
- **Level 1 (Cards/Sidebar):** #FFFFFF. Used for primary content containers. These should feature a subtle 1px border (#E2E8F0).
- **Level 2 (Floating):** Used for dropdowns and popovers. These elements should lose their border and gain a soft, diffused shadow: `0px 10px 15px -3px rgba(0, 0, 0, 0.05)`.
- **Level 3 (Modals):** High-elevation elements. Use a stronger shadow: `0px 20px 25px -5px rgba(0, 0, 0, 0.1)`.

## Shapes

The shape language is **Rounded**, strike a balance between a modern startup feel and traditional enterprise software.

- **Components (Buttons, Inputs):** 0.5rem (8px) radius.
- **Large Containers (Cards):** 1rem (16px) radius.
- **Extra Large (Modals, Feature Sections):** 1.5rem (24px) radius.
- **Pills:** Full radius is reserved for Tags, Chips, and specific Badge indicators.

## Components

- **Buttons:** Primary buttons use the Primary Blue background with white text. Secondary buttons use a transparent background with a 1px border (#E2E8F0) and Text Primary color.
- **Inputs:** Fields use a white background, the standard 8px radius, and the #E2E8F0 border. On focus, the border transitions to Primary Blue with a subtle 2px glow.
- **Cards:** White surfaces with 16px padding. Titles should be Headline-MD.
- **Chips:** Soft background colors (e.g., Primary at 10% opacity) with Primary-colored text for a "ghost" effect.
- **Lists:** Clean rows with a 1px bottom border for separation. Interactive rows should have a light hover state (#F1F5F9).
- **Sidebar:** Solid #FFFFFF with a 1px right-hand border. Active states should use a vertical 4px bar of Primary Blue on the left edge.