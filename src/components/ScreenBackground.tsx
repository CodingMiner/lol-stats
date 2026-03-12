import React from 'react';
import {ImageBackground, StyleSheet} from 'react-native';
import {Background} from '../../assets';

interface Props {
  children: React.ReactNode;
}

export default function ScreenBackground({
  children,
}: Props): React.JSX.Element {
  return (
    <ImageBackground source={Background} style={styles.bg}>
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
});
