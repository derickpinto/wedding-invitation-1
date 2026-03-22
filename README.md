# Luxury Hindu Wedding Invitation SPA

Template-based Single Page Application for South Indian Hindu wedding invitations (Bangalore, Karnataka).

The platform supports:

- dynamic data-driven invitations from JSON
- multiple luxury templates
- subtle premium animations
- shareable unique links like `/invite/rahul-ananya`
- responsive mobile-first rendering
- scalable architecture for future templates and invite slugs

## Modern Stack

- React 19 + TypeScript + Vite 8
- React Router for SPA routing
- Framer Motion for performant micro-animations
- CSS token-driven theming and reusable section styles

## Architecture

```mermaid
flowchart TD
        A[Request /invite/:slug] --> B[React Router]
        B --> C[InvitationPage]
        C --> D[getInvitationBySlug]
        D --> E[config.json slug mapping]
        D --> F[Invitation JSON data]
        C --> G[Template Registry]
        G --> H[Template Module]
        H --> I[layout + theme + animations + components]
        C --> J[mergeDataFromQuery]
        F --> J
        J --> K[Dynamic Render]
        I --> K
```

## Project Structure

```text
wedding-template/
├─ public/
│  └─ assets/
│     └─ templates/
│        └─ south-indian-royal/
│           ├─ floral-corner.svg
│           ├─ jasmine-garland.svg
│           ├─ lotus-motif.svg
│           ├─ mandala-watermark.svg
│           └─ temple-divider.svg
├─ src/
│  ├─ data/
│  │  └─ invitations/
│  │     ├─ config.json
│  │     ├─ bangalore-classic.json
│  │     ├─ bangalore-modern.json
│  │     ├─ rahul-ananya.json
│  │     └─ index.ts
│  ├─ pages/
│  │  └─ InvitationPage.tsx
│  ├─ template-engine/
│  │  ├─ mergeDataFromQuery.ts
│  │  ├─ registry.ts
│  │  ├─ types.ts
│  │  └─ templates/
│  │     ├─ temple-classic/
│  │     ├─ royal-maroon/
│  │     └─ minimal-lotus/
│  ├─ App.tsx
│  ├─ index.css
│  └─ main.tsx
├─ docs/
│  ├─ invitation-link-system.md
│  └─ wedding-ui-system.md
└─ README.md
```

## Template Engine

Each template is modular and contains:

- `layout.tsx`
- `theme.ts`
- `animations.ts`
- `components.tsx`

Implemented templates:

- `temple-classic` (Classic South Indian)
- `royal-maroon` (Modern Luxury)
- `minimal-lotus` (Traditional Temple Theme)

## Dynamic Data Rendering

Wedding data is stored in JSON and shaped by `InvitationData` in `src/template-engine/types.ts`.

Core fields include:

- bride and groom names
- date, time, venue, map location
- family names
- events: haldi, mehendi, muhurtham, reception
- gallery images
- RSVP link

Runtime flow:

1. Read slug from `/invite/:slug`.
2. Resolve slug via `src/data/invitations/config.json`.
3. Load invitation JSON by `data_id`.
4. Resolve template by `template_id`.
5. Merge optional query overrides.
6. Render invitation with selected template module.

## Shareable Link Support

Example:

- `https://your-site.com/invite/rahul-ananya`

Copy-link behavior is implemented in `InvitationPage.tsx` and supports canonical slug links.

## Design and Animation

Luxury South Indian visual language includes:

- marigold floral corners
- jasmine garland top motif
- lotus motif in blessings section
- temple divider pattern overlay
- gold accents and glowing card border
- subtle petal-fall decorative effect

Performance and accessibility:

- transform/opacity-first animations
- reduced-motion fallback
- trimmed decorative load on small screens

## Development

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Deployment Instructions

### Option 1: Vercel

1. Push repository to GitHub.
2. Import project in Vercel.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Deploy.

SPA fallback for deep links (`/invite/:slug`) is handled by Vercel automatically for Vite static output in most setups. If needed, add `vercel.json` rewrite:

```json
{
    "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Option 2: Netlify

1. Connect repo in Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add `public/_redirects` with:

```text
/* /index.html 200
```

### Option 3: Static Hosting (Nginx/S3/CloudFront)

- Upload `dist/` output.
- Configure SPA fallback so unknown routes serve `index.html`.

## Scaling the Platform

To add a new invitation:

1. Create JSON in `src/data/invitations/`.
2. Register it in `src/data/invitations/index.ts`.
3. Add slug mapping entry in `src/data/invitations/config.json`.

To add a new template:

1. Create a new folder in `src/template-engine/templates/`.
2. Implement `layout`, `theme`, `animations`, `components`.
3. Register template in `src/template-engine/registry.ts`.
