# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

React Native 0.84 + TypeScript mobile app displaying League of Legends statistics. State via Zustand, navigation via react-navigation v7, styling via styled-components v6. Lives on branch `refactor/v2`.

## Commands

- `npm run ios` — Build and run on iOS simulator
- `npm run android` — Build and run on Android
- `npm start` — Start Metro bundler only
- `npm test` — Run Jest tests
- `npm test -- --testPathPattern=<name>` — Run a single test file
- `npm run lint` — ESLint
- `npx tsc --noEmit` — TypeScript type check (no emit)

## iOS Setup (first time)

Bundler gems are installed locally (no sudo needed):
```bash
bundle config set --local path 'vendor/bundle'
bundle install
cd ios && bundle exec pod install
```

If `xcode-select` points to Command Line Tools instead of Xcode, fix with:
```bash
sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer
```

The Xcode project is named `lolstats_fresh` (from fresh init). Use `ios/lolstats_fresh.xcworkspace`.

## Environment

Requires Node >= 22.11.0.

Copy `.env.example` to `.env` and fill in your key before running:
```
RIOT_API_KEY=YOUR_KEY
RIOT_REGION=eun1   # or na1, euw1, kr, etc.
```

API key is read via `react-native-config` in `src/config/env.ts`. Never hardcode it.

## Architecture

**Entry:** `index.js` → `App.tsx` → `src/navigation/RootNavigator.tsx`

**Navigation:** react-navigation v7 native stack — 6 screens: Main, Champions, ChampionDescription, Rotation, RankLoL, RankTFT. Typed params in `RootStackParamList` (`src/navigation/RootNavigator.tsx`).

**State:** Single Zustand store at `src/store/useStore.ts`. No Provider needed. Fields: `champions`, `freeRotationIds`, `challengerEntries`, `grandmasterTftEntries`, `ddragonVersion`. Rank setters automatically sort by LP and slice to top 50.

**Data loading:** `src/hooks/useRiotData.ts` — called once in `MainMenuScreen`. Uses `Promise.allSettled` so one failing API call doesn't block the others.

**API layer:** `src/api/riot.ts` — 4 functions using native `fetch` with `X-Riot-Token` header. DDragon version fetched dynamically at runtime and cached in `src/config/env.ts`. All return safe defaults (`?? []`) on missing fields.

**Screens:** `src/screens/` — all TSX, use `useStore()` directly (no connect HOC), `useNavigation()`/`useRoute()` hooks.

**Shared components:** `src/components/AppHeader.tsx` (logo row), `src/components/ScreenBackground.tsx` (ImageBackground wrapper) — used by all screens.

**Styling:** `styled-components/native` v6. Use `styled.View`, `styled.Text` etc. (not `styled(View)`). Custom Segoe UI fonts in `android/app/src/main/assets/fonts/`.

**Types:** `src/api/types.ts` — `Champion` and `LeagueEntry`. Image/module declarations in `src/types/declarations.d.ts`. `react-native-config` mock for Jest in `__mocks__/react-native-config.ts`.

## Champion Key vs ID

`Champion` has two distinct identifier fields:
- `id` — string name used in URLs, e.g. `"Aatrox"` (used for DDragon image paths)
- `key` — numeric string, e.g. `"266"` (matches the integer IDs in `freeRotationIds`)

`RotationScreen` maps `freeRotationIds` (numbers) → champions via `champion.key` using a `useMemo` Map: `new Map(Object.values(champions).map(c => [c.key, c]))`, then looks up with `champByKey.get(String(id))`.

## Jest

`jest.config.js` includes `transformIgnorePatterns` for ESM packages (react-navigation, zustand, styled-components, react-native-config, react-native-screens, react-native-safe-area-context, react-native-vector-icons).

## Known Gotchas

- **TFT API key**: `/tft/league/v1/grandmaster` requires TFT access. Development keys often lack this — the app handles it gracefully (empty list, error in console).
- **ESM in Jest**: react-navigation and other packages ship ESM; `transformIgnorePatterns` in `jest.config.js` must include them or tests fail with a syntax error.
- **iOS project name**: The Xcode project and native target are named `lolstats_fresh`. `app.json` `"name"` must match.

## Code Style

- Single quotes, no bracket spacing, trailing commas (`all`), `bracketSameLine: true`
- TypeScript strict mode
- ESLint: `@react-native` config via `.eslintrc.js`
- Inline styles not allowed — use `StyleSheet.create()` or styled-components

## Planned Work

`UI_AND_FEATURES_PLAN.md` documents 4 planned phases: UI overhaul with design system + loading/empty states (Phase 1), champion search & role filter (Phase 2), summoner lookup screen (Phase 3), region selector + champion favorites with AsyncStorage (Phase 4).
