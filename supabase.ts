import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

// En Expo Web, las variables se inyectan desde el entorno.
// Si no están configuradas, el cliente devolverá null y la app usará datos de prueba.
const url: string | undefined = process.env.EXPO_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
const anonKey: string | undefined =
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;

let client: SupabaseClient | null = null;

if (url && anonKey) {
  client = createClient(url, anonKey, {
    auth: {
      persistSession: Platform.OS === 'web',
      autoRefreshToken: true,
    },
  });
}

export const supabase = client;
export const supabaseDisponible = Boolean(client);
