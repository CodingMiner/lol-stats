import React from 'react';
import {StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import styled from 'styled-components/native';
import {colors, fonts, fontSize} from '../theme';

interface EmptyStateProps {
  icon: string;
  title: string;
  message: string;
}

const Container = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

const Title = styled.Text`
  font-family: '${fonts.bold}';
  font-size: ${fontSize.lg}px;
  color: ${colors.gold.primary};
  margin-top: 16px;
  margin-bottom: 8px;
`;

const Message = styled.Text`
  font-family: '${fonts.regular}';
  font-size: ${fontSize.base}px;
  color: ${colors.whiteDim};
  text-align: center;
`;

export default function EmptyState({
  icon,
  title,
  message,
}: EmptyStateProps): React.JSX.Element {
  return (
    <Container>
      <View style={styles.iconWrap}>
        <Icon name={icon} size={64} color={colors.gold.dim} />
      </View>
      <Title>{title}</Title>
      <Message>{message}</Message>
    </Container>
  );
}

const styles = StyleSheet.create({
  iconWrap: {
    alignItems: 'center',
  },
});
