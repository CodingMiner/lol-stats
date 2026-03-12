import {useEffect, useRef} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  fetchChampions,
  fetchFreeRotation,
  fetchChallengerLeague,
  fetchGrandmasterTFT,
  resolveEntryNames,
} from '../api/riot';
import {fetchLatestDdragonVersion} from '../config/env';
import {useStore} from '../store/useStore';

async function fetchRegionData(): Promise<void> {
  const {setFreeRotation, setChallengerEntries, setGrandmasterTftEntries} =
    useStore.getState();

  const [rotation, challenger, tftGrandmaster] = await Promise.allSettled([
    fetchFreeRotation(),
    fetchChallengerLeague(),
    fetchGrandmasterTFT(),
  ]);

  if (rotation.status === 'fulfilled') {setFreeRotation(rotation.value);}
  else {console.error('Rotation fetch failed:', rotation.reason);}

  if (challenger.status === 'fulfilled') {
    const top50 = [...challenger.value]
      .sort((a, b) => b.leaguePoints - a.leaguePoints)
      .slice(0, 50);
    const withNames = await resolveEntryNames(top50);
    setChallengerEntries(withNames);
  } else {console.error('Challenger fetch failed:', challenger.reason);}

  if (tftGrandmaster.status === 'fulfilled') {
    const top50Tft = [...tftGrandmaster.value]
      .sort((a, b) => b.leaguePoints - a.leaguePoints)
      .slice(0, 50);
    const withNamesTft = await resolveEntryNames(top50Tft);
    setGrandmasterTftEntries(withNamesTft);
  } else {console.error('TFT fetch failed:', tftGrandmaster.reason);}
}

export function useRiotData(): void {
  const region = useStore(s => s.region);
  const initialLoadDone = useRef(false);

  // Effect 1: Initial load (runs once)
  useEffect(() => {
    async function initialLoad() {
      const {setIsLoading, setRegion, setDdragonVersion, setChampions} =
        useStore.getState();

      setIsLoading(true);
      try {
        // Restore persisted region before any API call
        const savedRegion = await AsyncStorage.getItem('lolstats:region');
        if (savedRegion) {
          setRegion(savedRegion);
        }

        // Global data (not region-specific)
        const version = await fetchLatestDdragonVersion();
        setDdragonVersion(version);

        const champions = await fetchChampions(version);
        setChampions(champions);

        // Region-specific data
        await fetchRegionData();
      } catch (err) {
        console.error('Failed to load Riot data:', err);
      } finally {
        setIsLoading(false);
        initialLoadDone.current = true;
      }
    }

    initialLoad();
  }, []);

  // Effect 2: Refetch region-specific data when region changes
  useEffect(() => {
    if (!initialLoadDone.current) {return;}

    let cancelled = false;

    async function refetch() {
      const {setIsLoading} = useStore.getState();
      setIsLoading(true);
      try {
        await fetchRegionData();
      } catch (err) {
        console.error('Failed to refetch region data:', err);
      } finally {
        if (!cancelled) {
          useStore.getState().setIsLoading(false);
        }
      }
    }

    refetch();

    return () => {
      cancelled = true;
    };
  }, [region]);
}
