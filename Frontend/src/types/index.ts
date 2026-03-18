export interface Equipo {
  id?: number;
  nombre: string;
  ciudad: string;
  logoUrl: string;
  estadio: string;
  fechaCreacion?: string;
}
// src/types/index.ts
export interface Jugador {
  id?: number;
  equipoId: number;
  equipo?: { nombre: string }; // Para mostrar el nombre del equipo en la tabla
  nombre: string;
  posicion: string;
  edad: number;
  nacionalidad: string;
  numeroCamiseta: number;
}
export interface Partido {
  id?: number;
  equipoLocalId: number;
  equipoLocal?: { nombre: string };
  equipoVisitanteId: number;
  equipoVisitante?: { nombre: string };
  fechaPartido: string;
  golesLocal: number;
  golesVisitante: number;
  estadio: string;
}