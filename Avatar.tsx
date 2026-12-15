import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme/colors';
import { roleLabels } from '@/theme/colors';
import { User } from '@/types';

interface Props {
  user: User;
  size?: number;
  showRole?: boolean;
}

export function Avatar({ user, size = 40, showRole = false }: Props) {
  const inicial = user.name.charAt(0).toUpperCase();
  return (
    <View style={styles.row}>
      <View
        style={[
          styles.avatar,
          { width: size, height: size, borderRadius: size / 2, backgroundColor: user.avatarColor },
        ]}
      >
        <Text style={[styles.initial, { fontSize: size * 0.42 }]}>{inicial}</Text>
      </View>
      {showRole ? (
        <View style={styles.meta}>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.role}>{roleLabels[user.role]}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  avatar: { alignItems: 'center', justifyContent: 'center' },
  initial: { color: colors.white, fontWeight: '700' },
  meta: { marginLeft: 10 },
  name: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  role: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
