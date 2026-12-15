import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { serviceStatusColors } from '@/theme/colors';
import { ServiceStatus } from '@/types';

interface Props {
  status: ServiceStatus;
}

export function StatusBadge({ status }: Props) {
  const c = serviceStatusColors[status] ?? serviceStatusColors.programado;
  return (
    <View style={[styles.badge, { backgroundColor: c.bg }]}>
      <View style={[styles.dot, { backgroundColor: c.dot }]} />
      <Text style={[styles.text, { color: c.text }]}>{c.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
  },
});
