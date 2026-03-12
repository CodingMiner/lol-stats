import React from 'react';
import {ScrollView, TouchableOpacity} from 'react-native';
import styled from 'styled-components/native';
import {colors, fonts, fontSize, radius, spacing} from '../theme';

const ROLES = ['Favorites', 'Fighter', 'Mage', 'Assassin', 'Tank', 'Support', 'Marksman'];

interface Props {
  selectedRole: string | null;
  onSelect: (role: string | null) => void;
}

const PillText = styled.Text<{active: boolean}>`
  color: ${({active}) => (active ? colors.white : colors.whiteDim)};
  font-family: '${({active}) => (active ? fonts.bold : fonts.regular)}';
  font-size: ${fontSize.sm}px;
`;

export default function RoleFilterBar({selectedRole, onSelect}: Props): React.JSX.Element {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        paddingHorizontal: spacing[4],
        paddingVertical: spacing[2],
      }}
      style={{marginTop: spacing[2], flexGrow: 0}}>
      {['All', ...ROLES].map(role => {
        const isAll = role === 'All';
        const active = isAll ? selectedRole === null : selectedRole === role;
        return (
          <TouchableOpacity
            key={role}
            activeOpacity={0.75}
            onPress={() => onSelect(isAll ? null : role)}
            style={{
              backgroundColor: active ? colors.gold.primary : colors.navy.mid,
              borderRadius: radius.pill,
              paddingVertical: spacing[2],
              paddingHorizontal: spacing[4],
              marginRight: spacing[2],
            }}>
            <PillText active={active}>{role}</PillText>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}
