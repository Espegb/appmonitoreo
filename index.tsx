import React, { useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, RefreshControl, Pressable } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { colors, riskColors } from '@/theme/colors';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { Card } from '@/components/ui/Card';
import { AppHeader } from '@/components/ui/AppHeader';
import { Avatar } from '@/components/ui/Avatar';
import { SyncIndicator } from '@/components/ui/SyncIndicator';
import { ServiceCard } from '@/components/ServiceCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { esHoy, formatTiempoRelativo } from '@/lib/format';
import {
  ClipboardList,
  Clock,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Activity,
  Bell,
  ChevronRight,
} from 'lucide-react-native';
import { Alerta, Servicio } from '@/types';

export default function DashboardScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { servicios, alertas, actividades } = useData();

  const [refreshing] = React.useState(false);

  useEffect(() => {
    if (!user) router.replace('/login');
  }, [user]);

  useFocusEffect(
    React.useCallback(() => {
      // refresca datos al enfocar (en el futuro: recarga desde Supabase)
    }, [])
  );

  if (!user) {
    return (
      <View style={styles.center}>
        <Text style={styles.noUser}>No hay sesión activa.</Text>
      </View>
    );
  }

  const serviciosHoy = servicios.filter((s) => esHoy(s.fecha));
  const programados = serviciosHoy.filter((s) => s.estado === 'programado' || s.estado === 'pendiente').length;
  const enProceso = serviciosHoy.filter((s) => s.estado === 'en_proceso').length;
  const completados = serviciosHoy.filter((s) => s.estado === 'completado').length;
  const alertasCrit = alertas.filter((a) => a.nivel === 'critico' || a.nivel === 'alto').length;

  const stats = [
    { id: 'prog', label: 'Programados', value: programados, icon: ClipboardList, color: colors.primary[600], bg: colors.primary[50] },
    { id: 'proc', label: 'En proceso', value: enProceso, icon: Clock, color: '#2563EB', bg: '#DBEAFE' },
    { id: 'comp', label: 'Completados', value: completados, icon: CheckCircle2, color: colors.secondary[600], bg: colors.secondary[50] },
    { id: 'alert', label: 'Alertas', value: alertasCrit, icon: AlertTriangle, color: colors.error, bg: '#FEE2E2' },
  ];

  const proximosServicios = serviciosHoy
    .filter((s) => s.estado !== 'completado' && s.estado !== 'cancelado')
    .sort((a, b) => a.horaProgramada.localeCompare(b.horaProgramada))
    .slice(0, 4);

  return (
    <View style={styles.container}>
      <AppHeader
        title="IN-TRACE"
        subtitle={new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
        right={
          <View style={styles.headerRight}>
            <SyncIndicator pendientes={0} />
            <Pressable onPress={() => router.push('/ajustes')}>
              <Avatar user={user} size={36} />
            </Pressable>
          </View>
        }
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ padding: 16, paddingBottom: 30 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => {}} tintColor={colors.primary[600]} />}
      >
        <View style={styles.greeting}>
          <Text style={styles.hola}>Hola, {user.name.split(' ')[0]}</Text>
          <Text style={styles.greetingSub}>Estos son tus servicios de hoy.</Text>
        </View>

        <View style={styles.statsGrid}>
          {stats.map((st) => (
            <View key={st.id} style={styles.statCell}>
              <View style={[styles.statIcon, { backgroundColor: st.bg }]}>
                <st.icon size={18} color={st.color} />
              </View>
              <Text style={styles.statValue}>{st.value}</Text>
              <Text style={styles.statLabel}>{st.label}</Text>
            </View>
          ))}
        </View>

        {/* Productividad */}
        <Card style={{ marginTop: 4 }}>
          <View style={styles.rowBetween}>
            <View style={styles.row}>
              <TrendingUp size={18} color={colors.primary[600]} />
              <Text style={styles.cardTitle}>Productividad de hoy</Text>
            </View>
            <Text style={styles.pct}>{serviciosHoy.length ? Math.round((completados / serviciosHoy.length) * 100) : 0}%</Text>
          </View>
          <View style={styles.barBg}>
            <View
              style={[
                styles.barFill,
                {
                  width: `${serviciosHoy.length ? Math.round((completados / serviciosHoy.length) * 100) : 0}%`,
                },
              ]}
            />
          </View>
          <Text style={styles.barCaption}>{completados} de {serviciosHoy.length} servicios completados</Text>
        </Card>

        {/* Alertas */}
        <SectionTitle icon={<Bell size={16} color={colors.textSecondary} />} title="Alertas" />
        {alertas.length === 0 ? (
          <Card><EmptyState titulo="Sin alertas" descripcion="No hay alertas activas." /></Card>
        ) : (
          alertas.slice(0, 3).map((a) => <AlertaItem key={a.id} alerta={a} />)
        )}

        {/* Próximos servicios */}
        <SectionTitle icon={<ClipboardList size={16} color={colors.textSecondary} />} title="Próximos servicios de hoy" />
        {proximosServicios.length === 0 ? (
          <Card>
            <EmptyState titulo="No hay servicios pendientes" descripcion="Has completado todos los servicios del día." icon={<CheckCircle2 size={28} color={colors.secondary[500]} />} />
          </Card>
        ) : (
          proximosServicios.map((s) => (
            <ServiceCard key={s.id} servicio={s} onPress={(srv) => router.push(`/servicio/${srv.id}`)} />
          ))
        )}

        {/* Actividad reciente */}
        <SectionTitle icon={<Activity size={16} color={colors.textSecondary} />} title="Actividad reciente" />
        <Card padding={12}>
          {actividades.slice(0, 5).map((act, idx) => (
            <View key={act.id} style={[styles.actRow, idx < 4 ? styles.actBorder : null]}>
              <View style={[styles.actDot, { backgroundColor: actividadColor(act.tipo) }]} />
              <View style={{ flex: 1 }}>
                <Text style={styles.actDesc} numberOfLines={1}>{act.descripcion}</Text>
                <Text style={styles.actMeta}>{act.servicioFolio} · {formatTiempoRelativo(act.fecha)}</Text>
              </View>
            </View>
          ))}
        </Card>
      </ScrollView>
    </View>
  );
}

function actividadColor(tipo: string): string {
  switch (tipo) {
    case 'monitoreo': return colors.primary[500];
    case 'inspeccion': return '#2563EB';
    case 'tratamiento': return colors.accent[500];
    case 'hallazgo': return colors.error;
    case 'cierre': return colors.secondary[600];
    default: return colors.textMuted;
  }
}

function AlertaItem({ alerta }: { alerta: Alerta }) {
  const r = riskColors[alerta.nivel];
  return (
    <Card style={{ marginBottom: 10 }}>
      <View style={styles.rowBetween}>
        <View style={[styles.alertIcon, { backgroundColor: r.bg }]}>
          <AlertTriangle size={16} color={r.text} />
        </View>
        <Badge label={r.label} bg={r.bg} color={r.text} />
      </View>
      <Text style={styles.alertTitle}>{alerta.titulo}</Text>
      <Text style={styles.alertDesc}>{alerta.descripcion}</Text>
    </Card>
  );
}

function SectionTitle({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <View style={styles.sectionTitle}>
      {icon}
      <Text style={styles.sectionText}>{title}</Text>
    </View>
  );
}

function Badge({ label, bg, color }: { label: string; bg: string; color: string }) {
  return (
    <View style={[{ paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999, backgroundColor: bg }]}>
      <Text style={{ fontSize: 11, fontWeight: '700', color }}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  noUser: { fontSize: 15, color: colors.textSecondary },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  greeting: { marginTop: 4, marginBottom: 14 },
  hola: { fontSize: 22, fontWeight: '800', color: colors.textPrimary },
  greetingSub: { fontSize: 14, color: colors.textSecondary, marginTop: 2 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  statCell: { flex: 1, minWidth: '46%', backgroundColor: colors.surface, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: colors.border },
  statIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  statValue: { fontSize: 26, fontWeight: '800', color: colors.textPrimary },
  statLabel: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  row: { flexDirection: 'row', alignItems: 'center' },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardTitle: { fontSize: 14, fontWeight: '700', color: colors.textPrimary, marginLeft: 8 },
  pct: { fontSize: 18, fontWeight: '800', color: colors.primary[600] },
  barBg: { height: 8, borderRadius: 4, backgroundColor: colors.surfaceAlt, marginTop: 12 },
  barFill: { height: 8, borderRadius: 4, backgroundColor: colors.secondary[500] },
  barCaption: { fontSize: 12, color: colors.textSecondary, marginTop: 8 },
  sectionTitle: { flexDirection: 'row', alignItems: 'center', marginTop: 22, marginBottom: 10 },
  sectionText: { fontSize: 14, fontWeight: '700', color: colors.textPrimary, marginLeft: 6 },
  alertIcon: { width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  alertTitle: { fontSize: 14, fontWeight: '700', color: colors.textPrimary, marginTop: 8 },
  alertDesc: { fontSize: 12, color: colors.textSecondary, marginTop: 4, lineHeight: 17 },
  actRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 4 },
  actBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  actDot: { width: 8, height: 8, borderRadius: 4, marginRight: 10 },
  actDesc: { fontSize: 13, fontWeight: '600', color: colors.textPrimary },
  actMeta: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
});
