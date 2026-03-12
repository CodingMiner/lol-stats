import React from 'react';
import {
  FlatList,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import styled from 'styled-components/native';
import type {LeagueEntry} from '../api/types';
import {useStore} from '../store/useStore';
import {colors, fonts, fontSize, radius, spacing} from '../theme';
import ScreenHeader from './ScreenHeader';
import EmptyState from './EmptyState';
import LoadingOverlay from './LoadingOverlay';
import ScreenBackground from './ScreenBackground';

interface RankListScreenProps {
  title: string;
  entries: LeagueEntry[];
  rankIconSource: ImageSourcePropType;
  isResolvingNames?: boolean;
}

const Container = styled.View`
  flex: 1;
  padding-horizontal: ${spacing[4]}px;
`;

export default function RankListScreen({
  title,
  entries,
  rankIconSource,
  isResolvingNames,
}: RankListScreenProps): React.JSX.Element {
  const isLoading = useStore(s => s.isLoading);

  const renderItem = ({
    item,
    index,
  }: {
    item: LeagueEntry;
    index: number;
  }) => {
    const isTop3 = index < 3;
    const total = item.wins + item.losses;
    const winRate = total > 0 ? Math.round((item.wins / total) * 100) : 0;
    const winRateColor =
      winRate >= 50 ? colors.green.vivid : colors.red.vivid;

    return (
      <View style={styles.row}>
        <Text
          style={[
            styles.position,
            isTop3 ? styles.positionTop3 : styles.positionDefault,
          ]}>
          #{index + 1}
        </Text>
        <View style={styles.summonerInfo}>
          <Text style={styles.summonerName} numberOfLines={1}>
            {item.summonerName}
          </Text>
          <View style={styles.wlRow}>
            <Text style={styles.winsLabel}>Wins </Text>
            <Text style={styles.winsValue}>{item.wins}</Text>
            <Text style={styles.lossesLabel}>  Losses </Text>
            <Text style={styles.lossesValue}>{item.losses}</Text>
          </View>
        </View>
        <View style={styles.rightSection}>
          <Text style={[styles.winRate, {color: winRateColor}]}>
            {winRate}%
          </Text>
          <Text style={styles.lp}>{item.leaguePoints} LP</Text>
        </View>
      </View>
    );
  };

  return (
    <ScreenBackground>
      <Container>
        <ScreenHeader showBack title={title} rankIcon={rankIconSource} />
        {isResolvingNames || (isLoading && entries.length === 0) ? (
          <LoadingOverlay />
        ) : !isLoading && entries.length === 0 ? (
          <EmptyState
            icon="leaderboard"
            title="No data"
            message="Could not load rankings"
          />
        ) : (
          <FlatList
            data={entries}
            keyExtractor={(item, index) => `${item.summonerName}-${index}`}
            renderItem={renderItem}
            style={styles.list}
          />
        )}
      </Container>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.overlay.card,
    borderRadius: radius.md,
    marginVertical: spacing[1],
    height: 60,
    paddingHorizontal: spacing[3],
  },
  position: {
    width: 36,
    textAlign: 'center',
  },
  positionTop3: {
    fontFamily: fonts.boldItalic,
    fontSize: fontSize.lg,
    color: colors.gold.light,
  },
  positionDefault: {
    fontFamily: fonts.bold,
    fontSize: fontSize.md,
    color: colors.whiteDim,
  },
  summonerInfo: {
    flex: 1,
    flexDirection: 'column',
    marginLeft: spacing[2],
  },
  summonerName: {
    fontFamily: fonts.boldItalic,
    fontSize: fontSize.md,
    color: colors.white,
  },
  wlRow: {
    flexDirection: 'row',
    marginTop: 2,
  },
  winsLabel: {
    fontFamily: fonts.regular,
    fontSize: fontSize.xs,
    color: colors.whiteDim,
  },
  winsValue: {
    fontFamily: fonts.bold,
    fontSize: fontSize.xs,
    color: colors.green.vivid,
  },
  lossesLabel: {
    fontFamily: fonts.regular,
    fontSize: fontSize.xs,
    color: colors.whiteDim,
  },
  lossesValue: {
    fontFamily: fonts.bold,
    fontSize: fontSize.xs,
    color: colors.red.vivid,
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  winRate: {
    fontFamily: fonts.bold,
    fontSize: fontSize.sm,
  },
  lp: {
    fontFamily: fonts.boldItalic,
    fontSize: fontSize.lg,
    color: colors.gold.light,
  },
});
