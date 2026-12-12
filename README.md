# Blossoms — Botanical Art Challenge Studio

A mobile-first creative practice studio built with React, TypeScript, Vite, and Tailwind CSS. Spin the constraint wheel to generate drawing prompts, inspect curated color palettes, paint against a live focus timer with themed reference boards, upload completed studies, and track your creative streak and progress.

https://blossoms.ai.studio

## Features

- **Artist Accounts & Profile**: Sign up, sign in, or continue as a guest artist. User accounts, daily practice goals, streaks, and galleries are persisted per user in `localStorage`.
- **Constraint Wheel & Prompt Generator**: Choose a theme (**Botanical**, **Character**, **Environment**, or **Prop**) and optional difficulty (**Easy**, **Moderate**, **Hardcore**), spin the 8-petal wheel, and view your generated subject, color palette, and tool restriction.
- **Prompt Reroll & Palette Inspector**: Reroll individual constraints or the entire prompt, and inspect Hex/RGB values with one-tap copy confirmation toasts.
- **Creative Workspace**: Track focus time with a working countdown timer (`10m` / `25m` presets, Play/Pause/Reset), browse a 6-card theme-matched reference grid with tap-to-zoom lightbox previews, and jump straight to submission.
- **Artwork Upload & Error Handling**: Upload finished drawings (`PNG`, `JPG`, `WebP`) via file picker or drag-and-drop, rate difficulty (`1–5`), add reflection notes, and handle invalid uploads with clear retry prompts.
- **Gallery, Progress & Share Card**: New accounts start with an empty gallery state; uploaded studies populate the gallery grid, power real metrics on the **Progress** screen (streak, weekly activity, studio time, average rating, theme breakdown), and can be exported as a PNG share card or copied summary.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Icons & Motion**: Lucide React, Motion (`motion/react`)

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` (included with Node.js)

## Getting Started from GitHub

1. **Clone the repository**
   ```bash
   git clone <your-github-repo-url>
   cd <repo-folder-name>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will start on `http://localhost:3000`. Open it in your browser—on desktop it renders inside a centered `390 × 844` mobile studio frame, and on mobile viewports it fills the screen.

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs the Vite development server on port `3000`. |
| `npm run build` | Builds the production bundle into `dist/`. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`). |
| `npm run clean` | Removes `dist` and build artifacts. |

## Environment & Persistence

- **No API keys required**: All studio state, accounts, active timers, streaks, and uploaded artworks are stored locally in the browser via `localStorage`.

## Project Structure
src/
├── App.tsx                     # Root screen router, timer loop, and state orchestration
├── main.tsx                    # React entry point
├── index.css                   # Tailwind CSS v4 theme configuration
├── types.ts                    # Shared TypeScript interfaces
├── data/
│   └── challenges.ts           # Theme prompts, palettes, tool rules, and reference URLs
├── utils/
│   ├── share.ts                # Time formatters, clipboard copy, and PNG share card export
│   └── storage.ts              # Per-user localStorage persistence and image compression
└── components/
    ├── PhoneShell.tsx          # 390x844 viewport shell, toast notifications, 5-tab nav
    ├── ConstraintWheel.tsx     # Interactive 8-petal spinning wheel
    ├── BotanicalBloomSvg.tsx   # Signature botanical study illustration
    ├── ArtworkVisual.tsx       # Renders uploaded photos or fallback artwork
    ├── ScreenLogin.tsx         # Sign in / Create account / Guest entry
    ├── Screen1Studio.tsx       # Home studio, theme switcher, wheel, loading state
    ├── Screen2Prompt.tsx       # Prompt result & reroll controls
    ├── Screen3Palette.tsx      # Palette Hex/RGB swatch inspector
    ├── Screen4Workspace.tsx    # Focus timer & 2x3 reference grid lightbox
    ├── Screen5Submit.tsx       # Artwork file upload, rating, notes, and error banner
    ├── Screen6Success.tsx      # Completion confirmation & session growth summary
    ├── Screen7Gallery.tsx      # Botanical gallery grid & empty state
    ├── Screen8Detail.tsx       # Study detail view & PNG share card trigger
    ├── ScreenProgress.tsx      # Live streak, weekly rhythm, and theme metrics
    └
