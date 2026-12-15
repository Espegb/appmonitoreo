import {
  ActividadReciente,
  Alerta,
  Area,
  Cliente,
  Dispositivo,
  Edificio,
  Hallazgo,
  Inspeccion,
  MonitoreoRegistro,
  Planta,
  Servicio,
  Tratamiento,
  User,
} from '@/types';

// DATOS DE PRUEBA — No representan registros reales.
// Serán reemplazados por Supabase cuando se conecte la base de datos.

export const usuariosPrueba: User[] = [
  {
    id: 'u-tec-01',
    name: 'Carlos Méndez',
    email: 'carlos.mendez@intrace.test',
    role: 'tecnico',
    avatarColor: '#0EA5E9',
  },
  {
    id: 'u-sup-01',
    name: 'Laura Rivera',
    email: 'laura.rivera@intrace.test',
    role: 'supervisor',
    avatarColor: '#10B981',
  },
  {
    id: 'u-adm-01',
    name: 'Admin Intrace',
    email: 'admin@intrace.test',
    role: 'administrador',
    avatarColor: '#475569',
  },
];

export const clientesPrueba: Cliente[] = [
  {
    id: 'c-01',
    nombre: 'Alimentos del Norte S.A.',
    industria: 'Alimentaria',
    contacto: ' Patricia Gómez',
    telefono: '+503 2222-1001',
  },
  {
    id: 'c-02',
    nombre: 'Logística Central S.A. de C.V.',
    industria: 'Logística',
    contacto: 'Roberto Lima',
    telefono: '+503 2222-1002',
  },
  {
    id: 'c-03',
    nombre: 'Farmacéutica Andina',
    industria: 'Farmacéutica',
    contacto: 'Marta Quiñones',
    telefono: '+503 2222-1003',
  },
];

export const plantasPrueba: Planta[] = [
  { id: 'p-01', clienteId: 'c-01', nombre: 'Planta San Salvador', direccion: 'Polígono Industrial Zona 1', ciudad: 'San Salvador' },
  { id: 'p-02', clienteId: 'c-01', nombre: 'Bodega Santa Ana', direccion: 'Carretera a Santa Ana km 12', ciudad: 'Santa Ana' },
  { id: 'p-03', clienteId: 'c-02', nombre: 'Centro Logístico Central', direccion: 'Av. Sur km 5', ciudad: 'San Salvador' },
  { id: 'p-04', clienteId: 'c-03', nombre: 'Planta Farmacéutica Norte', direccion: 'Parque Industrial Norte', ciudad: 'San Miguel' },
];

export const edificiosPrueba: Edificio[] = [
  { id: 'e-01', plantaId: 'p-01', nombre: 'Edificio Producción A' },
  { id: 'e-02', plantaId: 'p-01', nombre: 'Edificio Almacén B' },
  { id: 'e-03', plantaId: 'p-02', nombre: 'Nave Principal' },
  { id: 'e-04', plantaId: 'p-03', nombre: 'Plataforma Carga' },
  { id: 'e-05', plantaId: 'p-04', nombre: 'Edificio Laboratorios' },
];

export const areasPrueba: Area[] = [
  { id: 'a-01', edificioId: 'e-01', nombre: 'Línea de Empaque', tipo: 'produccion' },
  { id: 'a-02', edificioId: 'e-01', nombre: 'Sala de Máquinas', tipo: 'servicios' },
  { id: 'a-03', edificioId: 'e-02', nombre: 'Almacén Materias Primas', tipo: 'almacen' },
  { id: 'a-04', edificioId: 'e-03', nombre: 'Zona de Despacho', tipo: 'logistica' },
  { id: 'a-05', edificioId: 'e-04', nombre: 'Plataforma Carga Lateral', tipo: 'logistica' },
  { id: 'a-06', edificioId: 'e-05', nombre: 'Laboratorio Control', tipo: 'laboratorio' },
];

const hoy = new Date();
const iso = (offsetDias: number, h = '08:00') => {
  const d = new Date(hoy);
  d.setDate(d.getDate() + offsetDias);
  return `${d.toISOString().slice(0, 10)}T${h}:00`;
};
const soloFecha = (offsetDias: number) => {
  const d = new Date(hoy);
  d.setDate(d.getDate() + offsetDias);
  return d.toISOString().slice(0, 10);
};

export const serviciosPrueba: Servicio[] = [
  {
    id: 's-01',
    folio: 'MIP-2026-0001',
    clienteId: 'c-01',
    plantaId: 'p-01',
    edificioId: 'e-01',
    areaId: 'a-01',
    tipo: 'monitoreo',
    tecnicoId: 'u-tec-01',
    tecnicoNombre: 'Carlos Méndez',
    clienteNombre: 'Alimentos del Norte S.A.',
    plantaNombre: 'Planta San Salvador',
    edificioNombre: 'Edificio Producción A',
    areaNombre: 'Línea de Empaque',
    fecha: soloFecha(0),
    horaProgramada: '08:00',
    estado: 'en_proceso',
    prioridad: 'medio',
    inicioReal: iso(0, '08:12'),
  },
  {
    id: 's-02',
    folio: 'MIP-2026-0002',
    clienteId: 'c-02',
    plantaId: 'p-03',
    edificioId: 'e-04',
    areaId: 'a-04',
    tipo: 'inspeccion',
    tecnicoId: 'u-tec-01',
    tecnicoNombre: 'Carlos Méndez',
    clienteNombre: 'Logística Central S.A. de C.V.',
    plantaNombre: 'Centro Logístico Central',
    edificioNombre: 'Plataforma Carga',
    areaNombre: 'Zona de Despacho',
    fecha: soloFecha(0),
    horaProgramada: '11:00',
    estado: 'programado',
    prioridad: 'bajo',
  },
  {
    id: 's-03',
    folio: 'MIP-2026-0003',
    clienteId: 'c-03',
    plantaId: 'p-04',
    edificioId: 'e-05',
    areaId: 'a-06',
    tipo: 'control',
    tecnicoId: 'u-tec-01',
    tecnicoNombre: 'Carlos Méndez',
    clienteNombre: 'Farmacéutica Andina',
    plantaNombre: 'Planta Farmacéutica Norte',
    edificioNombre: 'Edificio Laboratorios',
    areaNombre: 'Laboratorio Control',
    fecha: soloFecha(0),
    horaProgramada: '14:30',
    estado: 'programado',
    prioridad: 'alto',
  },
  {
    id: 's-04',
    folio: 'MIP-2026-0004',
    clienteId: 'c-01',
    plantaId: 'p-02',
    edificioId: 'e-03',
    areaId: 'a-03',
    tipo: 'tratamiento',
    tecnicoId: 'u-tec-01',
    tecnicoNombre: 'Carlos Méndez',
    clienteNombre: 'Alimentos del Norte S.A.',
    plantaNombre: 'Bodega Santa Ana',
    edificioNombre: 'Nave Principal',
    areaNombre: 'Almacén Materias Primas',
    fecha: soloFecha(-1),
    horaProgramada: '09:00',
    estado: 'completado',
    prioridad: 'medio',
    inicioReal: iso(-1, '09:05'),
    cierreReal: iso(-1, '11:20'),
    resumen: 'Tratamiento de control de insectos rastreros. Se aplicó gel en perímetro.',
  },
  {
    id: 's-05',
    folio: 'MIP-2026-0005',
    clienteId: 'c-02',
    plantaId: 'p-03',
    edificioId: 'e-04',
    areaId: 'a-05',
    tipo: 'monitoreo',
    tecnicoId: 'u-tec-01',
    tecnicoNombre: 'Carlos Méndez',
    clienteNombre: 'Logística Central S.A. de C.V.',
    plantaNombre: 'Centro Logístico Central',
    edificioNombre: 'Plataforma Carga',
    areaNombre: 'Plataforma Carga Lateral',
    fecha: soloFecha(-2),
    horaProgramada: '10:00',
    estado: 'completado',
    prioridad: 'bajo',
    inicioReal: iso(-2, '10:00'),
    cierreReal: iso(-2, '12:10'),
  },
  {
    id: 's-06',
    folio: 'MIP-2026-0006',
    clienteId: 'c-03',
    plantaId: 'p-04',
    edificioId: 'e-05',
    areaId: 'a-06',
    tipo: 'seguimiento',
    tecnicoId: 'u-tec-01',
    tecnicoNombre: 'Carlos Méndez',
    clienteNombre: 'Farmacéutica Andina',
    plantaNombre: 'Planta Farmacéutica Norte',
    edificioNombre: 'Edificio Laboratorios',
    areaNombre: 'Laboratorio Control',
    fecha: soloFecha(1),
    horaProgramada: '09:00',
    estado: 'pendiente',
    prioridad: 'medio',
  },
];

export const dispositivosPrueba: Dispositivo[] = [
  { id: 'd-01', codigo: 'CBO-A01-01', tipo: 'cebo_roedores', clienteId: 'c-01', plantaId: 'p-01', edificioId: 'e-01', areaId: 'a-01', ubicacion: 'Muro este línea 1', estado: 'activo', ultimoMonitoreo: iso(-7) },
  { id: 'd-02', codigo: 'CBO-A01-02', tipo: 'cebo_roedores', clienteId: 'c-01', plantaId: 'p-01', edificioId: 'e-01', areaId: 'a-01', ubicacion: 'Muro oeste línea 2', estado: 'requiere_reposicion', ultimoMonitoreo: iso(-7) },
  { id: 'd-03', codigo: 'TRP-A02-01', tipo: 'trampa_rastreros', clienteId: 'c-01', plantaId: 'p-01', edificioId: 'e-01', areaId: 'a-02', ubicacion: 'Junto a compresor', estado: 'activo', ultimoMonitoreo: iso(-7) },
  { id: 'd-04', codigo: 'LMP-B02-01', tipo: 'lampara_uv', clienteId: 'c-01', plantaId: 'p-01', edificioId: 'e-02', areaId: 'a-03', ubicacion: 'Entrada almacén', estado: 'danado', ultimoMonitoreo: iso(-14) },
  { id: 'd-05', codigo: 'EST-C02-01', tipo: 'estacion_insectos', clienteId: 'c-02', plantaId: 'p-03', edificioId: 'e-04', areaId: 'a-04', ubicacion: 'Plataforma 3', estado: 'activo', ultimoMonitoreo: iso(-5) },
];

export const monitoreosPrueba: MonitoreoRegistro[] = [
  {
    id: 'm-01', servicioId: 's-01', dispositivoId: 'd-01', dispositivoCodigo: 'CBO-A01-01',
    fecha: iso(0, '08:20'), tecnicoId: 'u-tec-01', tecnicoNombre: 'Carlos Méndez',
    estado: 'activo', actividadDetectada: true, nivelActividad: 'baja',
    observaciones: 'Cebo consumido parcialmente.', accionRealizada: 'Reposición de cebo',
  },
  {
    id: 'm-02', servicioId: 's-01', dispositivoId: 'd-02', dispositivoCodigo: 'CBO-A01-02',
    fecha: iso(0, '08:30'), tecnicoId: 'u-tec-01', tecnicoNombre: 'Carlos Méndez',
    estado: 'requiere_reposicion', actividadDetectada: true, nivelActividad: 'media',
    observaciones: 'Cebo agotado.', accionRealizada: 'Reposición completa de cebo',
  },
];

export const hallazgosPrueba: Hallazgo[] = [
  {
    id: 'h-01', servicioId: 's-01', clienteId: 'c-01', areaNombre: 'Línea de Empaque',
    titulo: 'Grieta en muro perimetral',
    descripcion: 'Se observa grieta en muro este que puede permitir ingreso de roedores.',
    clasificacionRiesgo: 'alto',
    responsable: 'Mantenimiento Planta',
    recomendaciones: 'Sellado de grieta con mortero y sellado elastomérico.',
    accionCorrectiva: 'Programar reparación con mantenimiento del cliente.',
    fechaCompromiso: soloFecha(7),
    estado: 'abierto',
    fecha: iso(0, '08:35'),
  },
  {
    id: 'h-02', servicioId: 's-04', clienteId: 'c-01', areaNombre: 'Almacén Materias Primas',
    titulo: 'Derrame de producto en estante 3',
    descripcion: 'Derrame de harina sin limpiar, atractivo para insectos rastreros.',
    clasificacionRiesgo: 'medio',
    responsable: 'Operario Almacén',
    recomendaciones: 'Limpieza inmediata y control de existencias.',
    accionCorrectiva: 'Notificada al responsable de almacén.',
    fechaCompromiso: soloFecha(-1),
    estado: 'resuelto',
    fecha: iso(-1, '09:30'),
  },
];

export const tratamientosPrueba: Tratamiento[] = [
  {
    id: 't-01', servicioId: 's-04', clienteNombre: 'Alimentos del Norte S.A.',
    areaNombre: 'Almacén Materias Primas',
    tipoTratamiento: 'Insectos rastreros',
    metodoAplicacion: 'Gel cebo',
    producto: 'GelCock Pro',
    ingredienteActivo: 'Fipronil 0.05%',
    dosis: '0.5 g/m²',
    cantidadUtilizada: '120 g',
    lote: 'L-2026-044',
    areaTratada: '180 m²',
    medidasSeguridad: 'EPP: guantes, mascarilla. No aplicar en áreas de proceso.',
    observaciones: 'Aplicación en junta de muro y piso, perímetro.',
    fecha: iso(-1, '10:00'),
    tecnicoNombre: 'Carlos Méndez',
  },
];

export const inspeccionesPrueba: Inspeccion[] = [
  {
    id: 'i-01', servicioId: 's-02', areaNombre: 'Zona de Despacho',
    checklist: [
      { id: 'ck-01', etiqueta: 'Condiciones de limpieza general', categoria: 'limpieza', cumplido: null },
      { id: 'ck-02', etiqueta: 'Ausencia de grietas en muros', categoria: 'estructural', cumplido: null },
      { id: 'ck-03', etiqueta: 'Sellado de puertas y ventanas', categoria: 'estructural', cumplido: null },
      { id: 'ck-04', etiqueta: 'Almacenamiento a 40cm del piso', categoria: 'operativo', cumplido: null },
      { id: 'ck-05', etiqueta: 'Ausencia de fuentes de agua estancada', categoria: 'riesgo', cumplido: null },
    ],
    fecha: soloFecha(0),
  },
];

export const alertasPrueba: Alerta[] = [
  {
    id: 'al-01', nivel: 'alto',
    titulo: 'Dispositivo dañado',
    descripcion: 'Lámpara UV LMP-B02-01 requiere mantenimiento.',
    fecha: iso(-1, '07:00'), servicioId: 's-04',
  },
  {
    id: 'al-02', nivel: 'critico',
    titulo: 'Hallazgo de riesgo alto sin atender',
    descripcion: 'Grieta en muro perimetral (MIP-2026-0001).',
    fecha: iso(0, '08:40'), servicioId: 's-01',
  },
  {
    id: 'al-03', nivel: 'medio',
    titulo: 'Servicio por vencer ventana horaria',
    descripcion: 'MIP-2026-0003 programado 14:30, revisar disponibilidad.',
    fecha: iso(0, '07:30'), servicioId: 's-03',
  },
];

export const actividadesPrueba: ActividadReciente[] = [
  { id: 'ac-01', tipo: 'monitoreo', descripcion: 'Monitoreo de CBO-A01-01 con actividad baja', fecha: iso(0, '08:20'), servicioFolio: 'MIP-2026-0001' },
  { id: 'ac-02', tipo: 'monitoreo', descripcion: 'Reposición de cebo en CBO-A01-02', fecha: iso(0, '08:30'), servicioFolio: 'MIP-2026-0001' },
  { id: 'ac-03', tipo: 'hallazgo', descripcion: 'Hallazgo alto: grieta en muro perimetral', fecha: iso(0, '08:35'), servicioFolio: 'MIP-2026-0001' },
  { id: 'ac-04', tipo: 'cierre', descripcion: 'Servicio MIP-2026-0004 cerrado', fecha: iso(-1, '11:20'), servicioFolio: 'MIP-2026-0004' },
];
