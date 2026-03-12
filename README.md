# ⚔️ LoLStats

A React Native mobile app for League of Legends players. Browse all champions, check the current free rotation, and track the top-ranked players in both LoL and TFT — all in one place.

## ✨ Features

- 🏆 **Champions** — Full champion list with portraits, lore, and stats (attack, defense, magic, difficulty)
- 🔄 **Free Rotation** — This week's free-to-play champions
- 🥇 **Top Rank LoL** — Challenger leaderboard (Ranked Solo/Duo)
- 🌟 **Top Rank TFT** — Grandmaster leaderboard for Teamfight Tactics

## 🛠️ Tech Stack

- **React Native** 0.84 + **TypeScript** (strict mode)
- **Zustand** — lightweight state management
- **React Navigation v7** — screen navigation
- **styled-components v6** — component styling
- **Riot Games API** + **Data Dragon** — live game data (version fetched dynamically)

## 🚀 Getting Started

### Prerequisites

- Node.js >= 22
- Xcode (for iOS) or Android Studio (for Android)
- A [Riot Games API key](https://developer.riotgames.com/)

### 1. Clone & install

```bash
git clone <repo-url>
cd lol-stats
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env`:

```
RIOT_API_KEY=YOUR_RIOT_API_KEY_HERE
RIOT_REGION=eun1
```

> 💡 Change `RIOT_REGION` to your region — `na1`, `euw1`, `kr`, `br1`, etc.

### 3. iOS setup

```bash
bundle config set --local path 'vendor/bundle'
bundle install
cd ios && bundle exec pod install && cd ..
npm run ios
```

> ⚠️ If you see `xcode-select: tool 'xcodebuild' requires Xcode`, run:
> ```bash
> sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer
> ```

### 4. Android setup

```bash
npm run android
```

## 🧪 Development

| Command | Description |
|---------|-------------|
| `npm start` | Start Metro bundler |
| `npm test` | Run Jest tests |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | TypeScript type check |

## 📁 Project Structure

```
src/
├── api/          # Riot API functions + TypeScript types
├── config/       # Environment config, DDragon version fetching
├── store/        # Zustand store (global state)
├── hooks/        # useRiotData — loads all API data on app start
├── navigation/   # react-navigation v7 stack + typed route params
├── screens/      # 6 screens (all TSX)
└── components/   # Shared AppHeader + ScreenBackground
```
