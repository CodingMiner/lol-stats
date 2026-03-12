import React from 'react';
import {View, FlatList, Image, StyleSheet} from 'react-native';
import styled from 'styled-components/native';
import {grandmaster} from '../../assets';
import {useStore} from '../store/useStore';
import AppHeader from '../components/AppHeader';
import ScreenBackground from '../components/ScreenBackground';
import type {LeagueEntry} from '../api/types';

const Container = styled.View`
  align-items: center;
  flex: 1;
`;

const RankHeader = styled.View`
  width: 100%;
  height: 110px;
  background-color: #2e7c8f;
  padding: 60px;
  margin-top: 35px;
  align-items: center;
  justify-content: center;
  flex-direction: row;
`;

const HeaderText = styled.Text`
  color: white;
  font-size: 26px;
  font-family: 'Segoe-UI-Bold';
  flex-grow: 1;
`;

const SummonerRow = styled.View`
  flex-direction: row;
  width: 100%;
  height: 60px;
  background-color: rgba(76, 108, 157, 0.5);
  margin-top: 20px;
  align-items: center;
  justify-content: space-between;
`;

const SummonerName = styled.Text`
  font-family: 'Segoe-UI-Bold-Italic';
  font-size: 22px;
  color: white;
`;

const Label = styled.Text`
  font-family: 'Segoe-UI-Bold-Italic';
  font-size: 12px;
  color: white;
`;

const Wins = styled.Text`
  font-family: 'Segoe-UI-Bold-Italic';
  font-size: 12px;
  color: #00ff44;
  margin-left: 10px;
  margin-right: 20px;
`;

const Losses = styled.Text`
  font-family: 'Segoe-UI-Bold-Italic';
  font-size: 12px;
  color: #ff0000;
  margin-left: 10px;
`;

const LP = styled.Text`
  font-family: 'Segoe-UI-Bold-Italic';
  font-size: 20px;
  color: white;
  margin-right: 20px;
`;

export default function RankTFTScreen(): React.JSX.Element {
  const grandmasterTftEntries = useStore(s => s.grandmasterTftEntries);

  const renderItem = ({item}: {item: LeagueEntry}) => (
    <SummonerRow>
      <View style={styles.summonerInfo}>
        <SummonerName>{item.summonerName}</SummonerName>
        <View style={styles.wlRow}>
          <Label>Wins</Label>
          <Wins>{item.wins}</Wins>
          <Label>Losses</Label>
          <Losses>{item.losses}</Losses>
        </View>
      </View>
      <LP>{item.leaguePoints}LP</LP>
    </SummonerRow>
  );

  return (
    <ScreenBackground>
      <Container>
        <AppHeader />
        <RankHeader>
          <Image source={grandmaster} style={styles.rankIcon} />
          <HeaderText>Rank TFT</HeaderText>
        </RankHeader>
        <FlatList
          data={grandmasterTftEntries}
          keyExtractor={(item, index) => `${item.summonerName}-${index}`}
          renderItem={renderItem}
          style={styles.list}
        />
      </Container>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  summonerInfo: {
    flexDirection: 'column',
    alignItems: 'center',
    marginLeft: 20,
  },
  wlRow: {
    flexDirection: 'row',
  },
  list: {
    width: '100%',
  },
  rankIcon: {
    height: 100,
    width: 80,
    marginRight: 20,
    resizeMode: 'contain',
  },
});
