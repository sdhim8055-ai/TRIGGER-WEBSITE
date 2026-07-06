# TRIGGER Gaming Cafe — Product Requirements

## Original Problem Statement
Create a fully functional gaming cafe website named TRIGGER in a gaming theme.
Location: MS Apartments, Manipal, Vidyaratna Nagar, Udupi, Karnataka 576104
Phone: 096639 01700 · Hours: 9 AM – 11:30 PM daily.

## Architecture
- Frontend: React (single-page marketing site), Tailwind, shadcn primitives, Phosphor icons, react-fast-marquee, sonner toasts.
- Backend: FastAPI + MongoDB.
- No auth; single contact form endpoint that persists leads to Mongo.

## User Personas
- College gamers in Manipal (Manipal University students)
- Casual walk-in players
- Competitive squads registering for tournaments

## Core Requirements
- Landing hero + tagline
- Games showcase (Valorant, CS2, GTA V, FIFA, PUBG, Fortnite, Apex, CoD, LoL, Dota 2, etc.)
- PC specs / rigs section
- Pricing packages (Quick Play ₹80/hr, Gamer Pass ₹350/5hrs, Night Owl ₹600/night)
- Tournaments & events section
- Contact + Google Maps location + WhatsApp CTAs
- Contact form (backend POST /api/contact)

## Implemented (Dec 2025)
- Full landing page with 5 sections + hero
- Contact form persists to MongoDB (POST /api/contact, GET /api/contact)
- WhatsApp deep-link CTAs to +91 96639 01700
- Google Maps embed with dark-mode CSS filter
- Kinetic marquee, tetris game grid, control-room specs grid
- Dark Electric&Neon theme (red #FF2A2A + cyan #00F0FF)
- Rajdhani/Outfit/JetBrains Mono typography
- All interactive elements have data-testid

## Backlog / Next
- P1: Admin dashboard to view contact leads
- P1: Real tournament registration with roster fields
- P2: Photo gallery of the cafe interior
- P2: Membership subscription tiers
- P2: Google Analytics + Meta Pixel for conversion tracking
