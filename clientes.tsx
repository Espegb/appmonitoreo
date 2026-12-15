import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable } from 'react-native';
import { colors } from '@/theme/colors';
import { AppHeader } from '@/components/ui/AppHeader';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { clientesPrueba, plantasPrueba, edificiosPrueba, areasPrueba } from '@/data/mockData';
import { Building2, MapPin, Layers, ChevronDown, ChevronRight, Factory } from 'lucide-react-native';
import { Cliente, Planta, Edificio, Area } from '@/types';

export default function ClientesScreen() {
  const [expandido, setExpandido] = useState<string | null>(clientesPrueba[0]?.id ?? null);

  return (
    <View style={styles.container}>
      <AppHeader title="Clientes e instalaciones" subtitle={`${clientesPrueba.length} clientes`} />
      <ScrollView style={styles.scroll} contentContainerStyle={{ padding: 16, paddingBottom: 30 }}>
        <View style={styles.notice}>
          <Building2 size={14} color={colors.primary[600]} />
          <Text style={styles.noticeText}>Datos de prueba — la estructura jerárquica es Cliente → Planta → Edificio → Área.</Text>
        </View>

        {clientesPrueba.map((cliente) => {
          const abierto = expandido === cliente.id;
          const plantas = plantasPrueba.filter((p) => p.clienteId === cliente.id);
          return (
            <Card key={cliente.id} style={{ marginBottom: 10, padding: 0 }}>
              <Pressable
                style={styles.clienteRow}
                onPress={() => setExpandido(abierto ? null : cliente.id)}
              >
                <View style={styles.clienteIcon}>
                  <Factory size={18} color={colors.primary[600]} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.clienteNombre} numberOfLines={1}>{cliente.nombre}</Text>
                  <Text style={styles.clienteMeta}>{cliente.industria} · {plantas.length} planta{plantas.length !== 1 ? 's' : ''}</Text>
                </View>
                {abierto ? <ChevronDown size={18} color={colors.textMuted} /> : <ChevronRight size={18} color={colors.textMuted} />}
              </Pressable>

              {abierto ? (
                <View style={styles.tree}>
                  {plantas.map((planta) => (
                    <PlantaTree key={planta.id} planta={planta} />
                  ))}
                </View>
              ) : null}
            </Card>
          );
        })}
      </ScrollView>
    </View>
  );
}

function PlantaTree({ planta }: { planta: Planta }) {
  const [abierto, setAbierto] = useState(false);
  const edificios = edificiosPrueba.filter((e) => e.plantaId === planta.id);
  return (
    <View style={styles.subTree}>
      <Pressable style={styles.subRow} onPress={() => setAbierto(!abierto)}>
        <MapPin size={14} color={colors.secondary[600]} />
        <Text style={styles.subText}>{planta.nombre}</Text>
        <Text style={styles.subMeta}>{planta.direccion}</Text>
        {abierto ? <ChevronDown size={14} color={colors.textMuted} /> : <ChevronRight size={14} color={colors.textMuted} />}
      </Pressable>
      {abierto
        ? edificios.map((ed) => <EdificioTree key={ed.id} edificio={ed} />)
        : null}
    </View>
  );
}

function EdificioTree({ edificio }: { edificio: Edificio }) {
  const [abierto, setAbierto] = useState(false);
  const areas = areasPrueba.filter((a) => a.edificioId === edificio.id);
  return (
    <View style={styles.subTree2}>
      <Pressable style={styles.subRow} onPress={() => setAbierto(!abierto)}>
        <Building2 size={13} color={colors.textSecondary} />
        <Text style={styles.subText2}>{edificio.nombre}</Text>
        {abierto ? <ChevronDown size={13} color={colors.textMuted} /> : <ChevronRight size={13} color={colors.textMuted} />}
      </Pressable>
      {abierto
        ? areas.map((a) => (
            <View key={a.id} style={styles.areaRow}>
              <Layers size={12} color={colors.textMuted} />
              <Text style={styles.areaText}>{a.nombre}</Text>
              <Text style={styles.areaTipo}>{a.tipo}</Text>
            </View>
          ))
        : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  notice: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primary[50], borderRadius: 10, padding: 10, marginBottom: 14, gap: 8 },
  noticeText: { flex: 1, fontSize: 12, color: colors.primary[700] },
  clienteRow: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 10 },
  clienteIcon: { width: 38, height: 38, borderRadius: 10, backgroundColor: colors.primary[50], alignItems: 'center', justifyContent: 'center' },
  clienteNombre: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  clienteMeta: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  tree: { paddingHorizontal: 14, paddingBottom: 14, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10 },
  subTree: { marginBottom: 6 },
  subTree2: { marginLeft: 22, marginBottom: 4 },
  subRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, gap: 8 },
  subText: { fontSize: 13, fontWeight: '600', color: colors.textPrimary },
  subMeta: { fontSize: 11, color: colors.textMuted, flex: 1 },
  subText2: { fontSize: 13, color: colors.textSecondary, flex: 1 },
  areaRow: { flexDirection: 'row', alignItems: 'center', marginLeft: 40, paddingVertical: 5, gap: 8 },
  areaText: { fontSize: 12, color: colors.textSecondary, flex: 1 },
  areaTipo: { fontSize: 10, color: colors.textMuted, backgroundColor: colors.surfaceAlt, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
});
