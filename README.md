# NST Experience Hub

**THINK. PLAY. DISCOVER.**

An interactive technology studio created for **Newton School of Technology (NST)** for live IOI Olympiad showcase stations—welcoming parents, students, and visitors to explore five short, playful technology experiences on smartphones, tablets, laptops, and desktop displays.

---

## Five Interactive Experiences

1. **AI Detective** (`src/activities/AIDetective/`)
   - 22 curated local images (11 real camera photographs and 11 AI-generated images) across animals, landscapes, food, architecture, and everyday objects.
   - Visitors guess **Real Image** vs **AI Generated**, read immediate explanations, and learn why visual clues alone are never foolproof.
2. **Brain Test** (`src/activities/BrainTest/`)
   - Playable as a **Full Studio Mix** or by individual category:
     - **Memory Tray** (16 memory objects with a 6-second study timer and early-ready button)
     - **Number Patterns** (16 sequence questions)
     - **Logical Reasoning** (16 approachable puzzles)
     - **Visual Observation** (12 crisp SVG visual challenges)
3. **Code Cracker** (`src/activities/CodeCracker/`)
   - 24 Python output-prediction snippets (8 Easy, 8 Medium, 8 Hard) covering variables, arithmetic, comparisons, conditionals, loops, strings, lists, and logical operators.
   - Custom lightweight Python syntax highlighter and line-by-line explanations.
4. **AI Creator** (`src/activities/AICreator/`)
   - 6 categories (**Future World**, **Fantasy**, **Space Exploration**, **Animal Kingdom**, **Futuristic India**, **Creative Architecture**) with 3 prompts each (18 local pre-generated artworks).
   - Includes **Surprise Me**, previous/next gallery browsing, and a provider abstraction (`src/services/imageGenerationService.ts`) ready for plugging in a live image-generation API later.
5. **Optical Illusions** (`src/activities/OpticalIllusions/`)
   - 12 interactive vector illusions across Ambiguous Images, Geometric Illusions, Impossible Shapes, Motion Illusions, Figure-Ground Illusions, and Perspective Illusions.
   - Includes observation instructions, optional hints, interactive alignment/guide toggles, explanations, and `prefers-reduced-motion` support.

---

## Project Structure

```text
├── public/
│   ├── images/
│   │   ├── ai-creator/       # 18 local pre-generated artworks + fallback SVG
│   │   └── ai-detective/     # 22 local curated photos/AI images + fallback SVG
│   └── sw.js                 # Production service worker for offline reload support
├── src/
│   ├── activities/
│   │   ├── AICreator/
│   │   ├── AIDetective/
│   │   ├── BrainTest/
│   │   ├── CodeCracker/
│   │   └── OpticalIllusions/
│   ├── components/           # Header, Footer, ActivityShell, VolunteerPanel, SVG illustrations
│   ├── data/                 # Local datasets for all 5 activities
│   ├── pages/                # HomePage dashboard
│   ├── services/             # ImageGenerationProvider abstraction for AI Creator
│   ├── styles/               # Tailwind v4 theme tokens & reduced-motion rules
│   ├── types/                # TypeScript interfaces
│   ├── utils/                # Anonymous localStorage & shuffle helpers
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── vercel.json
└── vite.config.ts
```

---

## Local Development Setup

### Prerequisites
- **Node.js** `18+` (tested with `v26.13.1`)
- **npm** `9+`

### Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (with hot reload)
npm run dev

# 3. Type-check TypeScript
npm run typecheck

# 4. Build production bundle (outputs to dist/)
npm run build

# 5. Preview production build locally (also activates public/sw.js)
npm run preview
```

---

## Deploying to Vercel

This project is pre-configured for zero-setup deployment on Vercel:

1. Push this repository to GitHub, GitLab, or Bitbucket (or use the Vercel CLI).
2. In Vercel, click **Add New Project** and import the repository.
3. Keep the detected **Vite** framework preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. `vercel.json` is included so SPA fallback routing resolves cleanly.
5. Click **Deploy**.

Or via CLI:

```bash
npm i -g vercel
vercel --prod
```

---

## Volunteer Control Panel & Privacy

- Click **Volunteer** in the header (or press **Shift + V** on desktop) to open the discreet Volunteer Control Panel.
- Volunteers can:
  - Return cleanly to the homepage
  - Toggle presentation **Fullscreen**
  - Restart the active activity
  - Reset the current visitor session (with confirmation dialog)
  - View anonymous per-device activity start counts (`localStorage` only)
  - Launch any activity directly
  - Reset all anonymous session data (with confirmation dialog)
- **Zero PII**: No visitor names, emails, phone numbers, or personal identifiers are ever requested or stored.

---

## Offline Readiness

- All questions, SVG illustrations, and images are bundled or stored locally under `public/images/`.
- In production (`npm run build` / `npm run preview` / Vercel), `public/sw.js` caches static assets and images after initial load so stations continue working if venue Wi-Fi drops.
- Missing images automatically fall back to local SVG placeholders.

---

## Testing Checklist

- [x] `npm run typecheck` and `npm run build` pass cleanly
- [x] Responsive layout verified with zero horizontal overflow at `320px`, `375px`, `390px`, `430px`, `768px`, `844px` (landscape), `1024px`, `1280px`, and `1440px`
- [x] Mobile navigation drawer verified on `375px`
- [x] **AI Detective**: all 22 local images verified, 10-round and full-gallery flows, feedback & educational note verified
- [x] **Brain Test**: memory countdown timer cleanup, skip-to-answer, number patterns, logic, and SVG observation rounds verified
- [x] **Code Cracker**: all 24 Python snippets executed & verified against `python3`; UI flow & result screen verified
- [x] **AI Creator**: all 6 categories, 18 artworks, Surprise Me, Prev/Next, and Finish Tour verified
- [x] **Optical Illusions**: all 12 illusions, optional hints, interactive alignment toggles, explanations, and reduced-motion support verified
- [x] **Volunteer Control Panel**: anonymous usage counters, confirmation dialog, and session reset verified
- [x] **Offline mode**: verified active service worker and offline page reload in headless Chrome
- [x] Zero console errors, zero uncaught page exceptions, and zero failed local requests

---

## Incomplete / Optional Future Enhancements

- **Live Image Generation API in AI Creator**: Intentionally uses local pre-generated artworks for offline event reliability; `LiveApiImageProvider` in `src/services/imageGenerationService.ts` provides the adapter interface if a live server endpoint is added later.
