import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme/colors';
import { Wifi, WifiOff } from 'lucide-react-native';

export function SyncIndicator({ pendientes = 0 }: { pendientes?: number }) {
  const online = pendientes === 0;
  return (
    <View style={[styles.chip, { backgroundColor: online ? colors.secondary[50] : colors.accent[50] }]}>
      {online ? <Wifi size={13} color={colors.secondary[700]} /> : <WifiOff size={13} color={colors.accent[700]} />}
      <Text style={[styles.text, { color: online ? colors.secondary[700] : colors.accent[700] }]}>
        {online ? 'Sincronizado' : `${pendientes} pend.`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  text: { fontSize: 11, fontWeight: '700', marginLeft: 4 },
});
