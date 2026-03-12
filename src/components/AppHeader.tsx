import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function AppHeader(): React.JSX.Element {
  return (
    <View style={styles.row}>
      <Text style={styles.logo}>LoLStats</Text>
      <Icon name="equalizer" color="white" size={45} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 45,
  },
  logo: {
    fontFamily: 'Segoe-UI-Bold-Italic',
    fontSize: 39,
    color: 'white',
  },
});
