# Lazy Name Resolution for Rank Screens

## Context
When the user changes region, `fetchRegionData` fetches 5 API endpoints in parallel (fast), then sequentially resolves summoner names for LoL top 50 and TFT top 50 via `resolveEntryNames`. Name resolution does 50 individual PUUID->RiotID lookups per list, in batches of 10 with 500ms inter-batch delays -- totaling ~4s of sleep plus ~100 API calls, all blocking the main menu.

**Fix:** Move name resolution out of the initial fetch and into the rank screens themselves. Region changes become near-instant. Names are resolved on-demand when the user navigates to a ranking screen.

## Changes

### 1. New hook: `src/hooks/useResolveEntryNames.ts`
- If `entries.length > 0` and any entry has empty `summonerName`, call `resolveEntryNames(entries)` and update the store via `setEntries`
- Returns `isResolving` boolean for loading UI
- Handles cancellation on unmount / new entries arriving

### 2. Simplify `src/hooks/useRiotData.ts`
Remove `resolveEntryNames` calls. Store raw entries directly (store setter already sorts + slices to top 50).

### 3. Update `src/screens/RankLoLScreen.tsx`
Import and call `useResolveEntryNames(entries, setChallengerEntries)`. Pass `isResolvingNames` to `RankListScreen`.

### 4. Update `src/screens/RankTFTScreen.tsx`
Same pattern with `tftRankEntries` / `setTftRankEntries`.

### 5. Update `src/components/RankListScreen.tsx`
Add optional `isResolvingNames?: boolean` prop. Show `<LoadingOverlay />` when `isResolvingNames` is true.

## Status: COMPLETED
