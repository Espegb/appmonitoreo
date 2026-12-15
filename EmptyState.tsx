import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme/colors';

interface EmptyStateProps {
  titulo: string;
  descripcion?: string;
  icon?: React.ReactNode;
}

export function EmptyState({ titulo, descripcion, icon }: EmptyStateProps) {
  return (
    <View style={styles.wrap}>
      {icon ? <View style={styles.iconWrap}>{icon}</View> : null}
      <Text style={styles.titulo}>{titulo}</Text>
      {descripcion ? <Text style={styles.desc}>{descripcion}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center', paddingVertical: 40, paddingHorizontal: 24 },
  iconWrap: { marginBottom: 12 },
  titulo: { fontSize: 16, fontWeight: '700', color: colors.textPrimary, textAlign: 'center' },
  desc: { fontSize: 14, color: colors.textSecondary, marginTop: 6, textAlign: 'center', lineHeight: 20 },
});
