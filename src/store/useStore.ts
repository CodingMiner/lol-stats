import {create} from 'zustand';
import type {Champion, LeagueEntry} from '../api/types';
import {RIOT_REGION} from '../config/env';

interface AppState {
  ddragonVersion: string;
  champions: Record<string, Champion>;
  freeRotationIds: number[];
  challengerEntries: LeagueEntry[];
  tftRankEntries: LeagueEntry[];
  isLoading: boolean;
  region: string;

  setDdragonVersion: (version: string) => void;
  setChampions: (data: Record<string, Champion>) => void;
  setFreeRotation: (ids: number[]) => void;
  setChallengerEntries: (entries: LeagueEntry[]) => void;
  setTftRankEntries: (entries: LeagueEntry[]) => void;
  setIsLoading: (loading: boolean) => void;
  setRegion: (region: string) => void;
}

const sortAndSliceTop50 = (entries: LeagueEntry[]): LeagueEntry[] =>
  [...entries].sort((a, b) => b.leaguePoints - a.leaguePoints).slice(0, 50);

export const useStore = create<AppState>(set => ({
  ddragonVersion: '',
  champions: {},
  freeRotationIds: [],
  challengerEntries: [],
  tftRankEntries: [],
  isLoading: true,
  region: RIOT_REGION,

  setDdragonVersion: (version: string) => set({ddragonVersion: version}),
  setChampions: (data: Record<string, Champion>) => set({champions: data}),
  setFreeRotation: (ids: number[]) => set({freeRotationIds: ids}),
  setChallengerEntries: (entries: LeagueEntry[]) =>
    set({challengerEntries: sortAndSliceTop50(entries)}),
  setTftRankEntries: (entries: LeagueEntry[]) =>
    set({tftRankEntries: sortAndSliceTop50(entries)}),
  setIsLoading: (loading: boolean) => set({isLoading: loading}),
  setRegion: (region: string) => set({region}),
}));
