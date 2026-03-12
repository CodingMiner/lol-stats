import {RIOT_API_KEY, RIOT_REGION} from '../config/env';
import type {Champion, LeagueEntry} from './types';

const riotHeaders = {
  'X-Riot-Token': RIOT_API_KEY,
};

export async function fetchChampions(
  version: string,
): Promise<Record<string, Champion>> {
  const response = await fetch(
    `https://ddragon.leagueoflegends.com/cdn/${version}/data/en_US/champion.json`,
  );
  const json = await response.json();
  return json.data as Record<string, Champion>;
}

export async function fetchFreeRotation(): Promise<number[]> {
  const response = await fetch(
    `https://${RIOT_REGION}.api.riotgames.com/lol/platform/v3/champion-rotations`,
    {headers: riotHeaders},
  );
  const json = await response.json();
  return (json.freeChampionIds as number[]) ?? [];
}

export async function fetchChallengerLeague(): Promise<LeagueEntry[]> {
  const response = await fetch(
    `https://${RIOT_REGION}.api.riotgames.com/lol/league/v4/challengerleagues/by-queue/RANKED_SOLO_5x5`,
    {headers: riotHeaders},
  );
  const json = await response.json();
  return (json.entries as LeagueEntry[]) ?? [];
}

export async function fetchGrandmasterTFT(): Promise<LeagueEntry[]> {
  const response = await fetch(
    `https://${RIOT_REGION}.api.riotgames.com/tft/league/v1/grandmaster`,
    {headers: riotHeaders},
  );
  const json = await response.json();
  return (json.entries as LeagueEntry[]) ?? [];
}
