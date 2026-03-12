# lol-stats Refactoring Plan

## Context

React Native 0.62 LoL stats app written in 2020 — 6 years behind on every dependency, no TypeScript, API keys hardcoded in source, deprecated APIs throughout (react-navigation v3, Redux boilerplate, axios with CVEs). Goal: full modernization to RN 0.84 + TypeScript while keeping the same 6-screen feature set.

**Approach: Fresh init + code port.** The gap from RN 0.62 → 0.84 spans 22 breaking versions. With ~1,000 lines of app code, porting into a fresh TypeScript project is faster than navigating 22 upgrade steps.

**Status: ✅ Complete and running on iOS simulator.**

---

## Key Architecture Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| **Upgrade strategy** | Fresh `npx @react-native-community/cli init` + port | 22 RN versions to skip; app is tiny |
| **State management** | **Zustand** (replaced Redux) | 4 simple setter slices, zero middleware — Redux was overkill. 12 files → 1 |
| **Data fetching** | Custom hook + native `fetch` | Only 4 API calls, no refetching/pagination — TanStack Query adds complexity for zero benefit |
| **Styling** | **styled-components v6** (upgrade, not replace) | Current usage was clean and idiomatic; NativeWind migration ROI too low for 6 screens |
| **HTTP client** | Native `fetch` (dropped axios) | Removed CVE-affected dependency; fetch is built into RN |
| **Navigation** | react-navigation v7 native stack | Latest stable, full TypeScript inference, simplified config |

---

## Bugs Fixed

| Bug | Old Location | Fix |
|-----|-------------|-----|
| API key hardcoded in source (3 places) | `screens/MainMenu.js:50,68,87` | `.env` via `react-native-config`; read centrally in `src/config/env.ts` |
| DDragon version hardcoded (10.8.1/10.9.1) | `MainMenu.js`, `Champions.js`, `Rotation.js` | Fetched dynamically from `ddragon.leagueoflegends.com/api/versions.json` at runtime |
| TFT endpoint used LoL queue | `MainMenu.js:84` — `/lol/league/v4/grandmasterleagues/.../RANKED_SOLO_5x5` | Fixed to `/tft/league/v1/grandmaster` |
| Redux action type name collision risk | `rank/actionTypes.js` & `rankTFT/actionTypes.js` both exported `GET_RANK` | Eliminated — no Redux |
| `window.devToolsExtension` deprecated | `App.js:14` | Eliminated — no Redux store |
| Two conflicting ESLint configs | `.eslintrc` + `.eslintrc.js` | Single `.eslintrc.js` |
| axios 0.19 security vulnerabilities | `package.json` | Replaced with native `fetch` |
| Sequential API calls (slow startup) | `MainMenu.js:28-98` | `Promise.allSettled` fires all 4 in parallel; each fails independently |
| Non-unique FlatList keys on rank screens | `RankLoLScreen`, `RankTFTScreen` | `keyExtractor={(item, index) => \`${item.summonerName}-${index}\`` |
| `getParam()` deprecated navigation API | `ChampionDescription.js` | `useRoute().params` (react-navigation v7) |

---

## What Was Built

### Phase 0 — Skeleton
- Branch: `refactor/v2`
- Fresh RN 0.84.1 init; `android/`, `ios/` replaced with fresh versions
- Segoe UI fonts restored from git history into new android fonts dir
- `.env` / `.env.example` created; `.env` gitignored
- Bundler configured to install gems locally (`vendor/bundle`) — no `sudo` needed
- `app.json` name set to `lolstats_fresh` to match native iOS target

### Phase 1 — Core Infrastructure
- `src/api/types.ts` — `Champion`, `LeagueEntry` TypeScript interfaces
- `src/api/riot.ts` — 4 typed fetch functions; all return `?? []` fallback on missing fields
- `src/config/env.ts` — reads env vars via `react-native-config`; caches DDragon version in memory
- `src/store/useStore.ts` — Zustand store; rank setters sort by LP and slice top 50
- `src/hooks/useRiotData.ts` — `Promise.allSettled` on mount; each call fails silently and independently
- `src/navigation/RootNavigator.tsx` — typed `RootStackParamList`, all screens `headerShown: false`
- `App.tsx` — just `<RootNavigator />` (Zustand needs no Provider)

### Phase 2 — Screens
All 6 screens ported to TSX:
- `MainMenuScreen` — single `useRiotData()` call; 4 menu buttons consolidated with color prop
- `ChampionsScreen` — `FlatList` with stable `item.id` keys; `Object.values()` over champions
- `ChampionDescriptionScreen` — `useRoute().params` replacing `getParam()`; dynamic splash background
- `RotationScreen` — `useMemo` Map for O(1) champion lookup by key
- `RankLoLScreen` / `RankTFTScreen` — `FlatList` with composite keys

Shared components extracted: `AppHeader.tsx`, `ScreenBackground.tsx`

### Phase 3 — Tooling
- `src/types/declarations.d.ts` — module declarations for `.png`, `.jpg`, `react-native-vector-icons`, `react-native-config`
- `__mocks__/react-native-config.ts` — Jest mock for native config module
- `jest.config.js` — `transformIgnorePatterns` for all ESM packages (navigation, zustand, styled-components, etc.)
- `.prettierrc.js` — `jsxBracketSameLine` → `bracketSameLine` (deprecated rename)
- `tsconfig.json` — `strict: true` added
- Old files deleted: `models/`, `screens/`, `components/navigator.js`, `App.js`, `assets/index.js`

---

## Known Issues / Gotchas

- **TFT data**: `/tft/league/v1/grandmaster` requires a Riot API key with TFT access. Development keys may not include this endpoint — the app handles this gracefully (empty list, error logged to console).
- **iOS project name**: The Xcode project and native target are named `lolstats_fresh` (from the fresh init). `app.json` must match: `"name": "lolstats_fresh"`.
- **Bundler**: System Ruby (2.6) is too old for current bundler. Use `bundle config set --local path 'vendor/bundle'` so gems install without `sudo`. `vendor/bundle` is gitignored.
- **xcode-select**: If iOS build fails with "requires Xcode", run `sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer`.
- **ESM in Jest**: react-navigation and other packages ship ESM; `transformIgnorePatterns` in `jest.config.js` must include them.

---

## Final File Structure

```
lol-stats/
├── .env                          # RIOT_API_KEY, RIOT_REGION (gitignored)
├── .env.example                  # Template to copy
├── App.tsx                       # <RootNavigator /> only
├── index.js                      # AppRegistry entry
├── app.json                      # name: "lolstats_fresh"
├── tsconfig.json                 # strict: true
├── .eslintrc.js
├── .prettierrc.js
├── babel.config.js
├── metro.config.js
├── jest.config.js
├── Gemfile                       # CocoaPods via bundler
├── assets/
│   ├── index.ts
│   ├── background.jpg
│   └── *.png
├── src/
│   ├── api/
│   │   ├── types.ts              # Champion, LeagueEntry
│   │   └── riot.ts               # fetchChampions, fetchFreeRotation, fetchChallengerLeague, fetchGrandmasterTFT
│   ├── config/
│   │   └── env.ts                # RIOT_API_KEY, RIOT_REGION, fetchLatestDdragonVersion()
│   ├── store/
│   │   └── useStore.ts           # Zustand store
│   ├── hooks/
│   │   └── useRiotData.ts        # Promise.allSettled data loader
│   ├── navigation/
│   │   └── RootNavigator.tsx     # RootStackParamList + NavigationContainer
│   ├── screens/
│   │   ├── MainMenuScreen.tsx
│   │   ├── ChampionsScreen.tsx
│   │   ├── ChampionDescriptionScreen.tsx
│   │   ├── RotationScreen.tsx
│   │   ├── RankLoLScreen.tsx
│   │   └── RankTFTScreen.tsx
│   ├── components/
│   │   ├── AppHeader.tsx
│   │   └── ScreenBackground.tsx
│   └── types/
│       └── declarations.d.ts     # .png/.jpg + vector-icons + react-native-config
├── __mocks__/
│   └── react-native-config.ts    # Jest mock
└── __tests__/
    └── App.test.tsx
```
