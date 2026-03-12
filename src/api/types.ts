export interface ChampionInfo {
  attack: number;
  defense: number;
  magic: number;
  difficulty: number;
}

export interface Champion {
  id: string;
  key: string;
  name: string;
  title: string;
  blurb: string;
  tags: string[];
  info: ChampionInfo;
}

export interface LeagueEntry {
  summonerName: string;
  puuid?: string;
  leaguePoints: number;
  wins: number;
  losses: number;
}

export interface SummonerRankEntry {
  queueType: string;
  tier: string;
  rank: string;
  leaguePoints: number;
  wins: number;
  losses: number;
}
