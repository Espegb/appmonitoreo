// IN-TRACE | Tipos de dominio

export type ServiceStatus =
  | 'programado'
  | 'pendiente'
  | 'en_proceso'
  | 'completado'
  | 'cancelado';

export type ServiceType =
  | 'monitoreo'
  | 'inspeccion'
  | 'control'
  | 'tratamiento'
  | 'seguimiento';

export type RiskLevel = 'bajo' | 'medio' | 'alto' | 'critico';

export type FindingStatus = 'abierto' | 'en_proceso' | 'resuelto' | 'cerrado';

export type DeviceType =
  | 'cebo_roedores'
  | 'trampa_captura'
  | 'lampara_uv'
  | 'estacion_insectos'
  | 'trampa_rastreros'
  | 'otro';

export type DeviceState = 'activo' | 'inactivo' | 'danado' | 'requiere_reposicion';

export type UserRole = 'administrador' | 'supervisor' | 'tecnico' | 'consulta';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarColor: string;
}

export interface Cliente {
  id: string;
  nombre: string;
  industria: string;
  contacto: string;
  telefono: string;
}

export interface Planta {
  id: string;
  clienteId: string;
  nombre: string;
  direccion: string;
  ciudad: string;
}

export interface Edificio {
  id: string;
  plantaId: string;
  nombre: string;
}

export interface Area {
  id: string;
  edificioId: string;
  nombre: string;
  tipo: string;
}

export interface Servicio {
  id: string;
  folio: string;
  clienteId: string;
  plantaId: string;
  edificioId: string;
  areaId: string;
  tipo: ServiceType;
  tecnicoId: string;
  tecnicoNombre: string;
  clienteNombre: string;
  plantaNombre: string;
  edificioNombre: string;
  areaNombre: string;
  fecha: string; // ISO date
  horaProgramada: string;
  estado: ServiceStatus;
  prioridad: RiskLevel;
  observaciones?: string;
  inicioReal?: string;
  cierreReal?: string;
  resumen?: string;
}

export interface Dispositivo {
  id: string;
  codigo: string;
  tipo: DeviceType;
  clienteId: string;
  plantaId: string;
  edificioId: string;
  areaId: string;
  ubicacion: string;
  estado: DeviceState;
  ultimoMonitoreo?: string;
}

export interface MonitoreoRegistro {
  id: string;
  servicioId: string;
  dispositivoId: string;
  dispositivoCodigo: string;
  fecha: string;
  tecnicoId: string;
  tecnicoNombre: string;
  estado: DeviceState;
  actividadDetectada: boolean;
  nivelActividad?: 'ninguna' | 'baja' | 'media' | 'alta';
  observaciones?: string;
  accionRealizada?: string;
}

export interface Hallazgo {
  id: string;
  servicioId: string;
  clienteId: string;
  areaNombre: string;
  titulo: string;
  descripcion: string;
  clasificacionRiesgo: RiskLevel;
  responsable?: string;
  recomendaciones?: string;
  accionCorrectiva?: string;
  fechaCompromiso?: string;
  estado: FindingStatus;
  fecha: string;
}

export interface Tratamiento {
  id: string;
  servicioId: string;
  clienteNombre: string;
  areaNombre: string;
  tipoTratamiento: string;
  metodoAplicacion: string;
  producto: string;
  ingredienteActivo: string;
  dosis: string;
  cantidadUtilizada: string;
  lote?: string;
  areaTratada: string;
  medidasSeguridad?: string;
  observaciones?: string;
  fecha: string;
  tecnicoNombre: string;
}

export interface ChecklistItem {
  id: string;
  etiqueta: string;
  categoria: 'limpieza' | 'estructural' | 'riesgo' | 'operativo';
  cumplido: boolean | null;
  observacion?: string;
}

export interface Inspeccion {
  id: string;
  servicioId: string;
  areaNombre: string;
  checklist: ChecklistItem[];
  observacionesGenerales?: string;
  fecha: string;
}

export interface Alerta {
  id: string;
  nivel: RiskLevel;
  titulo: string;
  descripcion: string;
  fecha: string;
  servicioId?: string;
}

export interface ActividadReciente {
  id: string;
  tipo: 'monitoreo' | 'inspeccion' | 'tratamiento' | 'hallazgo' | 'cierre';
  descripcion: string;
  fecha: string;
  servicioFolio: string;
}
