import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { colors, riskColors, serviceTypeLabels } from '@/theme/colors';
import { ServiceStatus, Servicio } from '@/types';
import { StatusBadge } from './ui/StatusBadge';
import { Badge } from './ui/Badge';
import { Clock, MapPin, Building2 } from 'lucide-react-native';

interface Props {
  servicio: Servicio;
  onPress?: (s: Servicio) => void;
}

export function ServiceCard({ servicio, onPress }: Props) {
  const riesgo = riskColors[servicio.prioridad];
  return (
    <Pressable
      onPress={() => onPress?.(servicio)}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.92 }]}
    >
      <View style={styles.top}>
        <View style={styles.folioWrap}>
          <Text style={styles.folio}>{servicio.folio}</Text>
          <Badge label={serviceTypeLabels[servicio.tipo]} bg={colors.surfaceAlt} color={colors.textSecondary} />
        </View>
        <StatusBadge status={servicio.estado as ServiceStatus} />
      </View>

      <Text style={styles.cliente} numberOfLines={1}>
        {servicio.clienteNombre}
      </Text>
      <Text style={styles.ubicacion} numberOfLines={1}>
        {servicio.plantaNombre} · {servicio.edificioNombre}
      </Text>
      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <MapPin size={13} color={colors.textMuted} />
          <Text style={styles.metaText}>{servicio.areaNombre}</Text>
        </View>
        <View style={styles.metaItem}>
          <Clock size={13} color={colors.textMuted} />
          <Text style={styles.metaText}>{servicio.horaProgramada}</Text>
        </View>
        <Badge label={riesgo.label} bg={riesgo.bg} color={riesgo.text} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
  },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  folioWrap: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  folio: { fontSize: 13, fontWeight: '800', color: colors.primary[700], letterSpacing: 0.3 },
  cliente: { fontSize: 15, fontWeight: '700', color: colors.textPrimary, marginBottom: 2 },
  ubicacion: { fontSize: 13, color: colors.textSecondary, marginBottom: 10 },
  metaRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10 },
  metaItem: { flexDirection: 'row', alignItems: 'center' },
  metaText: { fontSize: 12, color: colors.textMuted, marginLeft: 4 },
});
