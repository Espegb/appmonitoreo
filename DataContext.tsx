import React, { createContext, useContext, useMemo, useState, ReactNode } from 'react';
import {
  actividadesPrueba,
  alertasPrueba,
  dispositivosPrueba,
  hallazgosPrueba,
  monitoreosPrueba,
  serviciosPrueba,
  tratamientosPrueba,
  inspeccionesPrueba,
} from '@/data/mockData';
import { ActividadReciente, Alerta, Dispositivo, Hallazgo, Inspeccion, MonitoreoRegistro, Servicio, Tratamiento } from '@/types';

interface DataState {
  servicios: Servicio[];
  dispositivos: Dispositivo[];
  monitoreos: MonitoreoRegistro[];
  hallazgos: Hallazgo[];
  tratamientos: Tratamiento[];
  inspecciones: Inspeccion[];
  alertas: Alerta[];
  actividades: ActividadReciente[];
  actualizarServicio: (id: string, cambios: Partial<Servicio>) => void;
  iniciarServicio: (id: string) => void;
  cerrarServicio: (id: string, resumen: string) => void;
}

const DataContext = createContext<DataState | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [servicios, setServicios] = useState<Servicio[]>(serviciosPrueba);
  const [dispositivos] = useState<Dispositivo[]>(dispositivosPrueba);
  const [monitoreos, setMonitoreos] = useState<MonitoreoRegistro[]>(monitoreosPrueba);
  const [hallazgos, setHallazgos] = useState<Hallazgo[]>(hallazgosPrueba);
  const [tratamientos] = useState<Tratamiento[]>(tratamientosPrueba);
  const [inspecciones, setInspecciones] = useState<Inspeccion[]>(inspeccionesPrueba);
  const [alertas, setAlertas] = useState<Alerta[]>(alertasPrueba);
  const [actividades, setActividades] = useState<ActividadReciente[]>(actividadesPrueba);

  const actualizarServicio = (id: string, cambios: Partial<Servicio>) => {
    setServicios((prev) => prev.map((s) => (s.id === id ? { ...s, ...cambios } : s)));
  };

  const iniciarServicio = (id: string) => {
    const ahora = new Date().toISOString();
    setServicios((prev) =>
      prev.map((s) => (s.id === id ? { ...s, estado: 'en_proceso', inicioReal: ahora } : s))
    );
    setActividades((prev) => [
      {
        id: `ac-${Date.now()}`,
        tipo: 'monitoreo',
        descripcion: `Servicio ${servicios.find((s) => s.id === id)?.folio} iniciado`,
        fecha: ahora,
        servicioFolio: servicios.find((s) => s.id === id)?.folio ?? '',
      },
      ...prev,
    ]);
  };

  const cerrarServicio = (id: string, resumen: string) => {
    const ahora = new Date().toISOString();
    const srv = servicios.find((s) => s.id === id);
    setServicios((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, estado: 'completado', cierreReal: ahora, resumen } : s
      )
    );
    setActividades((prev) => [
      {
        id: `ac-${Date.now()}`,
        tipo: 'cierre',
        descripcion: `Servicio ${srv?.folio} cerrado`,
        fecha: ahora,
        servicioFolio: srv?.folio ?? '',
      },
      ...prev,
    ]);
  };

  const value = useMemo(
    () => ({
      servicios,
      dispositivos,
      monitoreos,
      hallazgos,
      tratamientos,
      inspecciones,
      alertas,
      actividades,
      actualizarServicio,
      iniciarServicio,
      cerrarServicio,
    }),
    [servicios, monitoreos, hallazgos, inspecciones, alertas, actividades]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData(): DataState {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData debe usarse dentro de DataProvider');
  return ctx;
}
