import React from 'react';
import {ActivityIndicator, StyleSheet, View} from 'react-native';
import {colors} from '../theme';

export default function LoadingOverlay(): React.JSX.Element {
  return (
    <View style={styles.overlay}>
      <ActivityIndicator size="large" color={colors.gold.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(10,14,26,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
