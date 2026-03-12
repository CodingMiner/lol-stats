import React from 'react';
import {DimensionValue, Image, ImageBackground, ScrollView, StyleSheet, TouchableOpacity, View} from 'react-native';
import {useRoute} from '@react-navigation/native';
import type {RouteProp} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import styled from 'styled-components/native';
import {damage, magic, defense, difficulty} from '../../assets';
import ScreenHeader from '../components/ScreenHeader';
import ScreenBackground from '../components/ScreenBackground';
import {useFavorites} from '../hooks/useFavorites';
import {colors, fonts, fontSize, spacing, radius} from '../theme';
import type {ChampionInfo} from '../api/types';
import type {RootStackParamList} from '../navigation/RootNavigator';

type RouteProps = RouteProp<RootStackParamList, 'ChampionDescription'>;

type StatName = keyof ChampionInfo;

const statConfig: {
  name: StatName;
  label: string;
  icon: ReturnType<typeof require>;
}[] = [
  {name: 'attack', label: 'Attack', icon: damage},
  {name: 'defense', label: 'Defense', icon: defense},
  {name: 'magic', label: 'Magic', icon: magic},
  {name: 'difficulty', label: 'Difficulty', icon: difficulty},
];

const Container = styled.View`
  align-items: center;
  margin-horizontal: ${spacing[5]}px;
  flex: 1;
`;

const ChampName = styled.Text`
  font-family: '${fonts.bold}';
  font-size: ${fontSize['2xl']}px;
  color: ${colors.white};
`;

const ChampTitle = styled.Text`
  font-family: '${fonts.bold}';
  font-size: ${fontSize.base}px;
  color: ${colors.whiteDim};
`;

const BlurbCard = styled.View`
  background-color: ${colors.overlay.card};
  border-radius: ${radius.md}px;
  padding: ${spacing[4]}px;
  margin-top: ${spacing[10]}px;
  margin-bottom: ${spacing[3]}px;
`;

const BlurbText = styled.Text`
  font-family: '${fonts.regular}';
  font-size: ${fontSize.base}px;
  color: ${colors.white};
  text-align: center;
`;

const StatsCard = styled.View`
  background-color: ${colors.overlay.card};
  border-radius: ${radius.md}px;
  padding: ${spacing[4]}px;
  width: 100%;
`;

const StatRowContainer = styled.View`
  margin-bottom: ${spacing[3]}px;
`;

const StatLabelRow = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: ${spacing[1]}px;
`;

const StatLabel = styled.Text`
  font-family: '${fonts.bold}';
  font-size: ${fontSize.sm}px;
  color: ${colors.whiteDim};
  margin-left: ${spacing[2]}px;
  flex: 1;
`;

const StatValue = styled.Text`
  font-family: '${fonts.bold}';
  font-size: ${fontSize.sm}px;
`;

const TagsContainer = styled.View`
  flex-direction: row;
  gap: ${spacing[2]}px;
  margin-top: ${spacing[3]}px;
`;

const TagPill = styled.View`
  background-color: ${colors.navy.mid};
  border-radius: ${radius.pill}px;
  padding-vertical: ${spacing[1]}px;
  padding-horizontal: ${spacing[3]}px;
`;

const TagText = styled.Text`
  font-family: '${fonts.regular}';
  font-size: ${fontSize.sm}px;
  color: ${colors.whiteDim};
`;

export default function ChampionDescriptionScreen(): React.JSX.Element {
  const route = useRoute<RouteProps>();
  const {champ} = route.params;
  const {isFavorite, toggleFavorite} = useFavorites();

  return (
    <ScreenBackground>
      <ImageBackground
        source={{
          uri: `https://ddragon.leagueoflegends.com/cdn/img/champion/loading/${champ.id}_0.jpg`,
        }}
        style={styles.splashBg}>
        <View style={styles.splashOverlay} />
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Container>
            <ScreenHeader showBack />
            <View style={styles.nameRow}>
              <ChampName>{champ.name.toUpperCase()}</ChampName>
              <TouchableOpacity onPress={() => toggleFavorite(champ.id)}>
                <Icon
                  name={isFavorite(champ.id) ? 'star' : 'star-border'}
                  size={28}
                  color={colors.gold.primary}
                />
              </TouchableOpacity>
            </View>
            <ChampTitle>{champ.title.toUpperCase()}</ChampTitle>

            <BlurbCard>
              <BlurbText>{champ.blurb}</BlurbText>
            </BlurbCard>

            <StatsCard>
              {statConfig.map((stat, index) => {
                const value = champ.info[stat.name];
                const fillWidth = `${(value / 10) * 100}%` as DimensionValue;
                const statColor = colors.stat[stat.name];
                const isLast = index === statConfig.length - 1;

                return (
                  <StatRowContainer
                    key={stat.name}
                    style={isLast ? styles.lastStat : undefined}>
                    <StatLabelRow>
                      <Image
                        source={stat.icon}
                        style={styles.statIcon}
                      />
                      <StatLabel>{stat.label}</StatLabel>
                      <StatValue style={{color: statColor}}>
                        {value}/10
                      </StatValue>
                    </StatLabelRow>
                    <View style={styles.barTrack}>
                      <View
                        style={[
                          styles.barFill,
                          {width: fillWidth, backgroundColor: statColor},
                        ]}
                      />
                    </View>
                  </StatRowContainer>
                );
              })}
            </StatsCard>

            <TagsContainer>
              {champ.tags.map(tag => (
                <TagPill key={tag}>
                  <TagText>{tag}</TagText>
                </TagPill>
              ))}
            </TagsContainer>
          </Container>
        </ScrollView>
      </ImageBackground>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  splashBg: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  splashOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlay.splash,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: spacing[8],
  },
  statIcon: {
    width: 24,
    height: 24,
  },
  barTrack: {
    height: 6,
    backgroundColor: colors.navy.light,
    borderRadius: 3,
    width: '100%',
  },
  barFill: {
    height: 6,
    borderRadius: 3,
  },
  lastStat: {
    marginBottom: 0,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
});
