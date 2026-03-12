import React from 'react';
import {ImageBackground, StyleSheet, View} from 'react-native';
import {Background} from '../../assets';
import {colors} from '../theme';

interface Props {
  children: React.ReactNode;
}

export default function ScreenBackground({
  children,
}: Props): React.JSX.Element {
  return (
    <ImageBackground source={Background} style={styles.bg}>
      <View style={styles.overlay} />
      {children}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlay.screen,
  },
});
