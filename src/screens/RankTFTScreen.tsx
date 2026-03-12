import React from 'react';
import {grandmaster} from '../../assets';
import {useStore} from '../store/useStore';
import RankListScreen from '../components/RankListScreen';

export default function RankTFTScreen(): React.JSX.Element {
  const entries = useStore(s => s.grandmasterTftEntries);
  return <RankListScreen title="Rank TFT" entries={entries} rankIconSource={grandmaster} />;
}
