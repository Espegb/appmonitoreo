import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, serviceStatusColors } from '@/theme/colors';
import { useData } from '@/context/DataContext';
import { useAuth } from '@/context/AuthContext';
import { AppHeader } from '@/components/ui/AppHeader';
import { ServiceCard } from '@/components/ServiceCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { esHoy, formatFechaCorta } from '@/lib/format';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react-native';
import { ServiceStatus, Servicio } from '@/types';

type Filtro = 'todos' | 'hoy' | 'programado' | 'en_proceso' | 'completado';

const filtros: { id: Filtro; label: string }[] = [
  { id: 'hoy', label: 'Hoy' },
  { id: 'todos', label: 'Todos' },
  { id: 'programado', label: 'Programados' },
  { id: 'en_proceso', label: 'En proceso' },
  { id: 'completado', label: 'Completados' },
];

export default function AgendaScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { servicios } = useData();
  const [filtro, setFiltro] = useState<Filtro>('hoy');
  const [offsetDias, setOffsetDias] = useState(0);

  const fechaReferencia = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + offsetDias);
    return d;
  }, [offsetDias]);

  const filtrados = useMemo(() => {
    let lista = servicios;
    if (filtro === 'hoy') {
      const target = fechaReferencia.toISOString().slice(0, 10);
      lista = servicios.filter((s) => s.fecha === target);
    } else if (filtro !== 'todos') {
      lista = servicios.filter((s) => s.estado === filtro);
    }
    return [...lista].sort((a, b) => (a.fecha + a.horaProgramada).localeCompare(b.fecha + b.horaProgramada));
  }, [servicios, filtro, fechaReferencia]);

  const cuentaPorEstado = (estado: ServiceStatus) =>
    servicios.filter((s) => s.estado === estado).length;

  return (
    <View style={styles.container}>
      <AppHeader title="Agenda" subtitle="Servicios asignados" />

      <ScrollView style={styles.scroll} contentContainerStyle={{ padding: 16, paddingBottom: 30 }}>
        {/* Navegación de día */}
        {filtro === 'hoy' ? (
          <View style={styles.dayNav}>
            <Pressable onPress={() => setOffsetDias((d) => d - 1)} style={styles.dayBtn}>
              <ChevronLeft size={20} color={colors.textSecondary} />
            </Pressable>
            <View style={styles.dayCenter}>
              <Text style={styles.dayLabel}>
                {offsetDias === 0
                  ? 'Hoy'
                  : offsetDias === 1
                  ? 'Mañana'
                  : offsetDias === -1
                  ? 'Ayer'
                  : fechaReferencia.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'short' })}
              </Text>
              <Text style={styles.dayDate}>{fechaReferencia.toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' })}</Text>
            </View>
            <Pressable onPress={() => setOffsetDias((d) => d + 1)} style={styles.dayBtn}>
              <ChevronRight size={20} color={colors.textSecondary} />
            </Pressable>
          </View>
        ) : null}

        {/* Resumen por estado */}
        <View style={styles.summaryRow}>
          <SummaryChip label="Programados" value={cuentaPorEstado('programado') + cuentaPorEstado('pendiente')} color={serviceStatusColors.programado} />
          <SummaryChip label="En proceso" value={cuentaPorEstado('en_proceso')} color={serviceStatusColors.en_proceso} />
          <SummaryChip label="Completados" value={cuentaPorEstado('completado')} color={serviceStatusColors.completado} />
        </View>

        {/* Filtros */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtrosScroll} contentContainerStyle={{ paddingRight: 16 }}>
          {filtros.map((f) => (
            <Pressable
              key={f.id}
              onPress={() => setFiltro(f.id)}
              style={[styles.filtroChip, filtro === f.id ? styles.filtroActive : null]}
            >
              <Text style={[styles.filtroText, filtro === f.id ? styles.filtroTextActive : null]}>{f.label}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Lista */}
        <Text style={styles.countText}>{filtrados.length} servicio{filtrados.length !== 1 ? 's' : ''}</Text>

        {filtrados.length === 0 ? (
          <View style={{ marginTop: 20 }}>
            <EmptyState
              titulo="No hay servicios"
              descripcion={filtro === 'hoy' ? 'No hay servicios para esta fecha.' : 'No hay servicios en este estado.'}
              icon={<CalendarDays size={30} color={colors.textMuted} />}
            />
          </View>
        ) : (
          filtrados.map((s) => (
            <ServiceCard key={s.id} servicio={s} onPress={(srv: Servicio) => router.push(`/servicio/${srv.id}`)} />
          ))
        )}
      </ScrollView>
    </View>
  );
}

function SummaryChip({ label, value, color }: { label: string; value: number; color: { bg: string; text: string; dot: string } }) {
  return (
    <View style={[styles.summaryChip, { backgroundColor: color.bg }]}>
      <View style={[styles.summaryDot, { backgroundColor: color.dot }]} />
      <Text style={[styles.summaryValue, { color: color.text }]}>{value}</Text>
      <Text style={[styles.summaryLabel, { color: color.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  dayNav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: colors.surface, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: colors.border, marginBottom: 14 },
  dayBtn: { width: 40, height: 40, borderRadius: 10, backgroundColor: colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
  dayCenter: { alignItems: 'center' },
  dayLabel: { fontSize: 15, fontWeight: '700', color: colors.textPrimary, textTransform: 'capitalize' },
  dayDate: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  summaryRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  summaryChip: { flex: 1, borderRadius: 12, padding: 12, alignItems: 'center' },
  summaryDot: { width: 8, height: 8, borderRadius: 4, marginBottom: 6 },
  summaryValue: { fontSize: 20, fontWeight: '800' },
  summaryLabel: { fontSize: 11, fontWeight: '600', marginTop: 2, textAlign: 'center' },
  filtrosScroll: { marginBottom: 8, marginHorizontal: -16, paddingHorizontal: 16 },
  filtroChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, marginRight: 8 },
  filtroActive: { backgroundColor: colors.primary[600], borderColor: colors.primary[600] },
  filtroText: { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
  filtroTextActive: { color: colors.white },
  countText: { fontSize: 12, color: colors.textMuted, marginTop: 10, marginBottom: 8 },
});
