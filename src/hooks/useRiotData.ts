import {useEffect} from 'react';
import {
  fetchChampions,
  fetchFreeRotation,
  fetchChallengerLeague,
  fetchGrandmasterTFT,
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

        if (challenger.status === 'fulfilled') {setChallengerEntries(challenger.value);}
        else {console.error('Challenger fetch failed:', challenger.reason);}

        if (tftGrandmaster.status === 'fulfilled') {setGrandmasterTftEntries(tftGrandmaster.value);}
        else {console.error('TFT fetch failed:', tftGrandmaster.reason);}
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
