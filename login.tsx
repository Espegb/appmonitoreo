import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '@/theme/colors';
import { Button } from '@/components/ui/Button';
import { ShieldCheck, Mail, Lock } from 'lucide-react-native';
import { useAuth } from '@/context/AuthContext';
import { usuariosPrueba } from '@/data/mockData';
import { supabaseDisponible } from '@/lib/supabase';

export default function LoginScreen() {
  const router = useRouter();
  const { signIn, loading, error } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) return;
    try {
      await signIn(email, password);
      router.replace('/(tabs)');
    } catch {
      // error ya está en contexto
    }
  };

  const loginDemo = (em: string) => {
    setEmail(em);
    setPassword('demo1234');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.brandWrap}>
          <View style={styles.logo}>
            <ShieldCheck size={30} color={colors.white} strokeWidth={2.2} />
          </View>
          <Text style={styles.brand}>IN-TRACE</Text>
          <Text style={styles.tagline}>Monitoreo Operativo MIP</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.welcome}>Bienvenido</Text>
          <Text style={styles.subtitle}>Inicia sesión para acceder a tus servicios.</Text>

          <View style={styles.field}>
            <Text style={styles.label}>Correo electrónico</Text>
            <View style={styles.inputWrap}>
              <Mail size={18} color={colors.textMuted} />
              <TextInput
                style={styles.input}
                placeholder="tecnico@intrace.test"
                placeholderTextColor={colors.textMuted}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Contraseña</Text>
            <View style={styles.inputWrap}>
              <Lock size={18} color={colors.textMuted} />
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor={colors.textMuted}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Button label="Iniciar sesión" onPress={handleLogin} loading={loading} fullWidth />

          {!supabaseDisponible ? (
            <View style={styles.demoBox}>
              <Text style={styles.demoTitle}>Cuentas de prueba (clic para autocompletar):</Text>
              {usuariosPrueba.map((u) => (
                <Text key={u.id} style={styles.demoItem} onPress={() => loginDemo(u.email)}>
                  • {u.email} — {u.role}
                </Text>
              ))}
            </View>
          ) : null}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  brandWrap: { alignItems: 'center', marginBottom: 32 },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: colors.primary[600],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  brand: { fontSize: 26, fontWeight: '800', color: colors.textPrimary, letterSpacing: 1 },
  tagline: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
  form: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 22,
    borderWidth: 1,
    borderColor: colors.border,
  },
  welcome: { fontSize: 20, fontWeight: '700', color: colors.textPrimary },
  subtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 4, marginBottom: 18 },
  field: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '600', color: colors.textSecondary, marginBottom: 6 },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    backgroundColor: colors.surface,
  },
  input: { flex: 1, paddingVertical: 12, paddingHorizontal: 10, fontSize: 15, color: colors.textPrimary },
  error: { color: colors.error, fontSize: 13, marginBottom: 10 },
  demoBox: {
    marginTop: 18,
    padding: 14,
    borderRadius: 12,
    backgroundColor: colors.primary[50],
    borderWidth: 1,
    borderColor: colors.primary[100],
  },
  demoTitle: { fontSize: 12, fontWeight: '700', color: colors.primary[700], marginBottom: 8 },
  demoItem: { fontSize: 12, color: colors.primary[600], paddingVertical: 3 },
});
