import React from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import styled from 'styled-components/native';
import type {Champion} from '../api/types';
import {colors, fonts, fontSize, radius, spacing} from '../theme';

interface ChampionRowProps {
  champion: Champion;
  ddragonVersion: string;
  onPress?: () => void;
  showFavoriteToggle?: boolean;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
}

const Name = styled.Text`
  font-family: '${fonts.boldItalic}';
  font-size: ${fontSize.lg}px;
  color: ${colors.white};
  margin-horizontal: 10px;
`;

const Avatar = styled.Image`
  height: 56px;
  width: 56px;
  border-radius: ${radius.pill}px;
  border-width: 2px;
  border-color: ${colors.gold.primary};
`;

export default function ChampionRow({
  champion,
  ddragonVersion,
  onPress,
  showFavoriteToggle,
  isFavorite,
  onToggleFavorite,
}: ChampionRowProps): React.JSX.Element {
  const uri = `https://ddragon.leagueoflegends.com/cdn/${ddragonVersion}/img/champion/${champion.id}.png`;

  const inner = (
    <>
      <Avatar source={{uri}} />
      <Name style={styles.name}>{champion.name}</Name>
      {showFavoriteToggle && (
        <TouchableOpacity
          style={styles.starButton}
          onPress={() => onToggleFavorite?.(champion.id)}>
          <Icon
            name={isFavorite ? 'star' : 'star-border'}
            size={24}
            color={colors.gold.primary}
          />
        </TouchableOpacity>
      )}
    </>
  );

  if (onPress) {
    return (
      <TouchableOpacity style={styles.row} onPress={onPress}>
        {inner}
      </TouchableOpacity>
    );
  }

  return <View style={styles.row}>{inner}</View>;
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: colors.overlay.card,
    borderRadius: radius.lg,
    marginVertical: 6,
    marginHorizontal: spacing[4],
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    flex: 1,
  },
  starButton: {
    paddingHorizontal: spacing[3],
  },
});
