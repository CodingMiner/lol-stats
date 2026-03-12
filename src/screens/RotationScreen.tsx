import React, {useMemo} from 'react';
import {FlatList, StyleSheet} from 'react-native';
import styled from 'styled-components/native';
import {useStore} from '../store/useStore';
import AppHeader from '../components/AppHeader';
import ScreenBackground from '../components/ScreenBackground';
import type {Champion} from '../api/types';

const Container = styled.View`
  align-items: center;
  flex: 1;
`;

const Header = styled.View`
  width: 100%;
  background-color: #4f4ae7;
  padding: 15px;
  margin-top: 35px;
`;

const HeaderText = styled.Text`
  color: white;
  font-size: 26px;
  align-self: center;
  font-family: 'Segoe-UI-Bold';
`;

const ChampRow = styled.View`
  background-color: rgba(76, 108, 157, 0.5);
  border-radius: 24px;
  margin: 6px 13%;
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
  margin: 10px;
`;

export default function RotationScreen(): React.JSX.Element {
  const {freeRotationIds, champions, ddragonVersion} = useStore();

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

  return (
    <ScreenBackground>
      <Container>
        <AppHeader />
        <Header>
          <HeaderText>Free rotation</HeaderText>
        </Header>
        <FlatList
          data={rotationChamps}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <ChampRow>
              <ChampImg
                source={{
                  uri: `https://ddragon.leagueoflegends.com/cdn/${ddragonVersion}/img/champion/${item.id}.png`,
                }}
              />
              <ChampName>{item.name}</ChampName>
            </ChampRow>
          )}
          style={styles.list}
        />
      </Container>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  list: {width: '100%'},
});
