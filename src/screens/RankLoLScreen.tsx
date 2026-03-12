import React from 'react';
import {challenger} from '../../assets';
import {fetchChallengerLeague} from '../api/riot';
import RankListScreen from '../components/RankListScreen';
import {useLazyRankData} from '../hooks/useLazyRankData';
import {useStore} from '../store/useStore';

const LOL_FETCHERS = [fetchChallengerLeague];

export default function RankLoLScreen(): React.JSX.Element {
  const entries = useStore(s => s.challengerEntries);
  const setChallengerEntries = useStore(s => s.setChallengerEntries);
  const isLoadingRank = useLazyRankData(LOL_FETCHERS, setChallengerEntries);

  return (
    <RankListScreen
      title="Rank LoL"
      entries={entries}
      rankIconSource={challenger}
      isResolvingNames={isLoadingRank}
    />
  );
}
