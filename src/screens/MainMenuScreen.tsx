import React from 'react';
import {StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import styled from 'styled-components/native';
import {useRiotData} from '../hooks/useRiotData';
import AppHeader from '../components/AppHeader';
import ScreenBackground from '../components/ScreenBackground';
import type {RootStackParamList} from '../navigation/RootNavigator';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Main'>;

interface MenuButtonProps {
  color: string;
}

const Container = styled.View`
  align-items: center;
  margin-left: 50px;
  margin-right: 50px;
`;

const MenuButton = styled.TouchableOpacity<MenuButtonProps>`
  width: 100%;
  background-color: ${({color}) => color};
  padding: 15px;
  border-radius: 27px;
  margin-top: 40px;
`;

const ButtonText = styled.Text`
  color: white;
  font-size: 18px;
  align-self: center;
  font-family: 'Segoe-UI';
`;

export default function MainMenuScreen(): React.JSX.Element {
  useRiotData();
  const navigation = useNavigation<NavProp>();

  return (
    <ScreenBackground>
      <Container>
        <AppHeader />
        <MenuButton
          color="rgba(178, 199, 146, 0.7)"
          style={styles.firstButton}
          onPress={() => navigation.navigate('Champions')}>
          <ButtonText>Champions and lore</ButtonText>
        </MenuButton>
        <MenuButton
          color="rgba(178, 199, 146, 0.7)"
          onPress={() => navigation.navigate('Rotation')}>
          <ButtonText>Free rotation</ButtonText>
        </MenuButton>
        <MenuButton
          color="rgba(76, 108, 157, 0.7)"
          onPress={() => navigation.navigate('RankLoL')}>
          <ButtonText>Top rank LoL</ButtonText>
        </MenuButton>
        <MenuButton
          color="rgba(76, 108, 157, 0.7)"
          onPress={() => navigation.navigate('RankTFT')}>
          <ButtonText>Top rank TFT</ButtonText>
        </MenuButton>
      </Container>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  firstButton: {
    marginTop: 60,
  },
});
