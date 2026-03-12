import React from 'react';
import {FlatList, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import styled from 'styled-components/native';
import {useStore} from '../store/useStore';
import AppHeader from '../components/AppHeader';
import ScreenBackground from '../components/ScreenBackground';
import type {Champion} from '../api/types';
import type {RootStackParamList} from '../navigation/RootNavigator';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Champions'>;

const Container = styled.View`
  align-items: center;
  flex: 1;
`;

const Header = styled.View`
  width: 100%;
  background-color: #e7514a;
  padding: 15px;
  margin-top: 35px;
`;

const HeaderText = styled.Text`
  color: white;
  font-size: 26px;
  align-self: center;
  font-family: 'Segoe-UI-Bold';
`;

const ChampRow = styled.TouchableOpacity`
  background-color: rgba(76, 108, 157, 0.5);
  border-radius: 24px;
  margin: 6px 13% 6px 13%;
  flex-direction: row;
  align-items: center;
`;

const ChampImg = styled.Image`
  height: 56px;
  width: 56px;
  border-radius: 34px;
  border-width: 2px;
  border-color: #e7514a;
`;

const ChampName = styled.Text`
  color: white;
  font-size: 24px;
  font-family: 'Segoe-UI-Bold-Italic';
  margin: 10px 10px;
`;

export default function ChampionsScreen(): React.JSX.Element {
  const navigation = useNavigation<NavProp>();
  const {champions, ddragonVersion} = useStore();

  const champList = Object.values(champions);

  const renderItem = ({item}: {item: Champion}) => (
    <ChampRow
      onPress={() => navigation.navigate('ChampionDescription', {champ: item})}>
      <ChampImg
        source={{
          uri: `https://ddragon.leagueoflegends.com/cdn/${ddragonVersion}/img/champion/${item.id}.png`,
        }}
      />
      <ChampName>{item.name}</ChampName>
    </ChampRow>
  );

  return (
    <ScreenBackground>
      <Container>
        <AppHeader />
        <Header>
          <HeaderText>Champions</HeaderText>
        </Header>
        <FlatList
          data={champList}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          style={styles.list}
        />
      </Container>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  list: {width: '100%'},
});
