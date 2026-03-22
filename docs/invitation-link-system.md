# Invitation Link System

This project supports unique invitation links using slug-based routing.

Example link:
- /invite/rahul-ananya

## Data structure

1. Invitation JSON files (actual wedding content):
- src/data/invitations/rahul-ananya.json
- src/data/invitations/bangalore-classic.json
- src/data/invitations/bangalore-modern.json

Each invitation JSON contains:
- bride_name
- groom_name
- wedding_date
- wedding_time
- venue
- map_location
- family_names
- events (haldi, mehendi, muhurtham, reception)
- photo_gallery
- RSVP_link

2. Slug config JSON (link to data and template):
- src/data/invitations/config.json

Each config entry:
- slug: unique URL part
- template_id: template from template registry
- data_id: key that points to invitation JSON

## Dynamic route logic

- Router path is /invite/:slug
- Page resolves slug to invitation config (template_id + data_id)
- Data is merged with query overrides
- Template engine renders dynamic UI using selected template and data

Implementation files:
- src/App.tsx
- src/pages/InvitationPage.tsx
- src/data/invitations/index.ts
- src/template-engine/registry.ts

## Link sharing support

- Canonical link is generated from origin + slug
- Copy button includes query parameters if present

Implementation:
- src/data/invitations/index.ts (generateInvitationLink)
- src/pages/InvitationPage.tsx (copy link handler)

## Add a new invitation in 3 steps

1. Add JSON data file:
- src/data/invitations/<new-id>.json

2. Register JSON import and mapping:
- src/data/invitations/index.ts

3. Add config entry with slug:
- src/data/invitations/config.json

After this, your link will work as:
- /invite/<your-slug>
