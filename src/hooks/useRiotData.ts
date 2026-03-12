import {useEffect} from 'react';
import {
  fetchChampions,
  fetchFreeRotation,
  fetchChallengerLeague,
  fetchGrandmasterTFT,
  resolveEntryNames,
} from '../api/riot';
import {fetchLatestDdragonVersion} from '../config/env';
import {useStore} from '../store/useStore';

export function useRiotData(): void {
  const {
    setDdragonVersion,
    setChampions,
    setFreeRotation,
    setChallengerEntries,
    setGrandmasterTftEntries,
    setIsLoading,
  } = useStore();

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      try {
        const version = await fetchLatestDdragonVersion();
        setDdragonVersion(version);

        const [champions, rotation, challenger, tftGrandmaster] =
          await Promise.allSettled([
            fetchChampions(version),
            fetchFreeRotation(),
            fetchChallengerLeague(),
            fetchGrandmasterTFT(),
          ]);

        if (champions.status === 'fulfilled') {setChampions(champions.value);}
        else {console.error('Champions fetch failed:', champions.reason);}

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
      } catch (err) {
        console.error('Failed to load Riot data:', err);
      } finally {
        setIsLoading(false);
      }
    }

    load();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
