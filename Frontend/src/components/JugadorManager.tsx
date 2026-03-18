import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { jugadorService, equipoService } from '../services/api';
import type { Jugador } from '../types';
import { Trash2, UserPlus, Search, Loader2 } from 'lucide-react';

export default function JugadoresManager() {
  const queryClient = useQueryClient();
  const [busqueda, setBusqueda] = useState('');
  const [nuevoJugador, setNuevoJugador] = useState<Jugador>({
    nombre: '', equipoId: 0, posicion: '', edad: 18, nacionalidad: '', numeroCamiseta: 1
  });

  // Cargar Jugadores y Equipos (para el select)
  const { data: jugadores, isLoading: loadingJugadores } = useQuery({ queryKey: ['jugadores'], queryFn: () => jugadorService.getAll() });
  const { data: equipos } = useQuery({ queryKey: ['equipos'], queryFn: equipoService.getAll });

  const createMutation = useMutation({
    mutationFn: jugadorService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jugadores'] });
      alert("¡Jugador registrado con éxito!");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: jugadorService.delete,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['jugadores'] }),
  });

  // Lógica de filtrado pro
  const jugadoresFiltrados = jugadores?.filter(j => 
    j.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  if (loadingJugadores) return <div className="flex justify-center p-10"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-slate-800">Plantilla de Jugadores</h1>
        
        {/* Buscador */}
        <div className="relative w-64">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
          <input 
            type="text"
            placeholder="Buscar jugador..."
            className="pl-10 pr-4 py-2 border rounded-full w-full focus:ring-2 ring-blue-500 outline-none"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
      </div>

      {/* Formulario Rápido */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
        <input placeholder="Nombre Completo" className="border p-2 rounded-lg" onChange={e => setNuevoJugador({...nuevoJugador, nombre: e.target.value})} />
        
        <select 
          className="border p-2 rounded-lg"
          onChange={e => setNuevoJugador({...nuevoJugador, equipoId: parseInt(e.target.value)})}
        >
          <option value="0">Seleccionar Equipo...</option>
          {equipos?.map(e => <option key={e.id} value={e.id}>{e.nombre}</option>)}
        </select>

        <button 
          onClick={() => createMutation.mutate(nuevoJugador)}
          className="bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition flex items-center justify-center gap-2"
        >
          <UserPlus size={18} /> Registrar Jugador
        </button>
      </div>

      {/* Tabla Profesional */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b">
            <tr className="text-slate-500 text-sm uppercase">
              <th className="p-4">Dorsal</th>
              <th className="p-4">Nombre</th>
              <th className="p-4">Equipo</th>
              <th className="p-4">Posición</th>
              <th className="p-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {jugadoresFiltrados?.map(j => (
              <tr key={j.id} className="hover:bg-slate-50 border-b last:border-0 transition">
                <td className="p-4 font-bold text-blue-600">#{j.numeroCamiseta}</td>
                <td className="p-4 font-medium">{j.nombre}</td>
                <td className="p-4 text-slate-500">{j.equipo?.nombre || 'Sin equipo'}</td>
                <td className="p-4">
                  <span className="px-2 py-1 bg-slate-100 rounded text-xs font-semibold">{j.posicion}</span>
                </td>
                <td className="p-4 text-center">
                  <button onClick={() => deleteMutation.mutate(j.id!)} className="text-red-400 hover:text-red-600 transition">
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