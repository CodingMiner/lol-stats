import React, {useState} from 'react';
import {ActivityIndicator, StyleSheet, TextInput} from 'react-native';
import styled from 'styled-components/native';
import {
  fetchAccountByRiotId,
  fetchApexRankByPuuid,
  fetchSummonerByPuuid,
  fetchSummonerRank,
} from '../api/riot';
import type {SummonerRankEntry} from '../api/types';
import ScreenHeader from '../components/ScreenHeader';
import ScreenBackground from '../components/ScreenBackground';
import {colors, fonts, fontSize, spacing, radius} from '../theme';

const Container = styled.View`
  flex: 1;
  padding-horizontal: ${spacing[4]}px;
`;

const SearchButton = styled.TouchableOpacity`
  background-color: ${colors.gold.primary};
  border-radius: ${radius.md}px;
  padding-vertical: ${spacing[3]}px;
  align-items: center;
  margin-top: ${spacing[3]}px;
`;

const SearchButtonText = styled.Text`
  font-family: '${fonts.bold}';
  font-size: ${fontSize.md}px;
  color: ${colors.navy.deepest};
`;

const RankCard = styled.View`
  background-color: ${colors.overlay.card};
  border-radius: ${radius.md}px;
  padding: ${spacing[4]}px;
  margin-top: ${spacing[4]}px;
`;

const QueueLabel = styled.Text`
  font-family: '${fonts.bold}';
  font-size: ${fontSize.md}px;
  color: ${colors.gold.primary};
  margin-bottom: ${spacing[2]}px;
`;

const TierText = styled.Text`
  font-family: '${fonts.boldItalic}';
  font-size: ${fontSize.lg}px;
  color: ${colors.white};
`;

const StatRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-top: ${spacing[2]}px;
`;

const StatLabel = styled.Text`
  font-family: '${fonts.regular}';
  font-size: ${fontSize.base}px;
  color: ${colors.whiteDim};
`;

const ErrorText = styled.Text`
  font-family: '${fonts.regular}';
  font-size: ${fontSize.base}px;
  color: ${colors.red.vivid};
  text-align: center;
  margin-top: ${spacing[4]}px;
`;

const LevelText = styled.Text`
  font-family: '${fonts.regular}';
  font-size: ${fontSize.sm}px;
  color: ${colors.whiteDim};
  text-align: center;
  margin-top: ${spacing[3]}px;
`;

const QUEUE_LABELS: Record<string, string> = {
  RANKED_SOLO_5x5: 'Ranked Solo/Duo',
  RANKED_FLEX_SR: 'Ranked Flex',
};

export default function SummonerLookupScreen(): React.JSX.Element {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rankEntries, setRankEntries] = useState<SummonerRankEntry[]>([]);
  const [summonerLevel, setSummonerLevel] = useState<number | null>(null);

  const handleSearch = async () => {
    const parts = input.split('#');
    if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) {
      setError('Enter a Riot ID in the format Name#TAG');
      return;
    }

    setLoading(true);
    setError(null);
    setRankEntries([]);
    setSummonerLevel(null);

    try {
      const {puuid} = await fetchAccountByRiotId(parts[0].trim(), parts[1].trim());
      const summoner = await fetchSummonerByPuuid(puuid);
      setSummonerLevel(summoner.summonerLevel);
      let ranks = await fetchSummonerRank(puuid);
      if (ranks.length === 0) {
        const apexRank = await fetchApexRankByPuuid(puuid);
        if (apexRank) {
          ranks = [apexRank];
        }
      }
      setRankEntries(ranks);
      if (ranks.length === 0) {
        setError('Summoner is unranked');
      }
    } catch (err) {
      console.error('Summoner lookup failed:', err);
      setSummonerLevel(null);
      setRankEntries([]);
      const message =
        err instanceof Error && err.message.includes('HTTP 404')
          ? 'Summoner not found'
          : 'API error — please try again';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenBackground>
      <Container>
        <ScreenHeader showBack title="Summoner Lookup" />
        <TextInput
          placeholder="Name#TAG"
          placeholderTextColor={colors.whiteDim}
          value={input}
          onChangeText={setInput}
          autoCapitalize="none"
          style={styles.input}
        />
        <SearchButton onPress={handleSearch} disabled={loading}>
          {loading ? (
            <ActivityIndicator color={colors.navy.deepest} />
          ) : (
            <SearchButtonText>Search</SearchButtonText>
          )}
        </SearchButton>

        {error && <ErrorText>{error}</ErrorText>}
        {summonerLevel !== null && (
          <LevelText>Summoner Level: {summonerLevel}</LevelText>
        )}

        {rankEntries.map(entry => {
          const total = entry.wins + entry.losses;
          const winRate = total > 0 ? Math.round((entry.wins / total) * 100) : 0;
          return (
            <RankCard key={entry.queueType}>
              <QueueLabel>
                {QUEUE_LABELS[entry.queueType] ?? entry.queueType}
              </QueueLabel>
              <TierText>
                {entry.tier} {entry.rank}
              </TierText>
              <StatRow>
                <StatLabel>LP</StatLabel>
                <StatLabel style={{color: colors.gold.light}}>
                  {entry.leaguePoints}
                </StatLabel>
              </StatRow>
              <StatRow>
                <StatLabel>Wins</StatLabel>
                <StatLabel style={{color: colors.green.vivid}}>
                  {entry.wins}
                </StatLabel>
              </StatRow>
              <StatRow>
                <StatLabel>Losses</StatLabel>
                <StatLabel style={{color: colors.red.vivid}}>
                  {entry.losses}
                </StatLabel>
              </StatRow>
              <StatRow>
                <StatLabel>Win Rate</StatLabel>
                <StatLabel
                  style={{
                    color:
                      winRate >= 50 ? colors.green.vivid : colors.red.vivid,
                  }}>
                  {winRate}%
                </StatLabel>
              </StatRow>
            </RankCard>
          );
        })}
      </Container>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.navy.dark,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radius.md,
    color: colors.white,
    fontFamily: fonts.regular,
    fontSize: fontSize.base,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
    marginTop: spacing[3],
  },
});
