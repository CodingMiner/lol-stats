import React, {useState} from 'react';
import {FlatList, StyleSheet, TextInput} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import styled from 'styled-components/native';
import {useStore} from '../store/useStore';
import {useFavorites} from '../hooks/useFavorites';
import ScreenHeader from '../components/ScreenHeader';
import ChampionRow from '../components/ChampionRow';
import EmptyState from '../components/EmptyState';
import LoadingOverlay from '../components/LoadingOverlay';
import RoleFilterBar from '../components/RoleFilterBar';
import ScreenBackground from '../components/ScreenBackground';
import {colors, fonts, fontSize, radius, spacing} from '../theme';
import type {Champion} from '../api/types';
import type {RootStackParamList} from '../navigation/RootNavigator';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Champions'>;

const Container = styled.View`
  flex: 1;
  padding-horizontal: ${spacing[4]}px;
`;

export default function ChampionsScreen(): React.JSX.Element {
  const navigation = useNavigation<NavProp>();
  const {champions, ddragonVersion, isLoading} = useStore();
  const {favorites, toggleFavorite, isFavorite} = useFavorites();
  const [query, setQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const champList = Object.values(champions);

  const filtered = champList
    .filter(c => {
      if (selectedRole === 'Favorites') {return favorites.has(c.id);}
      return !selectedRole || c.tags.includes(selectedRole);
    })
    .filter(c => c.name.toLowerCase().includes(query.toLowerCase()));

  const renderItem = ({item}: {item: Champion}) => (
    <ChampionRow
      champion={item}
      ddragonVersion={ddragonVersion}
      onPress={() => navigation.navigate('ChampionDescription', {champ: item})}
      showFavoriteToggle
      isFavorite={isFavorite(item.id)}
      onToggleFavorite={toggleFavorite}
    />
  );

  return (
    <ScreenBackground>
      <Container>
        <ScreenHeader showBack title="Champions" />
        <TextInput
          placeholder="Search champions..."
          placeholderTextColor={colors.whiteDim}
          value={query}
          onChangeText={setQuery}
          style={styles.searchInput}
        />
        <RoleFilterBar selectedRole={selectedRole} onSelect={setSelectedRole} />
        {isLoading && filtered.length === 0 ? (
          <LoadingOverlay />
        ) : !isLoading && filtered.length === 0 ? (
          <EmptyState
            icon="people"
            title="No champions"
            message="Could not load champion data"
          />
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            style={styles.list}
          />
        )}
      </Container>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  list: {flex: 1},
  searchInput: {
    backgroundColor: colors.navy.dark,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radius.md,
    color: colors.white,
    fontFamily: fonts.regular,
    fontSize: fontSize.base,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
    marginTop: spacing[3],
  },
});
