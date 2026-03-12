import React from 'react';
import {grandmaster} from '../../assets';
import {
  fetchChallengerTFT,
  fetchGrandmasterTFT,
  fetchMasterTFT,
} from '../api/riot';
import RankListScreen from '../components/RankListScreen';
import {useLazyRankData} from '../hooks/useLazyRankData';
import {useStore} from '../store/useStore';

const TFT_FETCHERS = [fetchChallengerTFT, fetchGrandmasterTFT, fetchMasterTFT];

export default function RankTFTScreen(): React.JSX.Element {
  const entries = useStore(s => s.tftRankEntries);
  const setTftRankEntries = useStore(s => s.setTftRankEntries);
  const isLoadingRank = useLazyRankData(TFT_FETCHERS, setTftRankEntries);

  return (
    <RankListScreen
      title="Rank TFT"
      entries={entries}
      rankIconSource={grandmaster}
      isResolvingNames={isLoadingRank}
    />
  );
}
