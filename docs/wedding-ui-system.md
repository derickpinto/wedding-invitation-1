# Bangalore Hindu Wedding Invitation UI System

## Design Direction

A minimal yet royal interface inspired by South Indian luxury invitation cards. The visual language balances sacred ceremony warmth and modern readability.

Core mood:
- Minimal structure
- Royal detailing
- Elegant white space
- Soft micro-motion
- Premium paper-card feel

## Brand Principles

- Use restraint: every decorative pattern must have purpose.
- Keep hierarchy ceremonial: blessings and muhurtham moments feel central.
- Blend tradition and modernity: temple motifs with contemporary layout rhythm.
- Respect mobile first: invitation should feel premium even on small screens.

## Color Palette

Primary palette:
- Deep Maroon: #6E1F2A
- Temple Gold: #C79A3B
- Sandalwood Cream: #F6EBDD
- Lotus Pink: #E7BAC4
- Dark Green: #234537

Supporting neutrals:
- Ivory Mist: #FCF7F0
- Brass Shadow: #8D6A2E
- Burnt Rose Ink: #8A4958
- Stone Text: #4B4037
- Border Soft Gold: #E9D7B5

Semantic usage:
- Background base: Sandalwood Cream
- Major headings and sacred highlights: Deep Maroon
- Interactive accents and separators: Temple Gold
- Success and confirmation states: Dark Green
- Romantic soft surfaces and image overlays: Lotus Pink at low opacity

Suggested gradients:
- Royal Glow: linear-gradient(140deg, #F6EBDD 0%, #F9EEDB 40%, #E7BAC4 100%)
- Ceremony Depth: linear-gradient(180deg, #6E1F2A 0%, #4F1520 100%)

## Typography System

Primary heading style:
- Font family: Marcellus, serif fallback
- Use for hero names, section titles, invitation title
- Character: regal, engraved-card feel

Body and long copy:
- Font family: Spectral, serif fallback
- Use for ceremony details, blessings text, RSVP helper copy
- Character: readable, warm, literary

Optional Sanskrit-accent display line:
- Font family: Tiro Devanagari Sanskrit, serif fallback
- Use sparingly for sacred line or mantra only

Type scale:
- Display XL: 52/58
- Display L: 40/46
- Title M: 30/36
- Section H: 24/30
- Body L: 18/28
- Body: 16/26
- Small label: 13/18

Tracking and rhythm:
- Headings letter spacing: 0.02em to 0.04em
- Label caps letter spacing: 0.12em
- Vertical rhythm base unit: 8px

## Spacing and Layout

Grid:
- Mobile: 4 columns, 16px gutters, max content 100%
- Tablet: 8 columns, 20px gutters
- Desktop: 12 columns, 24px gutters, max width 1200px

Card system:
- Primary invitation card radius: 20px
- Secondary cards radius: 14px
- Border: 1px solid #E9D7B5
- Shadow: 0 16px 36px rgba(79, 35, 20, 0.14)

Section spacing:
- Mobile block gap: 48px
- Desktop block gap: 72px

## Motion Language

Motion principles:
- Slow, graceful, and calm
- Never flashy or bouncing
- One key motion intent per section

Micro-animation specs:
- Fade-up reveal: 420ms, cubic-bezier(0.22, 1, 0.36, 1)
- Stagger between card children: 90ms
- Hover rise for CTA: translateY(-2px), 180ms ease
- Image parallax drift: 10px max over viewport scroll
- Pattern shimmer pulse: 6s loop, opacity 0.05 to 0.09

Scroll behavior:
- Smooth sectional progression with intersection-based reveal
- Sticky mini-nav appears after hero and fades in over 240ms
- Respect reduced motion preference by disabling parallax and long transitions

## Decorative Pattern System

Pattern motifs:
- Temple arch linework for separators
- Mandala watermark at low opacity behind hero and blessings
- Floral corner ornaments inspired by marigold and jasmine strings
- Thin gold filigree corners for major cards

Pattern usage rules:
- Keep opacity between 4% and 12%
- Do not place heavy motifs behind body text
- One dominant decorative motif per viewport region

## Component Design

### 1) Hero Invitation Card
Purpose:
- Establish ceremonial tone and announce the wedding.

Content:
- Invocation line
- Couple names
- Date and muhurtham
- Location city
- Primary CTA: View Details

UI behavior:
- Card appears with fade-up and soft shadow bloom
- Floral corners slide in by 8px with 300ms delay

### 2) Bride and Groom Introduction
Purpose:
- Humanize the invitation and introduce couple story.

Content:
- Circular portraits
- Short bios
- Family names

UI behavior:
- Portraits reveal with subtle mask wipe
- Names highlight on hover with gold underline grow

### 3) Wedding Ceremony Timeline
Purpose:
- Clarify the sequence of rituals.

Content:
- Ritual name
- Time
- Brief note

UI behavior:
- Vertical line draws on scroll
- Timeline nodes pulse once when entering viewport

### 4) Venue with Map
Purpose:
- Provide wayfinding and logistics.

Content:
- Venue card
- Address
- Embedded map
- Action buttons: Open Maps, Add to Calendar

UI behavior:
- Map card lifts on hover desktop; static on mobile
- Buttons have subtle gold glow on focus/hover

### 5) Photo Gallery
Purpose:
- Build emotional tone with curated memories.

Content:
- 6 to 10 images
- Optional lightbox captions

UI behavior:
- Masonry-like responsive grid
- Gentle zoom on hover desktop
- Lightbox fade with blurred backdrop

### 6) RSVP Section
Purpose:
- Confirm attendance cleanly.

Content:
- Name
- Guest count
- Attendance choice
- Dietary preferences
- Submit CTA

UI behavior:
- Form fields animate border from cream to gold on focus
- Success state appears with green check and blessing text

### 7) Blessings and Message Section
Purpose:
- Keep emotional and spiritual closure.

Content:
- Family gratitude note
- Optional elder quote or shloka

UI behavior:
- Background mandala slowly rotates 2 degrees over 10 seconds
- Text fades in with delayed stagger

### 8) Countdown to Wedding
Purpose:
- Build anticipation.

Content:
- Days, hours, minutes, seconds

UI behavior:
- Number flip transitions at 300ms
- Glow pulse every 5 seconds with very low intensity

### 9) Background Decorative Layer
Purpose:
- Sustain premium invitation atmosphere.

Content:
- Gradient wash
- Floral corner SVGs
- Gold grain texture overlay

UI behavior:
- Static on mobile for performance
- Optional subtle parallax on desktop

## Mobile-First Responsive Rules

- Start with stacked single-column sections.
- Keep body text at minimum 16px.
- Keep tap targets minimum 44px height.
- Avoid fixed-height cards for dynamic content.
- Prioritize RSVP and venue actions above fold in mobile detail flow.
- Compress decorative patterns on small screens to avoid clutter.

## Accessibility Rules

- Body text contrast minimum WCAG AA.
- Focus rings: 2px Temple Gold outline with 2px offset.
- Motion-reduced mode for all non-essential animations.
- Decorative SVGs must be aria-hidden.
- Form error and success states must include text, not color only.

## Layout Wireframe

Mobile flow:
1. Hero Invitation Card
2. Countdown Strip
3. Bride and Groom Introduction
4. Ceremony Timeline
5. Venue and Map
6. Photo Gallery
7. Blessings and Message
8. RSVP Form
9. Footer Ritual Motif

Desktop wireframe:
- Header Layer:
  Hero card centered on textured cream canvas
- Main Layer:
  Left column: Couple intro + Blessings
  Right column: Countdown + Venue + RSVP quick card
- Full-width bands:
  Timeline band
  Gallery band
- Footer:
  Sacred closing line with temple divider

ASCII wireframe:

[ Decorative Top Pattern ]
[        HERO INVITATION CARD        ]
[ Countdown ]
[ Bride Intro ] [ Groom Intro ]
[          CEREMONY TIMELINE         ]
[ Venue + Map      ] [ RSVP Summary ]
[             PHOTO GALLERY          ]
[        BLESSINGS AND MESSAGE       ]
[              RSVP FORM             ]
[ Decorative Temple Footer Pattern ]

## Token Recommendation

Design tokens to maintain consistency:
- color.*
- typography.*
- spacing.*
- radius.*
- shadow.*
- motion.duration.*
- motion.easing.*
- pattern.opacity.*

This enables future templates to swap visual identity while preserving interaction quality.
