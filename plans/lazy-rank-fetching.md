# Lazy Rank Data Fetching

## Context
After the previous change (lazy name resolution), `fetchRegionData()` still fetched 4 rank endpoints (Challenger LoL + 3 TFT tiers) alongside rotation on every region change. The main menu doesn't display rank data, so these fetches needlessly blocked the loading overlay. Moving rank data fetching into the rank screens makes region changes near-instant (only 1 rotation call).

## Changes Made

### 1. Slimmed `fetchRegionData()` in `src/hooks/useRiotData.ts`
- Removed all rank fetches (Challenger LoL, 3 TFT tiers) — only rotation remains
- Removed clearing of rank entries on region change (rank screens own their data)
- Removed unused imports

### 2. Created `src/hooks/useLazyRankData.ts`
- Combined hook handling both fetching and name resolution in a single async effect
- Watches `region` from store — refetches on region change
- Cancellation via incrementing ID ref on cleanup
- Returns single `isLoading` boolean covering both fetch and resolve phases

### 3. Updated `src/screens/RankLoLScreen.tsx`
- Uses `useLazyRankData` with `[fetchChallengerLeague]`
- Module-level `LOL_FETCHERS` constant for stable reference

### 4. Updated `src/screens/RankTFTScreen.tsx`
- Uses `useLazyRankData` with `[fetchChallengerTFT, fetchGrandmasterTFT, fetchMasterTFT]`
- Module-level `TFT_FETCHERS` constant for stable reference

### 5. Deleted `src/hooks/useResolveEntryNames.ts`
- Fully replaced by `useLazyRankData`

## Status: COMPLETED
