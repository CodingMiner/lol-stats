import {useEffect, useRef, useState} from 'react';
import {resolveEntryNames} from '../api/riot';
import type {LeagueEntry} from '../api/types';
import {useStore} from '../store/useStore';

// Tracks which region was last successfully loaded for each setter.
// Zustand setters are stable refs — unique per data type, same identity across mounts.
const loadedRegions = new Map<(entries: LeagueEntry[]) => void, string>();

export function useLazyRankData(
  fetchFns: (() => Promise<LeagueEntry[]>)[],
  setEntries: (entries: LeagueEntry[]) => void,
): boolean {
  const region = useStore(s => s.region);
  const alreadyLoaded = loadedRegions.get(setEntries) === region;
  const [isLoading, setIsLoading] = useState(!alreadyLoaded);
  const callIdRef = useRef(0);

  useEffect(() => {
    if (loadedRegions.get(setEntries) === region) {
      setIsLoading(false);
      return;
    }

    const id = ++callIdRef.current;
    setIsLoading(true);

    async function fetchAndResolve() {
      // Phase 1: Fetch rank data
      const results = await Promise.allSettled(fetchFns.map(fn => fn()));
      if (id !== callIdRef.current) {return;}

      const merged: LeagueEntry[] = [];
      for (const result of results) {
        if (result.status === 'fulfilled') {
          merged.push(...result.value);
        } else {
          console.warn('Rank tier fetch failed:', result.reason);
        }
      }

      // Sort+slice to match store setter, so we resolve the correct top 50
      const top50 = [...merged]
        .sort((a, b) => b.leaguePoints - a.leaguePoints)
        .slice(0, 50);
      setEntries(merged);

      if (top50.length === 0) {
        loadedRegions.set(setEntries, region);
        setIsLoading(false);
        return;
      }

      // Phase 2: Resolve summoner names
      const resolved = await resolveEntryNames(top50);
      if (id !== callIdRef.current) {return;}

      setEntries(resolved);
      loadedRegions.set(setEntries, region);
      setIsLoading(false);
    }

    fetchAndResolve().catch(err => {
      console.error('Rank data failed:', err);
      if (id === callIdRef.current) {
        setIsLoading(false);
      }
    });

    return () => {
      callIdRef.current++;
    };
  }, [region, fetchFns, setEntries]);

  return isLoading;
}
