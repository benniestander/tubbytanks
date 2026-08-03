---
name: Aquatic Play
colors:
  surface: '#f6f9ff'
  surface-dim: '#d1dbe6'
  surface-bright: '#f6f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#ebf5ff'
  surface-container: '#e5effa'
  surface-container-high: '#dfe9f4'
  surface-container-highest: '#dae4ee'
  on-surface: '#131d24'
  on-surface-variant: '#424754'
  inverse-surface: '#28323a'
  inverse-on-surface: '#e8f2fd'
  outline: '#727786'
  outline-variant: '#c2c6d6'
  surface-tint: '#0059c8'
  primary: '#0057c3'
  on-primary: '#ffffff'
  primary-container: '#1f6feb'
  on-primary-container: '#fffcff'
  inverse-primary: '#afc6ff'
  secondary: '#775a00'
  on-secondary: '#ffffff'
  secondary-container: '#fdc73a'
  on-secondary-container: '#6f5400'
  tertiary: '#525c73'
  on-tertiary: '#ffffff'
  tertiary-container: '#6b748d'
  on-tertiary-container: '#fefbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d9e2ff'
  primary-fixed-dim: '#afc6ff'
  on-primary-fixed: '#001944'
  on-primary-fixed-variant: '#004299'
  secondary-fixed: '#ffdf9a'
  secondary-fixed-dim: '#f4bf32'
  on-secondary-fixed: '#251a00'
  on-secondary-fixed-variant: '#5a4300'
  tertiary-fixed: '#d9e2fe'
  tertiary-fixed-dim: '#bdc6e1'
  on-tertiary-fixed: '#121b2f'
  on-tertiary-fixed-variant: '#3d475d'
  background: '#f6f9ff'
  on-background: '#131d24'
  surface-variant: '#dae4ee'
  ink: '#0D1B2E'
  blue-deep: '#0B4F9E'
  blue-light: '#6FB3FF'
  sun-deep: '#F2A900'
  grey-muted: '#90A0B5'
typography:
  hero-h1:
    fontFamily: Fredoka
    fontSize: 54px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  hero-h1-mobile:
    fontFamily: Fredoka
    fontSize: 34px
    fontWeight: '700'
    lineHeight: '1.1'
  section-h2:
    fontFamily: Fredoka
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
  card-h3:
    fontFamily: Fredoka
    fontSize: 22px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: '1.55'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.15em
  button-text:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '700'
    lineHeight: '1'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  section-v: 96px
  container-max: 1140px
---

## Brand & Style

The brand identity is centered around a "Tubby" mascot—friendly, high-energy, and approachable. The visual style balances professional industrial reliability with a playful, optimistic spirit.

The design system utilizes a **Modern-Tactile** aesthetic. It combines clean, high-contrast layouts with soft, rounded geometry that mirrors the physical product's silhouette. Substantial whitespace, vibrant color accents, and subtle glassmorphic overlays create a layered, contemporary experience that feels both fun and trustworthy. 

The primary emotional goal is to lower the barrier to entry for industrial water solutions, making a "tank" feel as accessible and friendly as a household utility.

## Colors

The palette is driven by **Tubby Blue**, a vibrant, high-saturation blue that denotes water and energy. 

- **Primary (Tubby Blue):** Used for brand-identifying elements, active states, and core iconography.
- **Secondary (Sun Yellow):** Reserved strictly for primary Calls to Action (CTAs) and critical highlights to ensure maximum visual pop against blue and white backgrounds.
- **Deep Navy:** Used for heavy grounding elements, footer backgrounds, and primary headings to provide professional depth.
- **Sky Blue:** The foundational background color for sections and cards, replacing harsh whites with a soft, aquatic tint.

**Usage Guidelines for Sales/Rental:**
- **Sales Mode:** Use a combination of Primary Blue and Secondary Yellow.
- **Rental Mode:** Shift the primary interaction color to a slightly deeper shade or utilize a distinct "Rental" tag in `sun-deep` to differentiate service types without breaking the brand cohesion.

## Typography

This design system pairs the rounded, friendly character of **Fredoka** with the clinical precision of **Inter**.

- **Headings:** Fredoka is used for all display levels to mirror the rounded weight of the logo. It should always be set with tight letter-spacing to maintain a "bubbly" but structured look.
- **Body & UI:** Inter provides high legibility for technical specifications and form fields. It ensures the "professional" side of the brand is maintained.
- **Eyebrows:** Use `label-caps` in Navy or Tubby Blue to introduce sections, providing a clear hierarchy before the Fredoka headings take over.

## Layout & Spacing

The layout uses a **Fluid Grid** with a soft 4px baseline. 

- **Sectioning:** Use vertical padding of `section-v` to allow the brand elements to breathe. 
- **The Wave:** Use organic, wave-shaped SVG separators between major sections to break the horizontal "boxiness" of standard layouts.
- **Grid Models:**
    - **Desktop:** 12-column grid with 24px gutters.
    - **Tablet:** 6-column grid.
    - **Mobile:** 2-column or 1-column stack with 20px side margins.
- **Negative Space:** Trust strips and product images should frequently use negative margins (e.g., `-40px` to `-80px`) to overlap section boundaries, creating a sense of physical layering.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Colored Glows** rather than generic grey shadows.

- **Primary CTAs:** Utilize a "Sun Glow"—a drop shadow tinted with the secondary yellow color (`rgba(255, 201, 60, 0.4)`) to make buttons appear as if they are radiating light.
- **Floating Cards:** Use large, ultra-soft shadows with a hint of navy tinting for elements that sit above the background (e.g., Trust Strips).
- **Interactive Surfaces:** Hover states should involve a slight vertical lift (`-4px`) combined with an increase in shadow spread to simulate physical proximity.
- **Glassmorphism:** The Navigation Bar and side-drawers use a 10px backdrop-blur with 90% opacity white to maintain context while ensuring legibility.

## Shapes

The shape language is "Full-Rounded." There are no sharp corners in this design system.

- **Buttons & Chips:** Always use the `999px` pill-shape to match the mascot's limbs and the logo's fluid lines.
- **Cards & Containers:** Use `rounded-xl` (24px) for major layout containers and `rounded-lg` (16px) for inner product cards.
- **Form Inputs:** Soften the UI with a minimum of 10px radius on all input fields.

## Components

### Buttons
- **Primary:** Sun Yellow background, Navy text, pill-shaped. Includes the "Sun Glow" shadow.
- **Secondary:** Transparent with a 2px Tubby Blue border or Tubby Blue background with White text.
- **WhatsApp CTA:** Floating pill in the bottom right, utilizing the brand-specific green if necessary, but preferred in Sun Yellow to match the conversion funnel.

### Cards
- **Product Cards:** Sky Blue background, 16px radius, subtle 1px border (`#DCEBFA`). On hover, the card lifts and the border color shifts to Tubby Blue.
- **Why Us Cards:** Feature a 42px rounded icon container in Tubby Blue with a White icon stroke.

### Input Fields & Controls
- **Toggle Switch:** A high-visibility pill-style toggle used for the "Sales vs. Rental" switch. The active state should move a white pill over a Tubby Blue background.
- **Forms:** Inputs should use Sky Blue as a subtle fill color to reduce the "harshness" of the UI.

### Badges & Tags
- Used for guarantees (e.g., "10 Year Warranty"). These should be pill-shaped with `label-caps` typography, utilizing a Tubby Blue background with white text.
