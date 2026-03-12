import Config from 'react-native-config';

export const RIOT_API_KEY: string = Config.RIOT_API_KEY ?? '';
export const RIOT_REGION: string = Config.RIOT_REGION ?? 'eun1';

let cachedVersion: string | null = null;

export async function fetchLatestDdragonVersion(): Promise<string> {
  if (cachedVersion) {
    return cachedVersion;
  }
  const response = await fetch(
    'https://ddragon.leagueoflegends.com/api/versions.json',
  );
  const versions: string[] = await response.json();
  cachedVersion = versions[0];
  return cachedVersion;
}
