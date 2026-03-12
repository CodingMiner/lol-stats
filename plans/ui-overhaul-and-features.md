# Implementation Plan: UI Overhaul & New Features

## Context
The current UI was ported from a 2020 codebase with hardcoded colors, no loading/empty states, duplicated screen code, and no search/filter. This plan implements all 4 phases from `UI_AND_FEATURES_PLAN.md` to modernize the app with a cohesive design system, shared components, and new features.

## Execution Strategy

### Batch 1: Foundation (sequential)
1. Create theme - `src/theme/index.ts`
2. Update store - Add `isLoading` field + `setIsLoading` setter
3. Update hook - Wire `setIsLoading(true/false)`

### Batch 2: New Components (parallel)
- `src/components/LoadingOverlay.tsx`
- `src/components/EmptyState.tsx`
- `src/components/BackButton.tsx`
- `src/components/ChampionRow.tsx`
- `src/components/RankListScreen.tsx`

### Batch 3: Screen Modifications
- `MainMenuScreen.tsx` - Icon buttons, group labels, gold accent bars, loading-disabled state
- `ChampionDescriptionScreen.tsx` - ScreenBackground wrap, BackButton, stat bars, tag pills, ScrollView
- `ChampionsScreen.tsx` - Use ChampionRow, BackButton, LoadingOverlay, EmptyState, theme tokens
- `RotationScreen.tsx` - Use ChampionRow, BackButton, LoadingOverlay, EmptyState, theme tokens
- `RankLoLScreen.tsx` & `RankTFTScreen.tsx` - Thin wrappers using RankListScreen

### Batch 4: Phase 2 - Search & Filter
- `src/components/RoleFilterBar.tsx`
- Update `ChampionsScreen.tsx` with search TextInput + RoleFilterBar + filtering logic

### Batch 5: Phase 3 - Summoner Lookup
- Update `src/api/types.ts` - Add `SummonerRankEntry` interface
- Update `src/config/env.ts` - Add `getRoutingRegion()` function
- Update `src/api/riot.ts` - Add 3 new API functions
- New `src/screens/SummonerLookupScreen.tsx`
- Update `RootNavigator.tsx` + `MainMenuScreen.tsx`

### Batch 6: Phase 4 - Region Selector + Favorites
- Install `@react-native-async-storage/async-storage` + pod install
- New `src/hooks/useFavorites.ts`
- New `src/config/regionConfig.ts`
- Update `src/store/useStore.ts` - Add `region` + `setRegion`
- Update `src/api/riot.ts` - Use runtime region from store
- Update `src/components/ChampionRow.tsx` - Optional favorite toggle star
- Update `ChampionDescriptionScreen.tsx` - Star icon in header
- Update `ChampionsScreen.tsx` - Favorites filter option
- New `src/screens/SettingsScreen.tsx`
- Update `RootNavigator.tsx` + `MainMenuScreen.tsx`
