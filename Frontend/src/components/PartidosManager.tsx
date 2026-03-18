import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { partidoService, equipoService } from '../services/api';
import type { Partido } from '../types';
import { Trash2, CalendarPlus, MapPin, Loader2 } from 'lucide-react';

export default function PartidosManager() {
  const queryClient = useQueryClient();
  const [nuevoPartido, setNuevoPartido] = useState<Partido>({
    equipoLocalId: 0, equipoVisitanteId: 0, fechaPartido: '', golesLocal: 0, golesVisitante: 0, estadio: ''
  });

  const { data: partidos, isLoading } = useQuery({ queryKey: ['partidos'], queryFn: partidoService.getAll });
  const { data: equipos } = useQuery({ queryKey: ['equipos'], queryFn: equipoService.getAll });

  const createMutation = useMutation({
    mutationFn: partidoService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['partidos'] });
      alert("Partido programado con éxito");
    },
    onError: (error: any) => alert(error.response?.data || "Error al crear el partido")
  });

  const deleteMutation = useMutation({
    mutationFn: partidoService.delete,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['partidos'] }),
  });

  if (isLoading) return <div className="flex justify-center p-10"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-slate-800">Calendario de Partidos</h1>

      {/* Formulario de Programación */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
          <CalendarPlus className="text-blue-600" /> Registrar Nuevo Encuentro
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Equipo Local</label>
            <select 
              className="w-full border p-2.5 rounded-xl bg-slate-50"
              onChange={e => setNuevoPartido({...nuevoPartido, equipoLocalId: parseInt(e.target.value)})}
            >
              <option value="0">Seleccionar...</option>
              {equipos?.map(e => <option key={e.id} value={e.id}>{e.nombre}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Equipo Visitante</label>
            <select 
              className="w-full border p-2.5 rounded-xl bg-slate-50"
              onChange={e => setNuevoPartido({...nuevoPartido, equipoVisitanteId: parseInt(e.target.value)})}
            >
              <option value="0">Seleccionar...</option>
              {equipos?.map(e => <option key={e.id} value={e.id}>{e.nombre}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Fecha y Hora</label>
            <input 
              type="datetime-local" 
              className="w-full border p-2.5 rounded-xl bg-slate-50"
              onChange={e => setNuevoPartido({...nuevoPartido, fechaPartido: e.target.value})}
            />
          </div>

          <div className="md:col-span-2 space-y-2">
            <label className="text-sm font-medium text-slate-700">Estadio</label>
            <input 
              placeholder="Ej: Estadio Santiago Bernabéu" 
              className="w-full border p-2.5 rounded-xl bg-slate-50"
              onChange={e => setNuevoPartido({...nuevoPartido, estadio: e.target.value})}
            />
          </div>

          <div className="flex items-end">
            <button 
              onClick={() => createMutation.mutate(nuevoPartido)}
              className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
            >
              Programar Partido
            </button>
          </div>
        </div>
      </div>

      {/* Lista de Partidos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {partidos?.map(p => (
          <div key={p.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-300 transition group">
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <MapPin size={12} /> {p.estadio || 'Sede por definir'}
              </span>
              <button 
                onClick={() => deleteMutation.mutate(p.id!)}
                className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 transition"
              >
                <Trash2 size={18} />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 text-center">
                <div className="font-bold text-slate-800 text-lg">{p.equipoLocal?.nombre}</div>
                <div className="text-xs text-slate-500">Local</div>
              </div>

              <div className="flex items-center gap-4 bg-slate-900 text-white px-6 py-3 rounded-2xl">
                <span className="text-3xl font-black">{p.golesLocal}</span>
                <span className="text-slate-500 font-bold">-</span>
                <span className="text-3xl font-black">{p.golesVisitante}</span>
              </div>

              <div className="flex-1 text-center">
                <div className="font-bold text-slate-800 text-lg">{p.equipoVisitante?.nombre}</div>
                <div className="text-xs text-slate-500">Visitante</div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-50 flex justify-center">
              <div className="text-sm text-slate-500 font-medium bg-slate-100 px-4 py-1 rounded-full">
                {new Date(p.fechaPartido).toLocaleString()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}