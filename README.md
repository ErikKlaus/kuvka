<div align="center">

<img src="docs/hero.svg" alt="Kuvka" width="100%"/>

<br/>

![Status](https://img.shields.io/badge/status-experiment-FF9EC0?style=for-the-badge&labelColor=4A1D35)
![Platform](https://img.shields.io/badge/platform-Android%20first-A8E6CF?style=for-the-badge&labelColor=4A1D35)
![Expo](https://img.shields.io/badge/Expo-React%20Native-B9C2FF?style=for-the-badge&labelColor=4A1D35)
![Supabase](https://img.shields.io/badge/backend-Supabase-FFE08A?style=for-the-badge&labelColor=4A1D35)
![Cost](https://img.shields.io/badge/running%20cost-Rp0-E9DDFB?style=for-the-badge&labelColor=4A1D35)

**A short multiplayer quiz game for couples and friends.**
Create a private room, share a code, play for 3 to 5 minutes, then talk about the answers.

</div>

---

## Why Kuvka

Most quiz games test what you know. Kuvka also tests how well you know each other.

| The problem | What Kuvka does |
|---|---|
| Generic quizzes give couples nothing to talk about | Three partner modes score how well you guess each other's answers |
| Online games match you with strangers | Rooms are private. You join by code. No chat, no random opponents |
| Multiplayer games lag on cheap phones | A performance budget and a Lite Mode keep it smooth on 2 GB Android phones |
| Long-distance couples need short shared activities | One match takes 3 to 5 minutes and you can replay in the same room |
| Not enough players for a mode | The host can add up to 3 bots on modes that allow them |

## Meet the cats

**Kuvi** is the pink cat. **Kavi** is the periwinkle partner who shows up in partner modes. Both are drawn in code with `react-native-svg`, so the mascots need no image files.

Kuvi never mocks a wrong answer. A miss gets a gentle "oops" face and an encouraging line.

## Eight ways to play

<img src="docs/modes.svg" alt="The eight Kuvka game modes as animated shape buddies" width="100%"/>

| Mode | Players | Bots | What happens |
|---|---|---|---|
| **Speed Battle** | 2 to 4 | Yes | Answer first, score more. `100 + floor(100 × time left / time limit)` per correct answer |
| **Survival** | 2 to 4 | Yes | Wrong or empty answers cost a life. Last one standing wins |
| **Tag Team** | 4 | Yes | Two teams. One player per team answers each round, and turns alternate |
| **Know Your Partner** | 2 or 4 | No | One of you answers about yourself. The other guesses. A match scores 100 each |
| **Heart to Heart** | 2 or 4 | No | You both answer, then both guess. Guess each other right for a **Perfect Sync!** bonus |
| **This or That** | 2 or 4 | No | Two choices per question. Same pick scores 100 each and builds your compatibility percentage |
| **Doodle Date** | 2 or 4 | No | Draw the same prompt, then reveal both drawings side by side. No score, only reactions |
| **Arcade Rush** | 2 to 4 | Yes | **Heart Catch**: slide a basket to catch falling hearts. Everyone gets the same drop sequence |

### Two question styles

- **Quick**: short questions with short options. You read and answer in seconds.
- **Study Case**: a short everyday story, a longer question, and options that are actions or reasons. You get 6 seconds to read before the options unlock. Partner modes use Study Case questions about communication, shared money, career, family and future plans, and the lobby warns "Soalnya agak serius" before you start.

## How a match goes

<img src="docs/flow.svg" alt="Create a room, invite, pick a mode, play, replay" width="100%"/>

1. **Create a room.** Sign in with Google, tap **Buat Room**, and get a 6-character code.
2. **Invite.** Tap **Ajak Teman** to share the code or the `kuvka://r/{code}` link.
3. **Pick a mode.** The host opens **Room Settings** and sets mode, category, rounds, answer time, difficulty, lives, bots and Lock Room.
4. **Play.** Everyone taps **Ready**, the host taps **Mulai Game**, and the countdown starts. Every phone gets the same question at the same moment.
5. **Replay.** Tap **Main Lagi** to return to the same lobby with scores reset.

## Built for trust

- **Private by design.** No public rooms, no matchmaking, no text or voice chat.
- **Fair by design.** The server owns the clock, the scoring and the answer key. The key never reaches a phone before a round closes, and changing your phone's clock changes nothing.
- **Your data stays small.** The app stores your first name, scores, history, answers and drawings. It never reads your Google photo, contacts or location.
- **You can leave.** Delete a drawing, all drawings, or your whole account from inside the app.
- **Adults only.** No sexual content. Topics such as cheating, violence, past relationships and personal health are off the table for partner questions.

## Logo

The Kuvka wordmark is plum (`#4A1D35`) on light surfaces and cream on dark ones. Every variant is cut from the original wordmark in `assets/brand/source/kuvka-original.png`, so the letterforms never change. Only the color does.

<img src="docs/logo-system.png" alt="Kuvka logo in primary, negative and alternate colors" width="100%"/>

| Variant | Ink | Put it on | Use for |
|---|---|---|---|
| **Primary** | `plum-900` | `pink-50`, `cream`, white | Default. App screens, docs, light surfaces |
| **Negative** | `cream` | `plum-900`, `plum-600` | Dark backgrounds. The only reversed version |
| **Pink on plum** | `pink-300` | `plum-900` | Dark hero blocks and social headers |
| **Plum on pink** | `plum-900` | `pink-200` | Hero screens, splash, store art |
| **Plum on butter** | `plum-900` | `butter-300` | Team A moments, campaign accents |
| **Plum on periwinkle** | `plum-900` | `periwinkle-300` | Invite cards, partner moments |
| **Plum on mint** | `plum-900` | `mint-300` | Success and Ready states |

Files live in `assets/brand/`: `kuvka-wordmark-{variant}.png` (1.7k px wide, transparent) and `kuvka-monogram-{variant}.png` (the K alone, for icons and avatars).

**Rules**

- Keep clear space equal to the height of the **K** on every side.
- Minimum width: 80 px on screen.
- Ink is plum or cream. Pink ink appears only in **Pink on plum**, where contrast is high. `CLAUDE.md` 10.2 bans pink text on light backgrounds.
- Never stretch, outline, add shadows, or place the logo on a busy photo.
- The app icon (`assets/images/icon.png`) is the plum **K** monogram on `pink-200`.

## Design system

The look is soft, round and warm. Soft pink leads, plum text keeps it readable.

| Token | Hex | Use |
|---|---|---|
| `pink-50` | ![](https://placehold.co/16x16/FFF7FA/FFF7FA.png) `#FFF7FA` | Screen background |
| `pink-200` | ![](https://placehold.co/16x16/FFD6E5/FFD6E5.png) `#FFD6E5` | Hero background, highlight cards |
| `pink-400` | ![](https://placehold.co/16x16/FF9EC0/FF9EC0.png) `#FF9EC0` | Primary button, timer bar |
| `pink-500` | ![](https://placehold.co/16x16/FF7FAE/FF7FAE.png) `#FF7FAE` | Selected border, button shadow, hearts |
| `plum-900` | ![](https://placehold.co/16x16/4A1D35/4A1D35.png) `#4A1D35` | All primary text and icons |
| `periwinkle-300` | ![](https://placehold.co/16x16/B9C2FF/B9C2FF.png) `#B9C2FF` | Score, BOT chip, Kavi |
| `butter-300` | ![](https://placehold.co/16x16/FFE08A/FFE08A.png) `#FFE08A` | Team A, stars, golden hearts |
| `mint-300` | ![](https://placehold.co/16x16/A8E6CF/A8E6CF.png) `#A8E6CF` | Correct and Ready states |
| `lavender-200` | ![](https://placehold.co/16x16/E9DDFB/E9DDFB.png) `#E9DDFB` | Team B, info cards |

- **Theme in code:**  holds every token above as , and  maps them to roles (, , , , ...). There is no dark mode, as  10.2 defines a light palette only. Components read colors through , never from hex values.
- **Theme in code:** `src/constants/theme.ts` holds every token above as `Palette`, and `Colors.light` maps them to roles (`text`, `background`, `primary`, `border`, and more). There is no dark mode, because `CLAUDE.md` 10.2 defines a light palette only. Components read colors through `useTheme()` and never write hex values.
- **Fonts:** Lilita One for titles and scores, Plus Jakarta Sans for everything else.
- **Shape:** 24 px card radius, pill buttons, flat colors, no gradients.
- **Touch:** 48 px minimum targets, WCAG 2.1 AA contrast, status never shown by color alone.
- **Motion:** 150 to 250 ms, transform and opacity only, and off when the system asks for reduced motion.
- **Canvas:** 51 screens at 390 × 844 in the "Kuvka Mobile UI/UX v2" design file. It covers brand kit, the main flow, all eight modes, profile, 12 negative cases, 9 supporting flows and 8 long-text cases.

## Tech stack

| Layer | Choice |
|---|---|
| App | React Native with Expo, TypeScript strict |
| Navigation | Expo Router |
| State | Zustand for room and session, React Context for theme and settings |
| Backend | Supabase: Postgres, Auth, Realtime, Edge Functions |
| Realtime | WebSocket (WSS) through Supabase Realtime, one private channel per room, one connection per client, no polling. Events are sent from inside the database transaction |
| Lists | Always paged from the backend with a cursor, never loaded all at once. History is 20 rows per page and Gallery is 12 pairs, with a 50-row cap per call |
| Game rules | Pure `@game` module shared by the app and the `game-engine` Edge Function |
| Canvas | `@shopify/react-native-skia` for Doodle Date, Arcade Rush and Gallery |
| Animation | `react-native-reanimated`, UI thread only |
| Vectors | `react-native-svg` for mascots, shape buddies and icons |
| Images | Cloudflare R2 for flags and question art |
| Quality | ESLint, Prettier, Jest, React Native Testing Library, Husky |
| Build | EAS Build free tier or local build |

### How a round stays in sync

```
LOBBY → COUNTDOWN (3s) → QUESTION → REVEAL (3s) → QUESTION … → FINISHED → LOBBY
```

- Phones send intent. The server decides scores, time and every status change.
- Status changes use compare-and-set, so four phones calling `close` at once score the round exactly once.
- Events are not the source of truth. A phone fetches a fresh snapshot when it reconnects, returns to the foreground, or waits 2 seconds past a deadline with no event.
- Row Level Security is on for every table. Clients never write to game tables directly.

### Performance budget

Target device: 2 GB RAM, 4 cores, 720p, Android 8+, weak 4G.

| Item | Limit |
|---|---|
| APK size per architecture | 40 MB |
| Tap to first screen | 3 s |
| Frame rate | 60 fps, or 30 fps in Lite Mode |
| `round.started` payload | 1 KB Quick, 2 KB Study Case |
| Active Heart Catch objects | 24 |

**Lite Mode** turns on by itself on weak devices or when the system asks for reduced motion. It removes confetti, card bounce, mascot movement and screen transitions. Rules, scores and layout stay the same.

## Getting started

Kuvka uses Skia, so it needs a development build. **Expo Go will not run it.**

Prerequisites: Node 20 or newer, npm, and an Android emulator or device.

```bash
git clone https://github.com/ErikKlaus/kuvka.git
cd kuvka
npm install
cp .env.example .env        # then fill in the public values below
npx expo run:android        # builds and installs the development build once
npx expo start --dev-client # starts Metro for the installed development build
```

Environment variables go in a local `.env`. Only public values belong there.

| Variable | Value |
|---|---|
| `EXPO_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key |
| `EXPO_PUBLIC_ASSET_BASE_URL` | Base URL of the R2 bucket |
| `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` | Google client ID for sign-in |

Never commit the `service_role` key or R2 access keys.

### Scripts

| Command | Does |
|---|---|
| `npm start` | Starts the dev server |
| `npm run android` | Starts the dev server and opens Android |
| `npm run lint` | Runs ESLint and the Prettier check |
| `npm run format` | Formats the repository with Prettier |
| `npm run typecheck` | `tsc` without emit |
| `npm test` | Runs the unit tests with Jest |
| `npm run optimize-assets` | Resizes and converts images from `assets_raw` to `assets_out` |

A pre-commit hook runs lint-staged, `npm run typecheck` and `npm test`. A commit with a lint or type error is rejected.

### Aliases

Import aliases live once in `tsconfig.json` and are read by Metro, Jest and ESLint: `@components`, `@screens`, `@navigation`, `@services`, `@stores`, `@hooks`, `@theme`, `@copy`, `@utils`, `@types`, `@constants` and `@game` (which points at `supabase/functions/_shared/game`). Deep relative imports such as `../../../` are banned by ESLint.

### Routing

Routes use expo-router, so `src/app` holds only thin route files that render a component from `@screens`. Screens, components, services, stores and hooks live in their own folders under `src`, as `CLAUDE.md` section 7.1 describes. Folders are created when a task needs them.

## Roadmap

| Release | Scope | Done when |
|---|---|---|
| **R1 Core** | Login, onboarding, privacy consent, home, rooms, lobby, Room Settings, Speed Battle, results, connection errors | Two players finish a Speed Battle from a cold start |
| **R2 Full quiz** | Bots, Survival, Tag Team, Question Style, Study Case bank | Every keyed mode passes its acceptance criteria |
| **R3 Couples** | Know Your Partner, Heart to Heart, This or That | Answer privacy holds in a 4-player room |
| **R4 Creative** | Doodle Date, Gallery, Arcade Rush | Drawings save and arcade scores record |
| **R5 Account** | Profile, edit profile, settings, history, delete account | All profile and account screens work |
| **R6 Polish** | Lite Mode, accessibility, every negative case, production APK | Performance budget met on the reference phone |

Current state: project scaffold and the full 51-screen design are done. R1 comes next.

## Not in scope

Public rooms, random opponents, friend lists, chat, global leaderboards, in-game currency, ads, push notifications, sound and music, a web version, other arcade games, in-app question editing, store releases, and UI languages other than casual Indonesian with English game terms.

## Repository map

```
kuvka/
├── src/                 App code: app (routes), screens, constants, copy
├── assets/              App icons, splash, brand/ logo variants
│   └── brand/           Wordmark and monogram in 8 colorways
├── scripts/             optimizeAssets and its tests
├── docs/                README artwork
├── PRD.md               What we build and why (Indonesian)
├── CLAUDE.md            How we build it: rules, tokens, architecture (Indonesian)
├── TASK.md              Work list, one checkbox per task
└── Kuvka Mobile UI UX v2.html   Design canvas, 50 screens
```

Planned folders from `CLAUDE.md`: `supabase/migrations`, `supabase/functions` and `supabase/seed`. `supabase/functions/_shared/game` already exists.

## Constants

Every number, token, string and rule lives in one typed place. Components import them and never hard-code values.

| Folder | Holds |
|---|---|
| `src/constants/design/` | Spacing, radius, typography, shadows, component sizes and states, mode visuals, mascot spec, layout |
| `src/constants/motion/` | Durations, easings, springs, 56 component presets, screen transitions, Lite Mode and reduced-motion rules |
| `src/constants/motion/choreography/` | Mascot poses, shape buddies, confetti, hearts, hero blobs, countdown, results, Heart Catch, Doodle, per-screen entrances |
| `src/constants/app/` | Routes, env names, storage keys, assets, performance budget, network, accessibility, haptics, releases, open questions |
| `src/constants/screens/` | Catalog of the 50 canvas screens, user flows, 95 requirements, release plan |
| `src/copy/` | All UI text: `COPY` merges `copyFlow.ts` and `copyStates.ts` |
| `supabase/functions/_shared/game/` | Pure `@game` rules: modes, settings, scoring, bots, Heart Catch, doodle limits, error codes, realtime events |

Motion presets are plain data with no Reanimated import, so unit tests run without a device.

## Docs

| File | Answers |
|---|---|
| [`PRD.md`](PRD.md) | Scope, priorities, acceptance criteria, user flows, risks and open questions |
| [`CLAUDE.md`](CLAUDE.md) | Game rules, architecture, code standards, UI tokens, security, performance |
| [`Kuvka Mobile UI UX v2.html`](<Kuvka Mobile UI UX v2.html>) | What every screen looks like. Open it in a browser |

When the three disagree, `CLAUDE.md` wins on technical rules and design tokens, `PRD.md` wins on scope and acceptance, and the canvas wins on layout.

## Contributing

Kuvka is a personal experiment and does not take outside contributions yet. Issues and ideas are welcome.

If you do work on it:

- Write the failing unit test first, then the code.
- Write commits as Conventional Commits, for example `feat(rooms): add atomic join service`.
- Take UI strings from `src/copy/copy.ts`. Never hard-code them in components.
- Use tokens from `src/theme/tokens.ts`. Never write hex values in components.

## Assets and licensing

Kuvka is an unreleased experiment. Some content images are placeholders and will be replaced with original or openly licensed art before any public release. The APK goes only to known testers.

Fonts: [Plus Jakarta Sans](https://github.com/tokotype/PlusJakartaSans) and Lilita One, both under the SIL Open Font License 1.1.

<div align="center">

<br/>

<sub>Made with love for pairs who want to know each other a little better.</sub>

</div>
