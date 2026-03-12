import React from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import styled from 'styled-components/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useStore} from '../store/useStore';
import {REGIONS, RegionInfo} from '../config/regionConfig';
import ScreenHeader from '../components/ScreenHeader';
import ScreenBackground from '../components/ScreenBackground';
import {colors, fonts, fontSize, spacing, radius} from '../theme';

const REGION_STORAGE_KEY = 'lolstats:region';

const Container = styled.View`
  flex: 1;
  padding-horizontal: ${spacing[4]}px;
`;

const SectionLabel = styled.Text`
  font-family: '${fonts.bold}';
  font-size: ${fontSize.xs}px;
  color: ${colors.gold.dim};
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: ${spacing[2]}px;
  margin-top: ${spacing[4]}px;
`;

export default function SettingsScreen(): React.JSX.Element {
  const region = useStore(s => s.region);
  const setRegion = useStore(s => s.setRegion);

  const handleRegionSelect = (code: string) => {
    setRegion(code);
    AsyncStorage.setItem(REGION_STORAGE_KEY, code);
  };

  const renderItem = ({item}: {item: RegionInfo}) => {
    const isActive = item.code === region;
    return (
      <TouchableOpacity
        style={[styles.row, isActive && styles.activeRow]}
        onPress={() => handleRegionSelect(item.code)}>
        <Text
          style={[styles.regionText, isActive && styles.activeText]}>
          {item.displayName}
        </Text>
        {isActive && (
          <Icon name="check" size={22} color={colors.gold.primary} />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <ScreenBackground>
      <Container>
        <ScreenHeader showBack title="Settings" />
        <SectionLabel>Region</SectionLabel>
        <FlatList
          data={REGIONS}
          keyExtractor={item => item.code}
          renderItem={renderItem}
          style={styles.list}
        />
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
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[4],
  },
  activeRow: {
    backgroundColor: colors.navy.mid,
  },
  regionText: {
    fontFamily: fonts.regular,
    fontSize: fontSize.base,
    color: colors.whiteDim,
  },
  activeText: {
    fontFamily: fonts.bold,
    color: colors.white,
  },
});
