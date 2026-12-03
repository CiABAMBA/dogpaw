# Pawmatch

A Tinder-style web app that matches people who want to adopt with dogs living in shelters. Adopters swipe through dogs; shelters review the adopters who liked them; when both say yes, they chat and book a visit.

**This is a clickable prototype.** There is no backend yet: sample dogs, shelters and adopters live in `src/data/dogs.ts`, and everything a visitor does (their answers, likes, matches and messages) is kept in their own browser's localStorage.

## Screens

| Route | Screen | Accent |
| --- | --- | --- |
| `/` | Welcome — choose adopter or shelter | tangerine |
| `/adopt` | Adopter sign-up (home questionnaire) | tangerine |
| `/discover` | Swipe dogs (drag, buttons or ← / → keys), match sheet | berry |
| `/matches` | Matches and pending likes | sky |
| `/matches/[id]` | Chat with the shelter | sky |
| `/profile` | Edit your answers, reset the demo | grape |
| `/shelter` | Shelter sign-up | teal |
| `/shelter/dashboard` | Shelter dashboard: review adopters, list dogs, add a dog | teal |

In the prototype, Biscuit, Olga and Nuvola's shelters have "already approved you", so liking them is an instant match; the others stay pending.

## Design system

Styles follow the Pawmatch design system: `src/styles/tokens.css` holds its colour, spacing, radius and type tokens (light and dark), and `src/styles/components.css` its component styles. React versions of its components live in `src/components/ui.tsx`, `Field.tsx`, `DogCard.tsx` and `TabBar.tsx`. Each screen sets its accent with `<Screen accent="…">`. The theme follows the device setting and can be switched with the moon/sun button.

Fonts (Bricolage Grotesque and Figtree) are self-hosted from Fontsource.

Dog photos in `src/assets/dogs` are AI-generated placeholders. The real app must show each shelter's own photos.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Next steps for a real app

- Accounts and roles (adopter / shelter) with authentication
- A database for dogs, likes, matches and messages (e.g. Postgres)
- Photo uploads for shelters (e.g. Vercel Blob)
- Real-time or polled chat, and shelter verification
