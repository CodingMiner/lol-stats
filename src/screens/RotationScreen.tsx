import React, {useMemo} from 'react';
import {FlatList, StyleSheet} from 'react-native';
import styled from 'styled-components/native';
import {useStore} from '../store/useStore';
import ScreenHeader from '../components/ScreenHeader';
import ChampionRow from '../components/ChampionRow';
import EmptyState from '../components/EmptyState';
import LoadingOverlay from '../components/LoadingOverlay';
import ScreenBackground from '../components/ScreenBackground';
import {spacing} from '../theme';
import type {Champion} from '../api/types';

const Container = styled.View`
  flex: 1;
  padding-horizontal: ${spacing[4]}px;
`;

export default function RotationScreen(): React.JSX.Element {
  const {freeRotationIds, champions, ddragonVersion, isLoading} = useStore();

  const champByKey = useMemo(
    () => new Map(Object.values(champions).map(c => [c.key, c])),
    [champions],
  );

  const rotationChamps: Champion[] = useMemo(
    () =>
      freeRotationIds
        .map(id => champByKey.get(String(id)))
        .filter((c): c is Champion => c !== undefined),
    [freeRotationIds, champByKey],
  );

  const renderItem = ({item}: {item: Champion}) => (
    <ChampionRow champion={item} ddragonVersion={ddragonVersion} />
  );

  return (
    <ScreenBackground>
      <Container>
        <ScreenHeader showBack title="Free Rotation" />
        {isLoading && rotationChamps.length === 0 ? (
          <LoadingOverlay />
        ) : !isLoading && rotationChamps.length === 0 ? (
          <EmptyState
            icon="autorenew"
            title="No rotation"
            message="Could not load free rotation"
          />
        ) : (
          <FlatList
            data={rotationChamps}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            style={styles.list}
          />
        )}
      </Container>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  list: {flex: 1},
});
