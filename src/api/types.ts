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
  leaguePoints: number;
  wins: number;
  losses: number;
}
