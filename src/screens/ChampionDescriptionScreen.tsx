import React from 'react';
import {Image, ImageBackground, StyleSheet} from 'react-native';
import {useRoute} from '@react-navigation/native';
import type {RouteProp} from '@react-navigation/native';
import styled from 'styled-components/native';
import {damage, magic, defense, difficulty} from '../../assets';
import AppHeader from '../components/AppHeader';
import type {RootStackParamList} from '../navigation/RootNavigator';

type RouteProps = RouteProp<RootStackParamList, 'ChampionDescription'>;

const Container = styled.View`
  align-items: center;
  margin-left: 40px;
  margin-right: 40px;
`;

const ChampName = styled.Text`
  font-family: 'Segoe-UI-Bold';
  font-size: 30px;
  color: white;
`;

const ChampTitle = styled.Text`
  font-family: 'Segoe-UI-Bold';
  font-size: 16px;
  color: white;
`;

const ChampDesc = styled.Text`
  font-family: 'Segoe-UI-Bold';
  font-size: 18px;
  color: white;
  text-align: center;
  margin-top: 85px;
  margin-bottom: 10px;
  padding: 10px;
  border-radius: 13px;
  background-color: rgba(112, 112, 112, 0.7);
`;

const ChampInfo = styled.View`
  border-radius: 13px;
  min-width: 100%;
  background-color: rgba(112, 112, 112, 0.7);
`;

const StatRow = styled.View`
  flex-direction: row;
  justify-content: space-around;
  margin-top: 10px;
  margin-bottom: 10px;
`;

const StatWrapper = styled.View`
  align-items: center;
  flex-direction: row;
`;

const StatText = styled.Text<{color: string}>`
  font-family: 'Segoe-UI-Bold';
  font-size: 14px;
  color: ${({color}) => color};
`;

const ChampTag = styled.Text`
  font-family: 'Segoe-UI-Bold';
  font-size: 15px;
  color: white;
  text-align: center;
  margin-top: 13px;
  padding: 15px 60px;
  border-radius: 13px;
  background-color: rgba(112, 112, 112, 0.7);
`;

export default function ChampionDescriptionScreen(): React.JSX.Element {
  const route = useRoute<RouteProps>();
  const {champ} = route.params;

  return (
    <ImageBackground
      source={{
        uri: `https://ddragon.leagueoflegends.com/cdn/img/champion/loading/${champ.id}_0.jpg`,
      }}
      style={styles.bg}>
      <Container>
        <AppHeader />
        <ChampName>{champ.name.toUpperCase()}</ChampName>
        <ChampTitle>{champ.title.toUpperCase()}</ChampTitle>
        <ChampDesc>{champ.blurb}</ChampDesc>
        <ChampInfo>
          <StatRow>
            <StatWrapper>
              <Image source={damage} />
              <StatText color="#f1c354">Attack {champ.info.attack}</StatText>
            </StatWrapper>
            <StatWrapper>
              <Image source={defense} />
              <StatText color="#f7715a">Defense {champ.info.defense}</StatText>
            </StatWrapper>
          </StatRow>
          <StatRow>
            <StatWrapper>
              <Image source={magic} />
              <StatText color="#8445ff">Magic {champ.info.magic}</StatText>
            </StatWrapper>
            <StatWrapper>
              <Image source={difficulty} />
              <StatText color="#ded3c6">
                Difficulty {champ.info.difficulty}
              </StatText>
            </StatWrapper>
          </StatRow>
        </ChampInfo>
        <ChampTag>{champ.tags.join('  ')}</ChampTag>
      </Container>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});
