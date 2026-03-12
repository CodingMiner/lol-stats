import Config from 'react-native-config';

export const RIOT_API_KEY: string = Config.RIOT_API_KEY ?? '';
export const RIOT_REGION: string = Config.RIOT_REGION ?? 'eun1';

export function getRoutingRegion(platformRegion: string): string {
  const region = platformRegion.toLowerCase();
  if (['na1', 'br1', 'la1', 'la2'].includes(region)) {return 'americas';}
  if (['kr', 'jp1'].includes(region)) {return 'asia';}
  return 'europe';
}

let cachedVersion: string | null = null;

export async function fetchLatestDdragonVersion(): Promise<string> {
  if (cachedVersion) {
    return cachedVersion;
  }
  const response = await fetch(
    'https://ddragon.leagueoflegends.com/api/versions.json',
  );
  if (!response.ok) {
    throw new Error(`DDragon version fetch: HTTP ${response.status}`);
  }
  const versions: string[] = await response.json();
  cachedVersion = versions[0];
  return cachedVersion;
}
