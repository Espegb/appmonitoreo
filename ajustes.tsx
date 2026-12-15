import React from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, roleLabels } from '@/theme/colors';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { AppHeader } from '@/components/ui/AppHeader';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { supabaseDisponible } from '@/lib/supabase';
import {
  LogOut,
  ShieldCheck,
  UserCog,
  Database,
  Info,
  Wifi,
  ChevronRight,
  Bell,
} from 'lucide-react-native';
import { UserRole } from '@/types';

export default function AjustesScreen() {
  const router = useRouter();
  const { user, signOut, cambiarRolDemo } = useAuth();
  const { servicios, dispositivos, hallazgos } = useData();

  if (!user) return null;

  const roles: UserRole[] = ['administrador', 'supervisor', 'tecnico', 'consulta'];

  const cerrarSesion = () => {
    Alert.alert('Cerrar sesión', '¿Seguro que deseas salir?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Salir',
        style: 'destructive',
        onPress: async () => {
          await signOut();
          router.replace('/login');
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <AppHeader title="Ajustes" subtitle="Perfil y configuración" />
      <ScrollView style={styles.scroll} contentContainerStyle={{ padding: 16, paddingBottom: 30 }}>
        {/* Perfil */}
        <Card>
          <View style={styles.perfilRow}>
            <Avatar user={user} size={56} />
            <View style={{ flex: 1 }}>
              <Text style={styles.perfilNombre}>{user.name}</Text>
              <Text style={styles.perfilEmail}>{user.email}</Text>
            </View>
          </View>
          <View style={styles.perfilBadgeRow}>
            <Badge label={roleLabels[user.role]} bg={colors.primary[50]} color={colors.primary[700]} />
            <Badge label={supabaseDisponible ? 'DB conectada' : 'Modo demo'} bg={supabaseDisponible ? colors.secondary[50] : colors.accent[50]} color={supabaseDisponible ? colors.secondary[700] : colors.accent[700]} />
          </View>
        </Card>

        {/* Cambio de rol (demo) */}
        {!supabaseDisponible ? (
          <Card style={{ marginTop: 12 }}>
            <View style={styles.sectionRow}>
              <UserCog size={16} color={colors.primary[600]} />
              <Text style={styles.sectionTitle}>Rol (demo)</Text>
            </View>
            <Text style={styles.sectionDesc}>Cambia de rol para previsualizar permisos.</Text>
            <View style={styles.rolGrid}>
              {roles.map((r) => (
                <Pressable
                  key={r}
                  onPress={() => cambiarRolDemo(r)}
                  style={[styles.rolChip, user.role === r ? styles.rolChipActive : null]}
                >
                  <Text style={[styles.rolText, user.role === r ? styles.rolTextActive : null]}>
                    {roleLabels[r]}
                  </Text>
                </Pressable>
              ))}
            </View>
          </Card>
        ) : null}

        {/* Datos */}
        <Card style={{ marginTop: 12 }}>
          <View style={styles.sectionRow}>
            <Database size={16} color={colors.primary[600]} />
            <Text style={styles.sectionTitle}>Datos del sistema</Text>
          </View>
          <StatRow label="Servicios" value={servicios.length} />
          <StatRow label="Dispositivos" value={dispositivos.length} />
          <StatRow label="Hallazgos" value={hallazgos.length} />
        </Card>

        {/* Sistema */}
        <Card style={{ marginTop: 12 }}>
          <RowItem icon={<Wifi size={18} color={colors.textSecondary} />} label="Sincronización" value="En línea" />
          <RowItem icon={<Bell size={18} color={colors.textSecondary} />} label="Notificaciones" value="Activas" />
          <RowItem icon={<ShieldCheck size={18} color={colors.textSecondary} />} label="Versión" value="1.0.0" />
          <RowItem icon={<Info size={18} color={colors.textSecondary} />} label="Acerca de IN-TRACE" />
        </Card>

        <View style={{ marginTop: 18 }}>
          <Button label="Cerrar sesión" variant="danger" onPress={cerrarSesion} icon={<LogOut size={18} color={colors.white} />} fullWidth />
        </View>
      </ScrollView>
    </View>
  );
}

function StatRow({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.statRow}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

function RowItem({ icon, label, value }: { icon: React.ReactNode; label: string; value?: string }) {
  return (
    <Pressable style={styles.rowItem}>
      <View style={styles.rowLeft}>
        {icon}
        <Text style={styles.rowLabel}>{label}</Text>
      </View>
      <View style={styles.rowRight}>
        {value ? <Text style={styles.rowValue}>{value}</Text> : null}
        <ChevronRight size={16} color={colors.textMuted} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  perfilRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  perfilNombre: { fontSize: 17, fontWeight: '700', color: colors.textPrimary },
  perfilEmail: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
  perfilBadgeRow: { flexDirection: 'row', gap: 8, marginTop: 14, flexWrap: 'wrap' },
  sectionRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
  sectionDesc: { fontSize: 12, color: colors.textSecondary, marginTop: 6, marginBottom: 10 },
  rolGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  rolChip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.border },
  rolChipActive: { backgroundColor: colors.primary[600], borderColor: colors.primary[600] },
  rolText: { fontSize: 12, fontWeight: '600', color: colors.textSecondary },
  rolTextActive: { color: colors.white },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border },
  statLabel: { fontSize: 13, color: colors.textSecondary },
  statValue: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  rowItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  rowLabel: { fontSize: 14, color: colors.textPrimary },
  rowRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  rowValue: { fontSize: 13, color: colors.textMuted },
});
