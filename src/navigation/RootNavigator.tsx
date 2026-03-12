import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import type {Champion} from '../api/types';
import MainMenuScreen from '../screens/MainMenuScreen';
import ChampionsScreen from '../screens/ChampionsScreen';
import ChampionDescriptionScreen from '../screens/ChampionDescriptionScreen';
import RotationScreen from '../screens/RotationScreen';
import RankLoLScreen from '../screens/RankLoLScreen';
import RankTFTScreen from '../screens/RankTFTScreen';
import SummonerLookupScreen from '../screens/SummonerLookupScreen';
import SettingsScreen from '../screens/SettingsScreen';

export type RootStackParamList = {
  Main: undefined;
  Champions: undefined;
  ChampionDescription: {champ: Champion};
  Rotation: undefined;
  RankLoL: undefined;
  RankTFT: undefined;
  SummonerLookup: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator(): React.JSX.Element {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="Main" component={MainMenuScreen} />
        <Stack.Screen name="Champions" component={ChampionsScreen} />
        <Stack.Screen
          name="ChampionDescription"
          component={ChampionDescriptionScreen}
        />
        <Stack.Screen name="Rotation" component={RotationScreen} />
        <Stack.Screen name="RankLoL" component={RankLoLScreen} />
        <Stack.Screen name="RankTFT" component={RankTFTScreen} />
        <Stack.Screen name="SummonerLookup" component={SummonerLookupScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
