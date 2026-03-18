import axios from 'axios';
import type { Equipo } from '../types';
import type { Jugador } from '../types';
import type { Partido } from '../types';
// El puerto 5000 es el que mapeamos en Docker
const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

export const equipoService = {
  getAll: async () => (await api.get<Equipo[]>('/Equipos')).data,
  getById: async (id: number) => (await api.get<Equipo>(`/Equipos/${id}`)).data,
  create: async (equipo: Equipo) => (await api.post<Equipo>('/Equipos', equipo)).data,
  update: async (id: number, equipo: Equipo) => (await api.put(`/Equipos/${id}`, equipo)).data,
  delete: async (id: number) => (await api.delete(`/Equipos/${id}`)).data,
};
// Añadir esto dentro del objeto exportado en api.ts
export const jugadorService = {
  getAll: async (equipoId?: number) => {
    const url = equipoId ? `/Jugadores?equipoId=${equipoId}` : '/Jugadores';
    return (await api.get<Jugador[]>(url)).data;
  },
  create: async (jugador: Jugador) => (await api.post<Jugador>('/Jugadores', jugador)).data,
  delete: async (id: number) => (await api.delete(`/Jugadores/${id}`)).data,
};
export const partidoService = {
  getAll: async () => (await api.get<Partido[]>('/Partidos')).data,
  create: async (partido: Partido) => (await api.post<Partido>('/Partidos', partido)).data,
  delete: async (id: number) => (await api.delete(`/Partidos/${id}`)).data,
  // Opcional: update para actualizar resultados
  update: async (id: number, partido: Partido) => (await api.put(`/Partidos/${id}`, partido)).data,
};