import {RIOT_API_KEY, getRoutingRegion} from '../config/env';
import {useStore} from '../store/useStore';
import type {Champion, LeagueEntry, SummonerRankEntry} from './types';

const RESOLVE_BATCH_SIZE = 10;

const riotHeaders = {
  'X-Riot-Token': RIOT_API_KEY,
};

function assertOk(response: Response, label: string): void {
  if (!response.ok) {
    throw new Error(`${label}: HTTP ${response.status} ${response.statusText}`);
  }
}

async function fetchWithRetry(
  url: string,
  label: string,
  maxRetries = 3,
): Promise<Response> {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    const response = await fetch(url, {headers: riotHeaders});
    if (response.status === 429) {
      const retryAfter = parseInt(
        response.headers.get('Retry-After') ?? '2',
        10,
      );
      await new Promise<void>(r => setTimeout(r, retryAfter * 1000));
      continue;
    }
    assertOk(response, label);
    return response;
  }
  throw new Error(`${label}: rate limit retries exhausted`);
}

function getRegion(): string {
  return useStore.getState().region;
}

export async function fetchChampions(
  version: string,
): Promise<Record<string, Champion>> {
  const response = await fetch(
    `https://ddragon.leagueoflegends.com/cdn/${version}/data/en_US/champion.json`,
  );
  assertOk(response, 'fetchChampions');
  const json = await response.json();
  return json.data as Record<string, Champion>;
}

export async function fetchFreeRotation(): Promise<number[]> {
  const response = await fetch(
    `https://${getRegion()}.api.riotgames.com/lol/platform/v3/champion-rotations`,
    {headers: riotHeaders},
  );
  assertOk(response, 'fetchFreeRotation');
  const json = await response.json();
  return (json.freeChampionIds as number[]) ?? [];
}

export async function fetchChallengerLeague(): Promise<LeagueEntry[]> {
  const response = await fetch(
    `https://${getRegion()}.api.riotgames.com/lol/league/v4/challengerleagues/by-queue/RANKED_SOLO_5x5`,
    {headers: riotHeaders},
  );
  assertOk(response, 'fetchChallengerLeague');
  const json = await response.json();
  return (json.entries as LeagueEntry[]) ?? [];
}

export async function fetchChallengerTFT(): Promise<LeagueEntry[]> {
  const response = await fetch(
    `https://${getRegion()}.api.riotgames.com/tft/league/v1/challenger`,
    {headers: riotHeaders},
  );
  assertOk(response, 'fetchChallengerTFT');
  const json = await response.json();
  return (json.entries as LeagueEntry[]) ?? [];
}

export async function fetchGrandmasterTFT(): Promise<LeagueEntry[]> {
  const response = await fetch(
    `https://${getRegion()}.api.riotgames.com/tft/league/v1/grandmaster`,
    {headers: riotHeaders},
  );
  assertOk(response, 'fetchGrandmasterTFT');
  const json = await response.json();
  return (json.entries as LeagueEntry[]) ?? [];
}

export async function fetchMasterTFT(): Promise<LeagueEntry[]> {
  const response = await fetch(
    `https://${getRegion()}.api.riotgames.com/tft/league/v1/master`,
    {headers: riotHeaders},
  );
  assertOk(response, 'fetchMasterTFT');
  const json = await response.json();
  return (json.entries as LeagueEntry[]) ?? [];
}

async function fetchRiotIdByPuuid(
  puuid: string,
): Promise<{gameName: string; tagLine: string}> {
  const routingRegion = getRoutingRegion(getRegion());
  const response = await fetchWithRetry(
    `https://${routingRegion}.api.riotgames.com/riot/account/v1/accounts/by-puuid/${puuid}`,
    'fetchRiotIdByPuuid',
  );
  const json = await response.json();
  return {gameName: json.gameName as string, tagLine: json.tagLine as string};
}

export async function resolveEntryNames(
  entries: LeagueEntry[],
): Promise<LeagueEntry[]> {
  const resolved = [...entries];
  for (let i = 0; i < entries.length; i += RESOLVE_BATCH_SIZE) {
    if (i > 0) {
      await new Promise<void>(r => setTimeout(r, 500));
    }
    const batch = entries.slice(i, i + RESOLVE_BATCH_SIZE);
    const results = await Promise.allSettled(
      batch.map(async entry => {
        if (entry.summonerName || !entry.puuid) {
          return entry;
        }
        const {gameName, tagLine} = await fetchRiotIdByPuuid(entry.puuid);
        return {...entry, summonerName: `${gameName}#${tagLine}`};
      }),
    );
    results.forEach((r, batchIdx) => {
      if (r.status === 'fulfilled') {
        resolved[i + batchIdx] = r.value;
      } else {
        console.warn('Name resolution failed:', r.reason);
      }
    });
  }
  return resolved;
}

export async function fetchAccountByRiotId(
  gameName: string,
  tagLine: string,
): Promise<{puuid: string}> {
  const routingRegion = getRoutingRegion(getRegion());
  const response = await fetchWithRetry(
    `https://${routingRegion}.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`,
    'fetchAccountByRiotId',
  );
  const json = await response.json();
  return {puuid: json.puuid as string};
}

export async function fetchSummonerByPuuid(
  puuid: string,
): Promise<{id: string; summonerLevel: number}> {
  const response = await fetchWithRetry(
    `https://${getRegion()}.api.riotgames.com/lol/summoner/v4/summoners/by-puuid/${puuid}`,
    'fetchSummonerByPuuid',
  );
  const json = await response.json();
  return {id: json.id as string, summonerLevel: json.summonerLevel as number};
}

export async function fetchSummonerRank(
  puuid: string,
): Promise<SummonerRankEntry[]> {
  const response = await fetchWithRetry(
    `https://${getRegion()}.api.riotgames.com/lol/league/v4/entries/by-puuid/${encodeURIComponent(puuid)}`,
    'fetchSummonerRank',
  );
  const json = await response.json();
  return Array.isArray(json) ? (json as SummonerRankEntry[]) : [];
}

export async function fetchGrandmasterLeague(): Promise<LeagueEntry[]> {
  const response = await fetch(
    `https://${getRegion()}.api.riotgames.com/lol/league/v4/grandmasterleagues/by-queue/RANKED_SOLO_5x5`,
    {headers: riotHeaders},
  );
  assertOk(response, 'fetchGrandmasterLeague');
  const json = await response.json();
  return (json.entries as LeagueEntry[]) ?? [];
}

export async function fetchMasterLeague(): Promise<LeagueEntry[]> {
  const response = await fetch(
    `https://${getRegion()}.api.riotgames.com/lol/league/v4/masterleagues/by-queue/RANKED_SOLO_5x5`,
    {headers: riotHeaders},
  );
  assertOk(response, 'fetchMasterLeague');
  const json = await response.json();
  return (json.entries as LeagueEntry[]) ?? [];
}

function leagueEntryToRank(
  entry: LeagueEntry,
  tier: string,
): SummonerRankEntry {
  return {
    queueType: 'RANKED_SOLO_5x5',
    tier,
    rank: 'I',
    leaguePoints: entry.leaguePoints,
    wins: entry.wins,
    losses: entry.losses,
  };
}

export async function fetchApexRankByPuuid(
  puuid: string,
): Promise<SummonerRankEntry | null> {
  // Check store's challenger entries first (already loaded, no API call)
  const {challengerEntries} = useStore.getState();
  const challengerMatch = challengerEntries.find(e => e.puuid === puuid);
  if (challengerMatch) {
    return leagueEntryToRank(challengerMatch, 'CHALLENGER');
  }

  // Fetch full Challenger league (store only has top 50)
  try {
    const fullChallenger = await fetchChallengerLeague();
    const fullMatch = fullChallenger.find(e => e.puuid === puuid);
    if (fullMatch) {
      return leagueEntryToRank(fullMatch, 'CHALLENGER');
    }
  } catch {}

  try {
    const gmEntries = await fetchGrandmasterLeague();
    const gmMatch = gmEntries.find(e => e.puuid === puuid);
    if (gmMatch) {
      return leagueEntryToRank(gmMatch, 'GRANDMASTER');
    }
  } catch {}

  try {
    const masterEntries = await fetchMasterLeague();
    const masterMatch = masterEntries.find(e => e.puuid === puuid);
    if (masterMatch) {
      return leagueEntryToRank(masterMatch, 'MASTER');
    }
  } catch {}

  return null;
}
