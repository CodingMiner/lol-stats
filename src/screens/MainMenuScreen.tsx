import React from 'react';
import {StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialIcons';
import styled from 'styled-components/native';
import {useRiotData} from '../hooks/useRiotData';
import {useStore} from '../store/useStore';
import ScreenHeader from '../components/ScreenHeader';
import ScreenBackground from '../components/ScreenBackground';
import LoadingOverlay from '../components/LoadingOverlay';
import {colors, fonts, fontSize, spacing, radius} from '../theme';
import type {RootStackParamList} from '../navigation/RootNavigator';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Main'>;

const Container = styled.View`
  flex: 1;
  padding-horizontal: ${spacing[4]}px;
`;

const Subtitle = styled.Text`
  font-family: '${fonts.regular}';
  font-size: ${fontSize.sm}px;
  color: ${colors.gold.dim};
  align-self: center;
`;

const GroupLabel = styled.Text`
  font-family: '${fonts.bold}';
  font-size: ${fontSize.xs}px;
  color: ${colors.gold.dim};
  letter-spacing: 2px;
  margin-top: ${spacing[6]}px;
  text-transform: uppercase;
  padding-left: 2px;
`;

const Separator = styled.View`
  height: 1px;
  background-color: ${colors.navy.light};
  margin-vertical: ${spacing[4]}px;
  margin-horizontal: ${spacing[8]}px;
`;

const MenuButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  background-color: ${colors.overlay.card};
  border-radius: ${radius.md}px;
  margin-top: ${spacing[3]}px;
  overflow: hidden;
`;

const AccentBar = styled.View`
  width: 4px;
  align-self: stretch;
  background-color: ${colors.gold.primary};
`;

const ButtonText = styled.Text`
  font-family: '${fonts.regular}';
  font-size: ${fontSize.md}px;
  color: ${colors.white};
  flex: 1;
  padding-vertical: ${spacing[4]}px;
`;

export default function MainMenuScreen(): React.JSX.Element {
  useRiotData();
  const navigation = useNavigation<NavProp>();
  const isLoading = useStore(s => s.isLoading);

  return (
    <ScreenBackground>
      <Container>
        <ScreenHeader />
        <Subtitle>Select a mode</Subtitle>

        <GroupLabel>Champions</GroupLabel>
        <MenuButton
          disabled={isLoading}
          style={isLoading ? styles.disabled : undefined}
          onPress={() => navigation.navigate('Champions')}>
          <AccentBar />
          <Icon
            name="shield"
            size={28}
            color={colors.white}
            style={styles.icon}
          />
          <ButtonText>Champions and lore</ButtonText>
        </MenuButton>
        <MenuButton
          disabled={isLoading}
          style={isLoading ? styles.disabled : undefined}
          onPress={() => navigation.navigate('Rotation')}>
          <AccentBar />
          <Icon
            name="autorenew"
            size={28}
            color={colors.white}
            style={styles.icon}
          />
          <ButtonText>Free rotation</ButtonText>
        </MenuButton>

        <Separator />

        <GroupLabel>Ranked</GroupLabel>
        <MenuButton
          disabled={isLoading}
          style={isLoading ? styles.disabled : undefined}
          onPress={() => navigation.navigate('RankLoL')}>
          <AccentBar />
          <Icon
            name="emoji-events"
            size={28}
            color={colors.white}
            style={styles.icon}
          />
          <ButtonText>Top rank LoL</ButtonText>
        </MenuButton>
        <MenuButton
          disabled={isLoading}
          style={isLoading ? styles.disabled : undefined}
          onPress={() => navigation.navigate('RankTFT')}>
          <AccentBar />
          <Icon
            name="grid-view"
            size={28}
            color={colors.white}
            style={styles.icon}
          />
          <ButtonText>Top rank TFT</ButtonText>
        </MenuButton>

        <Separator />

        <GroupLabel>Tools</GroupLabel>
        <MenuButton
          onPress={() => navigation.navigate('SummonerLookup')}>
          <AccentBar />
          <Icon
            name="person-search"
            size={28}
            color={colors.white}
            style={styles.icon}
          />
          <ButtonText>Summoner Lookup</ButtonText>
        </MenuButton>
        <MenuButton
          onPress={() => navigation.navigate('Settings')}>
          <AccentBar />
          <Icon
            name="settings"
            size={28}
            color={colors.white}
            style={styles.icon}
          />
          <ButtonText>Settings</ButtonText>
        </MenuButton>
      </Container>
      {isLoading && <LoadingOverlay />}
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  disabled: {
    opacity: 0.4,
  },
  icon: {
    marginHorizontal: spacing[3],
  },
});
