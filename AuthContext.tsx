import React, { createContext, useContext, useMemo, useState, ReactNode } from 'react';
import { supabase, supabaseDisponible } from '@/lib/supabase';
import { usuariosPrueba } from '@/data/mockData';
import { User, UserRole } from '@/types';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  cambiarRolDemo: (role: UserRole) => void;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

// Autenticación con datos de prueba mientras Supabase Auth no está configurado.
// Cuando se conecte Supabase, este contexto delegará a supabase.auth.

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signIn = async (email: string, _password: string) => {
    setLoading(true);
    setError(null);
    try {
      if (supabaseDisponible && supabase) {
        const { data, error: sbError } = await supabase.auth.signInWithPassword({
          email,
          password: _password,
        });
        if (sbError) throw sbError;
        // Perfil real se obtendría de tabla profiles; por ahora derivamos.
        if (data.user) {
          setUser({
            id: data.user.id,
            name: data.user.email?.split('@')[0] ?? 'Usuario',
            email: data.user.email ?? '',
            role: 'tecnico',
            avatarColor: '#0EA5E9',
          });
        }
        return;
      }
      // Fallback con datos de prueba
      const encontrado = usuariosPrueba.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );
      if (!encontrado) {
        throw new Error('Credenciales no reconocidas (modo demo). Usa un correo de prueba.');
      }
      setUser(encontrado);
    } catch (e: any) {
      setError(e?.message ?? 'Error al iniciar sesión');
      throw e;
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    if (supabaseDisponible && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
  };

  const cambiarRolDemo = (role: UserRole) => {
    setUser((prev) => (prev ? { ...prev, role } : prev));
  };

  const value = useMemo(
    () => ({ user, loading, error, signIn, signOut, cambiarRolDemo }),
    [user, loading, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
}
