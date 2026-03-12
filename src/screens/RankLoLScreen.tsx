import React from 'react';
import {challenger} from '../../assets';
import {useStore} from '../store/useStore';
import RankListScreen from '../components/RankListScreen';

export default function RankLoLScreen(): React.JSX.Element {
  const entries = useStore(s => s.challengerEntries);
  return <RankListScreen title="Rank LoL" entries={entries} rankIconSource={challenger} />;
}
