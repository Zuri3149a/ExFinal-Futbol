import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { equipoService } from '../services/api';
import type { Equipo } from '../types';
import { Trash2, Plus, Loader2 } from 'lucide-react';

export default function EquiposManager() {
  const queryClient = useQueryClient();
  const [nuevoEquipo, setNuevoEquipo] = useState<Equipo>({ nombre: '', ciudad: '', logoUrl: '', estadio: '' });

  // 1. Obtener datos (Read)
  const { data: equipos, isLoading } = useQuery({
    queryKey: ['equipos'],
    queryFn: equipoService.getAll,
  });

  // 2. Crear datos (Create)
  const createMutation = useMutation({
    mutationFn: equipoService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['equipos'] });
      setNuevoEquipo({ nombre: '', ciudad: '', logoUrl: '', estadio: '' });
    },
  });

  // 3. Borrar datos (Delete)
  const deleteMutation = useMutation({
    mutationFn: equipoService.delete,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['equipos'] }),
  });

  if (isLoading) return <div className="flex justify-center p-10"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-slate-800">Gestión de Equipos</h1>

      {/* Formulario de Creación */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-10">
        <h2 className="text-lg font-semibold mb-4">Añadir Nuevo Equipo</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input 
            className="border p-2 rounded-lg focus:ring-2 ring-blue-500 outline-none"
            placeholder="Nombre" 
            value={nuevoEquipo.nombre} 
            onChange={e => setNuevoEquipo({...nuevoEquipo, nombre: e.target.value})} 
          />
          <input 
            className="border p-2 rounded-lg focus:ring-2 ring-blue-500 outline-none"
            placeholder="Ciudad" 
            value={nuevoEquipo.ciudad} 
            onChange={e => setNuevoEquipo({...nuevoEquipo, ciudad: e.target.value})} 
          />
          <button 
            onClick={() => createMutation.mutate(nuevoEquipo)}
            className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-2"
          >
            <Plus size={18} /> Guardar
          </button>
        </div>
      </div>

      {/* Tabla de Resultados */}
      <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
        <table className="w-full text-left bg-white">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="p-4 font-semibold text-slate-700">Equipo</th>
              <th className="p-4 font-semibold text-slate-700">Ciudad</th>
              <th className="p-4 font-semibold text-slate-700 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {equipos?.map(equipo => (
              <tr key={equipo.id} className="border-b border-slate-100 hover:bg-slate-50 transition">
                <td className="p-4 font-medium text-slate-900">{equipo.nombre}</td>
                <td className="p-4 text-slate-600">{equipo.ciudad}</td>
                <td className="p-4 text-right">
                  <button 
                    onClick={() => deleteMutation.mutate(equipo.id!)}
                    className="text-red-500 hover:bg-red-50 p-2 rounded-full transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}