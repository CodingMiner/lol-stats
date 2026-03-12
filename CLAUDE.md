# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

React Native 0.84 + TypeScript mobile app displaying League of Legends statistics. State via Zustand, navigation via react-navigation v7, styling via styled-components v6. Primary development on branch `refactor/v2`.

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

**Entry:** `index.js` → `App.tsx` (wraps in `SafeAreaProvider`) → `src/navigation/RootNavigator.tsx`

**Navigation:** react-navigation v7 native stack — 8 screens: Main, Champions, ChampionDescription, Rotation, RankLoL, RankTFT, SummonerLookup, Settings. Typed params in `RootStackParamList` (`src/navigation/RootNavigator.tsx`).

**State:** Single Zustand store at `src/store/useStore.ts`. No Provider needed. Fields: `champions`, `freeRotationIds`, `challengerEntries`, `tftRankEntries` (merged Challenger+GM+Master), `ddragonVersion`, `isLoading`, `region`. Rank setters automatically sort by LP and slice to top 50.

**Data loading:** `src/hooks/useRiotData.ts` — called once in `MainMenuScreen`. Extracted `fetchRegionData()` handles all region-specific fetches: rotation, LoL Challenger, and three TFT tiers (Challenger, Grandmaster, Master) via `Promise.allSettled`. LoL Challenger is pre-sorted/sliced to top 50 then name-resolved. TFT results from all successful tiers are merged, sorted by LP, sliced to top 50, then name-resolved. Two `useEffect` hooks: (1) initial load restores persisted region from AsyncStorage, fetches global data (DDragon version + champions), then calls `fetchRegionData`; (2) watches `region` from the store and refetches via `fetchRegionData` on change, clearing existing entries first, skipping the initial load via an `initialLoadDone` ref. Individual Zustand selectors (`useStore(s => s.field)`) avoid unnecessary re-renders.

**API layer:** `src/api/riot.ts` — uses native `fetch` with `X-Riot-Token` header. Shared `assertOk` helper throws on non-OK responses; `fetchWithRetry` wraps fetch with automatic 429 rate-limit retry (up to 3 attempts, respects `Retry-After` header) — used by all summoner lookup functions and name resolution. `getRegion()` reads region from Zustand store at call time. DDragon version fetched dynamically at runtime and cached in `src/config/env.ts`. All return safe defaults (`?? []`) on missing fields. Summoner lookup: `fetchAccountByRiotId` (routing region), `fetchSummonerByPuuid` (platform region), `fetchSummonerRank` (PUUID-based: `/lol/league/v4/entries/by-puuid/`). `resolveEntryNames` resolves summoner names via PUUID in batches of 10 with 500ms inter-batch delay. Apex-tier LoL functions (`fetchGrandmasterLeague`, `fetchMasterLeague`) and TFT functions (`fetchChallengerTFT`, `fetchGrandmasterTFT`, `fetchMasterTFT`) fetch full league listings. `fetchApexRankByPuuid` checks Challenger/GM/Master leagues in order to resolve a summoner's apex rank for the lookup screen.

**Config:** `src/config/env.ts` exports `RIOT_API_KEY`, `RIOT_REGION`, `getRoutingRegion` (maps platform regions to routing regions: americas/asia/europe), and `fetchLatestDdragonVersion` (cached). `src/config/regionConfig.ts` defines `REGIONS` array with all 16 supported regions (code, display name, routing region).

**Persistence:** `@react-native-async-storage/async-storage` stores favorites (`lolstats:favorites`) and region (`lolstats:region`). Favorites managed via `src/hooks/useFavorites.ts` hook. Region persisted in `SettingsScreen` and restored on startup in `useRiotData` before the first API call.

**Screens:** `src/screens/` — all TSX, use `useStore()` directly (no connect HOC), `useNavigation()`/`useRoute()` hooks. `RankLoLScreen` and `RankTFTScreen` are thin wrappers around `src/components/RankListScreen.tsx`.

**Shared components:**
- `ScreenHeader.tsx` — unified header with safe area insets, optional back arrow, logo, optional title/rank icon, separator line. Used by all screens.
- `ScreenBackground.tsx` — `ImageBackground` wrapper with dark overlay (`colors.overlay.screen`).
- `ChampionRow.tsx`, `RoleFilterBar.tsx`, `LoadingOverlay.tsx`, `EmptyState.tsx`

**Theme:** `src/theme/index.ts` — design tokens: `colors` (navy/gold/teal/overlays/borders/stats), `fonts` (Segoe UI family), `fontSize`, `spacing`, `radius`. Custom Segoe UI fonts in `android/app/src/main/assets/fonts/`.

**Styling:** `styled-components/native` v6. Use `styled.View`, `styled.Text` etc. (not `styled(View)`). `StyleSheet.create()` for non-dynamic styles.

**Types:** `src/api/types.ts` — `Champion`, `ChampionInfo`, `LeagueEntry`, `SummonerRankEntry`. Image/module declarations in `src/types/declarations.d.ts`. `react-native-config` mock for Jest in `__mocks__/react-native-config.ts`.

## Champion Key vs ID

`Champion` has two distinct identifier fields:
- `id` — string name used in URLs, e.g. `"Aatrox"` (used for DDragon image paths)
- `key` — numeric string, e.g. `"266"` (matches the integer IDs in `freeRotationIds`)

`RotationScreen` maps `freeRotationIds` (numbers) → champions via `champion.key` using a `useMemo` Map: `new Map(Object.values(champions).map(c => [c.key, c]))`, then looks up with `champByKey.get(String(id))`.

## Jest

`jest.config.js` includes `transformIgnorePatterns` for ESM packages (react-navigation, zustand, styled-components, react-native-config, react-native-screens, react-native-safe-area-context, react-native-vector-icons, @react-native-async-storage).

## Known Gotchas

- **League entries endpoint**: `/lol/league/v4/entries/by-summoner/{summonerId}` returns HTTP 403 with development API keys. Use the PUUID-based endpoint `/lol/league/v4/entries/by-puuid/{puuid}` instead.
- **TFT API key**: TFT league endpoints (`/tft/league/v1/challenger`, `/grandmaster`, `/master`) require TFT access. Development keys often lack this — the app fetches all three tiers and handles per-tier failures gracefully (merges whatever succeeds, shows empty list if all fail).
- **ESM in Jest**: react-navigation and other packages ship ESM; `transformIgnorePatterns` in `jest.config.js` must include them or tests fail with a syntax error.
- **iOS project name**: The Xcode project and native target are named `lolstats_fresh`. `app.json` `"name"` must match.
- **iOS icon fonts**: `ios/lolstats_fresh/Info.plist` must include `UIAppFonts` with `MaterialIcons.ttf` or vector icons render as "?" boxes.

## UI Review

The user performs UI review manually — do not use Playwright to verify UI changes. After completing frontend changes, present them for human review instead of taking screenshots or running automated browser checks.

## Code Style

- Single quotes, no bracket spacing, trailing commas (`all`), `bracketSameLine: true`
- TypeScript strict mode
- ESLint: `@react-native` config via `.eslintrc.js`
- Inline styles not allowed — use `StyleSheet.create()` or styled-components
