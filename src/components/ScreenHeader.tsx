import React from 'react';
import {Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {colors, fonts, fontSize, spacing} from '../theme';

interface Props {
  showBack?: boolean;
  title?: string;
  rankIcon?: ImageSourcePropType;
}

export default function ScreenHeader({showBack, title, rankIcon}: Props): React.JSX.Element {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  return (
    <View style={[styles.container, {paddingTop: insets.top + spacing[2]}]}>
      <View style={styles.topRow}>
        {showBack ? (
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={28} color={colors.white} />
          </TouchableOpacity>
        ) : (
          <View style={styles.backPlaceholder} />
        )}
        <Text style={styles.logo}>LoLStats</Text>
        <Icon name="equalizer" color="white" size={32} />
      </View>
      {title && (
        <View style={styles.titleRow}>
          {rankIcon && <Image source={rankIcon} style={styles.rankIcon} />}
          <Text style={styles.title}>{title}</Text>
        </View>
      )}
      <View style={styles.separator} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: spacing[4],
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: spacing[1],
  },
  backPlaceholder: {
    width: 36,
  },
  logo: {
    fontFamily: fonts.boldItalic,
    fontSize: fontSize['3xl'],
    color: colors.white,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing[3],
  },
  rankIcon: {
    height: 80,
    width: 64,
    resizeMode: 'contain',
    marginRight: spacing[3],
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: fontSize.xl,
    color: colors.white,
  },
  separator: {
    height: 1,
    backgroundColor: colors.navy.light,
    marginTop: spacing[3],
  },
});
