# UI Overhaul & New Features Plan

## Context

The current UI was ported from a 2020 codebase. It works, but looks dated: inconsistent colors across screens, no loading states, plain numeric stats, no search, no back buttons, and two pairs of near-identical screens with duplicated code. This plan covers a cohesive visual refresh and a set of new features, organized into independently shippable phases.

---

## Current UI Problems

| # | Problem | Where |
|---|---------|-------|
| 1 | No loading state — blank screen while APIs fetch | All screens |
| 2 | No back button — relies on swipe gesture only | All sub-screens |
| 3 | Inconsistent header colors (red, purple, teal) — no semantic meaning | All screens |
| 4 | Main menu: 4 plain flat buttons, no visual interest | `MainMenuScreen` |
| 5 | Champion stats shown as plain numbers (0–10) — no visual representation | `ChampionDescriptionScreen` |
| 6 | `RankLoLScreen` and `RankTFTScreen` are 99% duplicated code | Both rank screens |
| 7 | `ChampionRow` layout duplicated in `ChampionsScreen` and `RotationScreen` | Both screens |
| 8 | No search or filter on 150+ champion list | `ChampionsScreen` |
| 9 | No empty/error state when API fails | All screens |
| 10 | Stat icon images have no explicit size — can render broken | `ChampionDescriptionScreen` |
| 11 | No position numbers on leaderboards | Both rank screens |
| 12 | No win rate displayed — only raw wins/losses | Both rank screens |
| 13 | `ChampionDescriptionScreen` doesn't use `ScreenBackground` (inconsistency) | `ChampionDescriptionScreen` |

---

## Phase 1 — UI Fixes (no new dependencies)

### 1.1 Design System: `src/theme/index.ts`

Create this file first. Every hardcoded color/font/spacing literal in the app gets replaced with a token reference.

**Color Palette — Dark Navy + LoL Gold**

```typescript
export const colors = {
  navy: {
    deepest: '#0A0E1A',   // screen overlay tint
    dark:    '#0D1117',   // list row backgrounds
    mid:     '#1C2A4A',   // section headers, cards
    light:   '#2A3F6F',   // borders, dividers
  },
  gold: {
    primary: '#C89B3C',   // primary accent (LoL Antique Gold)
    light:   '#F0D060',   // highlight text, LP numbers
    dim:     '#8A6A20',   // muted gold for labels
  },
  teal: {
    bright:  '#0BC4E3',   // secondary accent
    mid:     '#0E8FA8',   // rank header backgrounds
  },
  green:  { vivid: '#1FA84A' },   // wins (replaces #00ff44 — less neon)
  red:    { vivid: '#C8392B' },   // losses (replaces #ff0000)
  white:  '#FFFFFF',
  whiteDim: 'rgba(255,255,255,0.7)',
  overlay: {
    card:   'rgba(13,17,23,0.75)',    // frosted-glass card bg
    header: 'rgba(10,14,26,0.88)',    // header bar bg
  },
  stat: {
    attack:     '#F1C354',   // gold (unchanged)
    defense:    '#F7715A',   // red-orange (unchanged)
    magic:      '#8445FF',   // purple (unchanged)
    difficulty: '#DED3C6',   // light tan (unchanged)
  },
};

export const fonts = {
  regular:     'Segoe-UI',
  bold:        'Segoe-UI-Bold',
  boldItalic:  'Segoe-UI-Bold-Italic',
};

export const fontSize = {
  xs: 11, sm: 13, base: 15, md: 18,
  lg: 22, xl: 26, '2xl': 30, '3xl': 39,
};

export const spacing = {
  1: 4, 2: 8, 3: 12, 4: 16, 5: 20,
  6: 24, 8: 32, 10: 40, 12: 48, 14: 56,
};

export const radius = {
  sm: 8, md: 13, lg: 24, pill: 34,
};
```

---

### 1.2 Loading State

**`src/store/useStore.ts`** — add `isLoading: true` field and `setIsLoading` setter.

**`src/hooks/useRiotData.ts`** — call `setIsLoading(true)` before `Promise.allSettled`, `setIsLoading(false)` after.

**New `src/components/LoadingOverlay.tsx`** — centered `ActivityIndicator` (large, color `colors.gold.primary`) over a full-screen semi-transparent view. Renders inside `ScreenBackground` so the background image shows through.

All screens: show `<LoadingOverlay />` when `useStore(s => s.isLoading) && data.length === 0`.

---

### 1.3 Empty / Error State

**New `src/components/EmptyState.tsx`**

Props: `{ icon: string; title: string; message: string }`

Renders: MaterialIcons icon + title (gold, `fontSize.lg`) + subtitle (`colors.whiteDim`, `fontSize.base`), vertically centered. Used on every screen when API data is missing after loading completes.

---

### 1.4 Back Button

**New `src/components/BackButton.tsx`**

- `useNavigation().goBack()` on press
- MaterialIcons `arrow-back`, size 28, `colors.white`
- Absolutely positioned: `top: spacing[12]; left: spacing[4]`
- Add to all screens except `MainMenuScreen`

---

### 1.5 Shared `ChampionRow` Component

**New `src/components/ChampionRow.tsx`**

Extracted from the identical code in `ChampionsScreen` and `RotationScreen`.

```typescript
interface ChampionRowProps {
  champion: Champion;
  ddragonVersion: string;
  onPress?: () => void;  // undefined = not tappable
}
```

- Champion avatar: 56×56px, `border-radius: radius.pill`, `border-color: colors.gold.primary 2px`
- Name: `fonts.boldItalic`, `fontSize.lg`, white
- Row background: `colors.overlay.card`, `border-radius: radius.lg`
- Row margin: `6px 13%`

`ChampionsScreen` passes `onPress` → navigates to `ChampionDescription`.
`RotationScreen` passes no `onPress` (view-only).

---

### 1.6 Shared `RankListScreen` Component

**New `src/components/RankListScreen.tsx`**

Replaces the near-identical `RankLoLScreen` and `RankTFTScreen` implementations.

```typescript
interface RankListScreenProps {
  title: string;
  entries: LeagueEntry[];
  rankIconSource: ImageSourcePropType;
}
```

**UI improvements built into this component:**

- **Position numbers:** `#{index + 1}` before each summoner name. Positions 1–3 use `colors.gold.light` + slightly larger font.
- **Win rate:** `Math.round(wins / (wins + losses) * 100)` shown as `{winRate}% WR`, colored green (`colors.green.vivid`) if ≥50%, red (`colors.red.vivid`) if <50%.
- **Rounded rows:** `border-radius: radius.md; margin: spacing[1] spacing[4]` on each row.
- **Back button:** `<BackButton />` at top.
- **Loading / empty states:** `<LoadingOverlay />` and `<EmptyState />` wired up.
- **Header color:** `colors.teal.mid` (tokenized; LoL and TFT can be differentiated later).

**`RankLoLScreen.tsx` becomes:**
```typescript
export default function RankLoLScreen() {
  const entries = useStore(s => s.challengerEntries);
  return <RankListScreen title="Rank LoL" entries={entries} rankIconSource={challenger} />;
}
```

Same pattern for `RankTFTScreen`.

---

### 1.7 `ChampionDescriptionScreen` Overhaul

Most visual impact. Changes:

1. **Wrap in `ScreenBackground`** — use as outer layer, champion splash `ImageBackground` as inner layer. Fixes the structural inconsistency with other screens.
2. **Add `<BackButton />`** — absolutely positioned.
3. **Fix stat icon sizes** — explicit `width: 24; height: 24` on each `<Image>` (damage, defense, magic, difficulty).
4. **Stat progress bars** — replace plain numbers with visual bars:
   - `StatBlock`: label + `value / 10` text on one row, `BarTrack` below
   - `BarTrack`: 6px height, `colors.navy.light` background, full width
   - `BarFill`: `width: ${(value/10)*100}%`, `background-color: colors.stat.attack` (etc.)
   - Stats become a 4-item vertical stack (not 2×2 grid) so bars have full width
5. **Tag pills** — replace space-joined string with a horizontal row of pill `View` components: `border: 1px solid colors.gold.dim; border-radius: radius.pill; padding: spacing[1] spacing[3]`
6. **Add `ScrollView`** — long blurbs currently clip. Wrap content.

---

### 1.8 `MainMenuScreen` Redesign

1. **Loading:** Disable all buttons (`disabled={isLoading}`, `opacity: 0.4`) while fetching. No overlay needed — buttons just dim.

2. **Button redesign** — add to each button:
   - Left `4px` vertical accent bar in `colors.gold.primary`
   - Left-side MaterialIcons icon (28px, white):
     - Champions: `shield`
     - Rotation: `autorenew`
     - Rank LoL: `emoji-events`
     - Rank TFT: `grid-view`
   - `border-width: 1; border-color: colors.gold.dim`
   - Background: `colors.overlay.card` (consistent, replaces the two different rgba values)

3. **Group labels** — small caps text above each button group: `CHAMPIONS` / `RANKED`. Thin `colors.navy.light` separator between groups.

4. **Subtitle** — below `AppHeader`, add `"Select a mode"` in `fontSize.sm`, `colors.gold.dim`.

---

### Phase 1 Execution Order (≈1–2 days)

| Step | Task | File(s) |
|------|------|---------|
| 1 | Create theme | `src/theme/index.ts` |
| 2 | Add `isLoading` to store | `src/store/useStore.ts` |
| 3 | Wire `isLoading` in hook | `src/hooks/useRiotData.ts` |
| 4 | `LoadingOverlay` component | `src/components/LoadingOverlay.tsx` |
| 5 | `EmptyState` component | `src/components/EmptyState.tsx` |
| 6 | `BackButton` component | `src/components/BackButton.tsx` |
| 7 | `ChampionRow` shared component | `src/components/ChampionRow.tsx` |
| 8 | `RankListScreen` shared component | `src/components/RankListScreen.tsx` |
| 9 | Replace all hardcoded colors with theme tokens | All 6 screen files |
| 10 | Fix `ChampionDescriptionScreen` | `src/screens/ChampionDescriptionScreen.tsx` |
| 11 | Redesign `MainMenuScreen` | `src/screens/MainMenuScreen.tsx` |
| 12 | Add `BackButton` + loading/empty to remaining screens | `ChampionsScreen`, `RotationScreen` |

---

## Phase 2 — Champion Search & Role Filter

**No new dependencies. ~60 lines total.**

### New `src/components/RoleFilterBar.tsx`

Horizontal `ScrollView` of pill buttons for each LoL role: `Fighter`, `Mage`, `Assassin`, `Tank`, `Support`, `Marksman`. Active pill: `colors.gold.primary` background + white text. Inactive: `colors.navy.mid` background + `colors.whiteDim` text.

Props: `{ selectedRole: string | null; onSelect: (role: string | null) => void }`

### Changes to `ChampionsScreen`

```typescript
const [query, setQuery] = useState('');
const [selectedRole, setSelectedRole] = useState<string | null>(null);

const filtered = champList
  .filter(c => !selectedRole || c.tags.includes(selectedRole))
  .filter(c => c.name.toLowerCase().includes(query.toLowerCase()));
```

- `SearchBar` styled TextInput below the header (dark background, gold border, white text)
- `<RoleFilterBar>` below the search bar

**Store / API changes:** None. `champion.tags` already contains exact LoL role names.

---

## Phase 3 — Summoner Lookup Screen

**No new dependencies. ~150 lines.**

### New API Functions in `src/api/riot.ts`

```typescript
// Get PUUID from Riot ID (Name#TAG)
fetchAccountByRiotId(gameName: string, tagLine: string): Promise<{ puuid: string }>
// → GET https://europe.api.riotgames.com/riot/account/v1/accounts/by-riot-id/{gameName}/{tagLine}

// Get summoner data from PUUID
fetchSummonerByPuuid(puuid: string): Promise<{ id: string; summonerLevel: number }>
// → GET https://{region}.api.riotgames.com/lol/summoner/v4/summoners/by-puuid/{puuid}

// Get rank entries from summoner ID
fetchSummonerRank(summonerId: string): Promise<SummonerRankEntry[]>
// → GET https://{region}.api.riotgames.com/lol/league/v4/entries/by-summoner/{summonerId}
```

**Note:** Account lookup uses the routing region (`europe`, `americas`, `asia`) not the platform region. Add `getRoutingRegion(platformRegion: string): string` to `src/config/env.ts`.

### New Type in `src/api/types.ts`

```typescript
export interface SummonerRankEntry {
  queueType: string;    // 'RANKED_SOLO_5x5' | 'RANKED_FLEX_SR'
  tier: string;         // 'GOLD' | 'PLATINUM' | 'DIAMOND' etc.
  rank: string;         // 'I' | 'II' | 'III' | 'IV'
  leaguePoints: number;
  wins: number;
  losses: number;
}
```

### New `src/screens/SummonerLookupScreen.tsx`

- `TextInput` for `GameName#TAG` format
- Search button → calls the 3 API functions in sequence
- Displays: tier badge (e.g. `GOLD II`), LP, wins, losses, win rate
- Local `useState` for result — no store changes needed
- Error state if summoner not found

### Navigation Changes

- Add `SummonerLookup: undefined` to `RootStackParamList` in `RootNavigator.tsx`
- Add 5th button to `MainMenuScreen`: "Summoner Lookup", icon: `person-search`

---

## Phase 4 — Region Selector + Champion Favorites

**Requires: `npm install @react-native-async-storage/async-storage` + `pod install` rebuild.**

Install once, build both features together.

### 4A: Champion Favorites

**New `src/hooks/useFavorites.ts`**

```typescript
// Returns:
{
  favorites: Set<string>;           // set of champion IDs
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}
// Reads/writes to AsyncStorage key 'lolstats:favorites'
```

**`src/components/ChampionRow.tsx`** — add optional `showFavoriteToggle?: boolean` prop. When true, renders `star` / `star-border` MaterialIcons icon on the right. Calls `toggleFavorite(champion.id)` on press.

**`ChampionDescriptionScreen`** — add star icon in the header area.

**`ChampionsScreen`** — add `Favorites` as a special option in `RoleFilterBar`. When selected, filter `champList` to `favorites.has(c.id)`.

### 4B: In-App Region Selector

**New `src/config/regionConfig.ts`** — array of `{ code, displayName, routingRegion }` for all Riot regions:

```typescript
[
  { code: 'eun1', displayName: 'EUNE — Europe Nordic & East', routingRegion: 'europe' },
  { code: 'euw1', displayName: 'EUW — Europe West', routingRegion: 'europe' },
  { code: 'na1',  displayName: 'NA — North America', routingRegion: 'americas' },
  { code: 'kr',   displayName: 'KR — Korea', routingRegion: 'asia' },
  { code: 'br1',  displayName: 'BR — Brazil', routingRegion: 'americas' },
  // ... others
]
```

**`src/store/useStore.ts`** — add `region: string` (default from `RIOT_REGION` env var) and `setRegion`.

**`src/api/riot.ts`** — change all fetch functions from reading the module-level `RIOT_REGION` import to calling `useStore.getState().region` at call time.

**New `src/screens/SettingsScreen.tsx`** — list of regions with checkmarks. Tapping a region calls `setRegion()` + saves to `AsyncStorage` + re-triggers data load.

---

## Deferred

| Feature | Reason |
|---------|--------|
| Win rate sparkline / trend chart | Requires polling history over days + SVG charting library. High cost, low immediate value |
| ThemeProvider wiring | Optional infrastructure. Current direct-import pattern works fine and avoids prop-drilling complexity |

---

## Final File Manifest

```
src/
├── theme/
│   └── index.ts                    NEW — all design tokens
├── components/
│   ├── AppHeader.tsx               minor tweak (spacing token)
│   ├── ScreenBackground.tsx        unchanged
│   ├── BackButton.tsx              NEW
│   ├── LoadingOverlay.tsx          NEW
│   ├── EmptyState.tsx              NEW
│   ├── ChampionRow.tsx             NEW (extracted + improved)
│   ├── RankListScreen.tsx          NEW (extracted + improved)
│   └── RoleFilterBar.tsx           NEW (Phase 2)
├── screens/
│   ├── MainMenuScreen.tsx          MODIFIED — icons, groups, loading
│   ├── ChampionsScreen.tsx         MODIFIED — search, filter, loading/empty
│   ├── ChampionDescriptionScreen.tsx MODIFIED — stat bars, ScreenBackground, scroll
│   ├── RotationScreen.tsx          MODIFIED — shared ChampionRow, loading/empty
│   ├── RankLoLScreen.tsx           MODIFIED — thin wrapper only
│   ├── RankTFTScreen.tsx           MODIFIED — thin wrapper only
│   ├── SummonerLookupScreen.tsx    NEW (Phase 3)
│   └── SettingsScreen.tsx          NEW (Phase 4)
├── api/
│   ├── types.ts                    MODIFIED — add SummonerRankEntry (Phase 3)
│   └── riot.ts                     MODIFIED — summoner fns + runtime region
├── config/
│   ├── env.ts                      MODIFIED — add getRoutingRegion()
│   └── regionConfig.ts             NEW (Phase 4)
├── store/
│   └── useStore.ts                 MODIFIED — add isLoading, region
├── hooks/
│   ├── useRiotData.ts              MODIFIED — set isLoading
│   └── useFavorites.ts             NEW (Phase 4)
└── navigation/
    └── RootNavigator.tsx           MODIFIED — add new screens
```
