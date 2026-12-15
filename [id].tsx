import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable, Alert, Modal, TextInput } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { colors, riskColors, serviceTypeLabels, deviceTypeLabels } from '@/theme/colors';
import { useData } from '@/context/DataContext';
import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { EmptyState } from '@/components/ui/EmptyState';
import { formatFecha, formatHora, formatTiempoRelativo } from '@/lib/format';
import {
  ArrowLeft,
  MapPin,
  Clock,
  User,
  Building2,
  Camera,
  Bug,
  AlertTriangle,
  FlaskConical,
  ClipboardCheck,
  Play,
  CheckCircle2,
  FileText,
  PenLine,
} from 'lucide-react-native';
import { MonitoreoRegistro, Hallazgo, Tratamiento } from '@/types';

type Tab = 'resumen' | 'monitoreo' | 'hallazgos' | 'tratamientos';

export default function ServicioDetalleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const { servicios, dispositivos, monitoreos, hallazgos, tratamientos, iniciarServicio, cerrarServicio } = useData();
  const [tab, setTab] = useState<Tab>('resumen');
  const [modalCierre, setModalCierre] = useState(false);
  const [resumen, setResumen] = useState('');

  const servicio = servicios.find((s) => s.id === id);

  if (!servicio) {
    return (
      <View style={styles.container}>
        <View style={styles.headerBar}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={20} color={colors.textPrimary} />
          </Pressable>
        </View>
        <EmptyState titulo="Servicio no encontrado" descripcion="Es posible que el servicio haya sido eliminado." />
      </View>
    );
  }

  const monitoreosServ = monitoreos.filter((m) => m.servicioId === servicio.id);
  const hallazgosServ = hallazgos.filter((h) => h.servicioId === servicio.id);
  const tratamientosServ = tratamientos.filter((t) => t.servicioId === servicio.id);
  const dispositivosArea = dispositivos.filter(
    (d) => d.clienteId === servicio.clienteId && d.areaId === servicio.areaId
  );

  const puedeEjecutar = user?.role === 'tecnico' || user?.role === 'supervisor' || user?.role === 'administrador';
  const enProceso = servicio.estado === 'en_proceso';
  const completado = servicio.estado === 'completado';

  const tabs: { id: Tab; label: string; count?: number }[] = [
    { id: 'resumen', label: 'Resumen' },
    { id: 'monitoreo', label: 'Monitoreo', count: monitoreosServ.length },
    { id: 'hallazgos', label: 'Hallazgos', count: hallazgosServ.length },
    { id: 'tratamientos', label: 'Tratamientos', count: tratamientosServ.length },
  ];

  const handleCerrar = () => {
    cerrarServicio(servicio.id, resumen || 'Servicio cerrado.');
    setModalCierre(false);
    setResumen('');
    Alert.alert('Servicio cerrado', 'El servicio se completó correctamente.');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerBar}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={20} color={colors.textPrimary} />
        </Pressable>
        <View style={{ flex: 1, alignItems: 'center', marginRight: 40 }}>
          <Text style={styles.headerFolio}>{servicio.folio}</Text>
          <Text style={styles.headerType}>{serviceTypeLabels[servicio.tipo]}</Text>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        {/* Estado + prioridad */}
        <View style={styles.statusRow}>
          <StatusBadge status={servicio.estado} />
          <Badge label={riskColors[servicio.prioridad].label} bg={riskColors[servicio.prioridad].bg} color={riskColors[servicio.prioridad].text} />
        </View>

        {/* Cliente y ubicación */}
        <Card style={{ marginTop: 10 }}>
          <Text style={styles.clienteNombre}>{servicio.clienteNombre}</Text>
          <View style={styles.infoRow}>
            <Building2 size={15} color={colors.textMuted} />
            <Text style={styles.infoText}>{servicio.plantaNombre} · {servicio.edificioNombre}</Text>
          </View>
          <View style={styles.infoRow}>
            <MapPin size={15} color={colors.textMuted} />
            <Text style={styles.infoText}>{servicio.areaNombre}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoGrid}>
            <InfoCell icon={<CalendarIcon />} label="Fecha" value={formatFecha(servicio.fecha)} />
            <InfoCell icon={<Clock size={14} color={colors.textMuted} />} label="Hora" value={servicio.horaProgramada} />
            <InfoCell icon={<User size={14} color={colors.textMuted} />} label="Técnico" value={servicio.tecnicoNombre} />
          </View>
          {servicio.inicioReal ? (
            <View style={styles.tiemposRow}>
              <Text style={styles.tiempoLabel}>Inició: {formatHora(servicio.inicioReal)}</Text>
              {servicio.cierreReal ? <Text style={styles.tiempoLabel}>Cerró: {formatHora(servicio.cierreReal)}</Text> : null}
            </View>
          ) : null}
        </Card>

        {/* Acciones */}
        {puedeEjecutar && !completado ? (
          <View style={styles.accionesRow}>
            {!enProceso ? (
              <Button label="Iniciar servicio" icon={<Play size={18} color={colors.white} />} onPress={() => iniciarServicio(servicio.id)} fullWidth />
            ) : (
              <Button label="Cerrar servicio" variant="secondary" icon={<CheckCircle2 size={18} color={colors.textPrimary} />} onPress={() => setModalCierre(true)} fullWidth />
            )}
          </View>
        ) : null}

        {completado && servicio.resumen ? (
          <Card style={{ marginTop: 12 }}>
            <View style={styles.sectionRow}>
              <FileText size={15} color={colors.secondary[600]} />
              <Text style={styles.sectionTitle}>Resumen de cierre</Text>
            </View>
            <Text style={styles.resumenText}>{servicio.resumen}</Text>
          </Card>
        ) : null}

        {/* Tabs */}
        <View style={styles.tabsRow}>
          {tabs.map((t) => (
            <Pressable
              key={t.id}
              onPress={() => setTab(t.id)}
              style={[styles.tab, tab === t.id ? styles.tabActive : null]}
            >
              <Text style={[styles.tabText, tab === t.id ? styles.tabTextActive : null]}>
                {t.label}
                {t.count !== undefined ? ` (${t.count})` : ''}
              </Text>
            </Pressable>
          ))}
        </View>

        {tab === 'resumen' ? (
          <ResumenTab
            dispositivosArea={dispositivosArea}
            monitoreosServ={monitoreosServ}
            hallazgosServ={hallazgosServ}
            tratamientosServ={tratamientosServ}
          />
        ) : null}
        {tab === 'monitoreo' ? <MonitoreoTab registros={monitoreosServ} puedeEjecutar={puedeEjecutar && enProceso} /> : null}
        {tab === 'hallazgos' ? <HallazgosTab hallazgos={hallazgosServ} /> : null}
        {tab === 'tratamientos' ? <TratamientosTab tratamientos={tratamientosServ} /> : null}
      </ScrollView>

      {/* Modal cierre */}
      <Modal visible={modalCierre} animationType="slide" transparent onRequestClose={() => setModalCierre(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <PenLine size={18} color={colors.primary[600]} />
              <Text style={styles.modalTitle}>Cerrar servicio</Text>
            </View>
            <Text style={styles.modalDesc}>Registra un resumen de las actividades realizadas. Una vez cerrado, el servicio conservará trazabilidad.</Text>
            <View style={styles.textareaWrap}>
              <TextInput multiline placeholder="Observaciones finales del servicio..." placeholderTextColor={colors.textMuted} style={styles.textarea} value={resumen} onChangeText={setResumen} />
            </View>
            <View style={styles.modalAcciones}>
              <Button label="Cancelar" variant="ghost" onPress={() => setModalCierre(false)} />
              <Button label="Confirmar cierre" icon={<CheckCircle2 size={18} color={colors.white} />} onPress={handleCerrar} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function CalendarIcon() {
  return <Clock size={14} color={colors.textMuted} />;
}

function InfoCell({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <View style={styles.infoCell}>
      <View style={styles.infoCellIcon}>{icon}</View>
      <View>
        <Text style={styles.infoCellLabel}>{label}</Text>
        <Text style={styles.infoCellValue}>{value}</Text>
      </View>
    </View>
  );
}

function ResumenTab({ dispositivosArea, monitoreosServ, hallazgosServ, tratamientosServ }: {
  dispositivosArea: any[];
  monitoreosServ: MonitoreoRegistro[];
  hallazgosServ: Hallazgo[];
  tratamientosServ: Tratamiento[];
}) {
  return (
    <View style={{ marginTop: 12 }}>
      <Card>
        <View style={styles.sectionRow}>
          <Bug size={15} color={colors.primary[600]} />
          <Text style={styles.sectionTitle}>Dispositivos del área ({dispositivosArea.length})</Text>
        </View>
        {dispositivosArea.length === 0 ? (
          <Text style={styles.empty}>Sin dispositivos asignados al área.</Text>
        ) : (
          dispositivosArea.map((d) => (
            <View key={d.id} style={styles.dispRow}>
              <View style={styles.dispIcon}>
                <Bug size={14} color={colors.primary[600]} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.dispCodigo}>{d.codigo}</Text>
                <Text style={styles.dispTipo}>{deviceTypeLabels[d.tipo]} · {d.ubicacion}</Text>
              </View>
              <Badge label={d.estado.replace('_', ' ')} bg={colors.surfaceAlt} color={colors.textSecondary} />
            </View>
          ))
        )}
      </Card>

      <View style={styles.miniStats}>
        <MiniStat label="Monitoreos" value={monitoreosServ.length} icon={<ClipboardCheck size={16} color={colors.primary[600]} />} />
        <MiniStat label="Hallazgos" value={hallazgosServ.length} icon={<AlertTriangle size={16} color={colors.error} />} />
        <MiniStat label="Tratam." value={tratamientosServ.length} icon={<FlaskConical size={16} color={colors.accent[600]} />} />
      </View>
    </View>
  );
}

function MiniStat({ label, value, icon }: { label: string; value: number; icon: React.ReactNode }) {
  return (
    <View style={styles.miniStat}>
      {icon}
      <Text style={styles.miniValue}>{value}</Text>
      <Text style={styles.miniLabel}>{label}</Text>
    </View>
  );
}

function MonitoreoTab({ registros, puedeEjecutar }: { registros: MonitoreoRegistro[]; puedeEjecutar: boolean }) {
  return (
    <View style={{ marginTop: 12 }}>
      {puedeEjecutar ? (
        <Card style={{ marginBottom: 10 }}>
          <View style={styles.sectionRow}>
            <Camera size={15} color={colors.primary[600]} />
            <Text style={styles.sectionTitle}>Registrar monitoreo</Text>
          </View>
          <Text style={styles.empty}>Próximamente: captura de monitoreo por dispositivo con evidencia fotográfica.</Text>
        </Card>
      ) : null}
      {registros.length === 0 ? (
        <Card>
          <EmptyState titulo="Sin registros de monitoreo" descripcion="Los registros aparecerán aquí conforme se capturen." icon={<Bug size={28} color={colors.textMuted} />} />
        </Card>
      ) : (
        registros.map((m) => (
          <Card key={m.id} style={{ marginBottom: 10 }}>
            <View style={styles.rowBetween}>
              <Text style={styles.regFolio}>{m.dispositivoCodigo}</Text>
              <Badge label={m.estado.replace('_', ' ')} bg={colors.surfaceAlt} color={colors.textSecondary} />
            </View>
            <View style={styles.infoRow}>
              <Clock size={13} color={colors.textMuted} />
              <Text style={styles.infoTextSmall}>{formatHora(m.fecha)} · {formatTiempoRelativo(m.fecha)}</Text>
            </View>
            <View style={styles.infoRow}>
              <User size={13} color={colors.textMuted} />
              <Text style={styles.infoTextSmall}>{m.tecnicoNombre}</Text>
            </View>
            <View style={styles.chipRow}>
              <Badge label={m.actividadDetectada ? `Actividad ${m.nivelActividad}` : 'Sin actividad'} bg={m.actividadDetectada ? colors.accent[50] : colors.secondary[50]} color={m.actividadDetectada ? colors.accent[700] : colors.secondary[700]} />
            </View>
            {m.observaciones ? <Text style={styles.regObs}>Obs: {m.observaciones}</Text> : null}
            {m.accionRealizada ? <Text style={styles.regAccion}>Acción: {m.accionRealizada}</Text> : null}
          </Card>
        ))
      )}
    </View>
  );
}

function HallazgosTab({ hallazgos }: { hallazgos: Hallazgo[] }) {
  return (
    <View style={{ marginTop: 12 }}>
      {hallazgos.length === 0 ? (
        <Card>
          <EmptyState titulo="Sin hallazgos" descripcion="No se han registrado hallazgos para este servicio." icon={<AlertTriangle size={28} color={colors.textMuted} />} />
        </Card>
      ) : (
        hallazgos.map((h) => {
          const r = riskColors[h.clasificacionRiesgo];
          return (
            <Card key={h.id} style={{ marginBottom: 10 }}>
              <View style={styles.rowBetween}>
                <Badge label={r.label} bg={r.bg} color={r.text} />
                <Badge label={h.estado} bg={colors.surfaceAlt} color={colors.textSecondary} />
              </View>
              <Text style={styles.hallazgoTitulo}>{h.titulo}</Text>
              <Text style={styles.hallazgoDesc}>{h.descripcion}</Text>
              <View style={styles.infoRow}>
                <MapPin size={13} color={colors.textMuted} />
                <Text style={styles.infoTextSmall}>{h.areaNombre}</Text>
              </View>
              {h.recomendaciones ? <Text style={styles.regObs}>Recomendación: {h.recomendaciones}</Text> : null}
              {h.accionCorrectiva ? <Text style={styles.regAccion}>Acción: {h.accionCorrectiva}</Text> : null}
              {h.fechaCompromiso ? <Text style={styles.regMeta}>Compromiso: {formatFecha(h.fechaCompromiso)}</Text> : null}
            </Card>
          );
        })
      )}
    </View>
  );
}

function TratamientosTab({ tratamientos }: { tratamientos: Tratamiento[] }) {
  return (
    <View style={{ marginTop: 12 }}>
      {tratamientos.length === 0 ? (
        <Card>
          <EmptyState titulo="Sin tratamientos" descripcion="No se han registrado tratamientos para este servicio." icon={<FlaskConical size={28} color={colors.textMuted} />} />
        </Card>
      ) : (
        tratamientos.map((t) => (
          <Card key={t.id} style={{ marginBottom: 10 }}>
            <Text style={styles.tratTitulo}>{t.tipoTratamiento}</Text>
            <Text style={styles.tratProducto}>{t.producto} · {t.ingredienteActivo}</Text>
            <View style={styles.tratGrid}>
              <TratCell label="Método" value={t.metodoAplicacion} />
              <TratCell label="Dosis" value={t.dosis} />
              <TratCell label="Cantidad" value={t.cantidadUtilizada} />
              <TratCell label="Área" value={t.areaTratada} />
              {t.lote ? <TratCell label="Lote" value={t.lote} /> : null}
            </View>
            {t.medidasSeguridad ? <Text style={styles.regObs}>Seguridad: {t.medidasSeguridad}</Text> : null}
            {t.observaciones ? <Text style={styles.regAccion}>Obs: {t.observaciones}</Text> : null}
          </Card>
        ))
      )}
    </View>
  );
}

function TratCell({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.tratCell}>
      <Text style={styles.tratCellLabel}>{label}</Text>
      <Text style={styles.tratCellValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  headerBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 12, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  backBtn: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  headerFolio: { fontSize: 16, fontWeight: '800', color: colors.textPrimary },
  headerType: { fontSize: 12, color: colors.textSecondary, marginTop: 1 },
  scroll: { flex: 1 },
  statusRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  clienteNombre: { fontSize: 18, fontWeight: '800', color: colors.textPrimary, marginBottom: 10 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 },
  infoText: { fontSize: 13, color: colors.textSecondary },
  infoTextSmall: { fontSize: 12, color: colors.textSecondary },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 12 },
  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  infoCell: { flexDirection: 'row', alignItems: 'center', gap: 8, minWidth: '45%' },
  infoCellIcon: { width: 28, height: 28, borderRadius: 8, backgroundColor: colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
  infoCellLabel: { fontSize: 11, color: colors.textMuted },
  infoCellValue: { fontSize: 13, fontWeight: '600', color: colors.textPrimary, marginTop: 2 },
  tiemposRow: { flexDirection: 'row', gap: 16, marginTop: 12 },
  tiempoLabel: { fontSize: 12, color: colors.secondary[700], fontWeight: '600' },
  accionesRow: { marginTop: 14 },
  sectionRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
  resumenText: { fontSize: 13, color: colors.textSecondary, lineHeight: 20 },
  tabsRow: { flexDirection: 'row', marginTop: 18, backgroundColor: colors.surfaceAlt, borderRadius: 12, padding: 4 },
  tab: { flex: 1, paddingVertical: 9, alignItems: 'center', borderRadius: 9 },
  tabActive: { backgroundColor: colors.surface, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, elevation: 1 },
  tabText: { fontSize: 12, fontWeight: '600', color: colors.textSecondary },
  tabTextActive: { color: colors.primary[700] },
  empty: { fontSize: 13, color: colors.textMuted, lineHeight: 19 },
  dispRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, borderTopWidth: 1, borderTopColor: colors.border },
  dispIcon: { width: 32, height: 32, borderRadius: 8, backgroundColor: colors.primary[50], alignItems: 'center', justifyContent: 'center' },
  dispCodigo: { fontSize: 13, fontWeight: '700', color: colors.textPrimary },
  dispTipo: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  miniStats: { flexDirection: 'row', gap: 8, marginTop: 12 },
  miniStat: { flex: 1, backgroundColor: colors.surface, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  miniValue: { fontSize: 22, fontWeight: '800', color: colors.textPrimary, marginTop: 6 },
  miniLabel: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  regFolio: { fontSize: 14, fontWeight: '700', color: colors.primary[700] },
  chipRow: { flexDirection: 'row', gap: 8, marginTop: 8, flexWrap: 'wrap' },
  regObs: { fontSize: 12, color: colors.textSecondary, marginTop: 8, lineHeight: 17 },
  regAccion: { fontSize: 12, color: colors.primary[700], marginTop: 4, lineHeight: 17 },
  regMeta: { fontSize: 11, color: colors.textMuted, marginTop: 6 },
  hallazgoTitulo: { fontSize: 14, fontWeight: '700', color: colors.textPrimary, marginTop: 8 },
  hallazgoDesc: { fontSize: 12, color: colors.textSecondary, marginTop: 4, lineHeight: 17 },
  tratTitulo: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
  tratProducto: { fontSize: 12, color: colors.textSecondary, marginTop: 2, marginBottom: 10 },
  tratGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  tratCell: { minWidth: '45%' },
  tratCellLabel: { fontSize: 10, color: colors.textMuted, textTransform: 'uppercase' },
  tratCellValue: { fontSize: 13, fontWeight: '600', color: colors.textPrimary, marginTop: 2 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: colors.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 22, paddingBottom: 30 },
  modalHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  modalTitle: { fontSize: 17, fontWeight: '700', color: colors.textPrimary },
  modalDesc: { fontSize: 13, color: colors.textSecondary, lineHeight: 19, marginBottom: 16 },
  textareaWrap: { borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.surface, minHeight: 100 },
  textarea: { flex: 1, padding: 12, fontSize: 14, color: colors.textPrimary, minHeight: 100, textAlignVertical: 'top' },
  modalAcciones: { flexDirection: 'row', gap: 10, marginTop: 16 },
});
