// IN-TRACE | Sistema de colores
// Paleta profesional industrial (sin violetas)

export const colors = {
  // Marca
  primary: {
    50: '#E6F4F7',
    100: '#C0E3EA',
    200: '#8ACCD8',
    300: '#4FB3C4',
    400: '#1E97A8',
    500: '#0B7A8E',
    600: '#0A6576',
    700: '#0A5261',
    800: '#0B4350',
    900: '#0A3843',
  },
  secondary: {
    50: '#ECFDF5',
    100: '#D1FAE5',
    200: '#A7F3D0',
    300: '#6EE7B7',
    400: '#34D399',
    500: '#10B981',
    600: '#059669',
    700: '#047857',
    800: '#065F46',
    900: '#064E3B',
  },
  accent: {
    50: '#FEF3C7',
    100: '#FDE68A',
    200: '#FCD34D',
    300: '#FBBF24',
    400: '#F59E0B',
    500: '#D97706',
    600: '#B45309',
    700: '#92400E',
  },
  success: '#10B981',
  warning: '#F59E0B',
  error: '#DC2626',
  info: '#0EA5E9',
  // Neutrales
  white: '#FFFFFF',
  background: '#F5F7FA',
  surface: '#FFFFFF',
  surfaceAlt: '#EEF2F6',
  border: '#E2E8F0',
  borderStrong: '#CBD5E1',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  textOnDark: '#F8FAFC',
};

export const serviceStatusColors: Record<string, { bg: string; text: string; dot: string; label: string }> = {
  programado: { bg: '#E0F2FE', text: '#0369A1', dot: '#0EA5E9', label: 'Programado' },
  pendiente: { bg: '#FEF3C7', text: '#B45309', dot: '#F59E0B', label: 'Pendiente' },
  en_proceso: { bg: '#DBEAFE', text: '#1D4ED8', dot: '#2563EB', label: 'En proceso' },
  completado: { bg: '#D1FAE5', text: '#047857', dot: '#10B981', label: 'Completado' },
  cancelado: { bg: '#FEE2E2', text: '#B91C1C', dot: '#DC2626', label: 'Cancelado' },
};

export const riskColors: Record<string, { bg: string; text: string; label: string }> = {
  bajo: { bg: '#D1FAE5', text: '#047857', label: 'Bajo' },
  medio: { bg: '#FEF3C7', text: '#B45309', label: 'Medio' },
  alto: { bg: '#FEE2E2', text: '#B91C1C', label: 'Alto' },
  critico: { bg: '#7F1D1D', text: '#FCA5A5', label: 'Crítico' },
};

export const deviceTypeLabels: Record<string, string> = {
  cebo_roedores: 'Cebo roedores',
  trampa_captura: 'Trampa de captura',
  lampara_uv: 'Lámpara UV',
  estacion_insectos: 'Estación insectos',
  trampa_rastreros: 'Trampa rastreros',
  otro: 'Otro',
};

export const serviceTypeLabels: Record<string, string> = {
  monitoreo: 'Monitoreo',
  inspeccion: 'Inspección',
  control: 'Control',
  tratamiento: 'Tratamiento',
  seguimiento: 'Seguimiento',
};

export const roleLabels: Record<string, string> = {
  administrador: 'Administrador',
  supervisor: 'Supervisor operativo',
  tecnico: 'Técnico',
  consulta: 'Consulta',
};
