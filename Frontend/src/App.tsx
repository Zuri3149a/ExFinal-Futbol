import { useState } from 'react';
import { LayoutDashboard, Users, Trophy, Calendar } from 'lucide-react';

// IMPORTANTE: Verifica que tus archivos en la carpeta components 
// se llamen exactamente así (con o sin 's')
import EquiposManager from './components/EquipoManager'; 
import JugadoresManager from './components/JugadorManager';
import PartidosManager from './components/PartidosManager';

function App() {
  const [vistaActual, setVistaActual] = useState<'equipos' | 'jugadores' | 'partidos'>('equipos');

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-xl">
        <div className="p-6">
          <h1 className="text-2xl font-bold flex items-center gap-2 text-blue-400">
            <Trophy size={28} /> FutbolPro
          </h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <button 
            onClick={() => setVistaActual('equipos')}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${
              vistaActual === 'equipos' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'
            }`}
          >
            <LayoutDashboard size={20} /> Equipos
          </button>

          <button 
            onClick={() => setVistaActual('jugadores')}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${
              vistaActual === 'jugadores' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'
            }`}
          >
            <Users size={20} /> Jugadores
          </button>

          <button 
            onClick={() => setVistaActual('partidos')}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${
              vistaActual === 'partidos' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'
            }`}
          >
            <Calendar size={20} /> Partidos
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
          Examen Final - 2026
        </div>
      </aside>

      {/* Contenido Principal */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm shrink-0">
          <span className="text-slate-500 font-medium">
            Administración / {vistaActual.charAt(0).toUpperCase() + vistaActual.slice(1)}
          </span>
          <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
            G
          </div>
        </header>

        {/* Contenido con Scroll */}
        <div className="flex-1 overflow-y-auto bg-slate-50">
          <div className="p-8">
            {vistaActual === 'equipos' && <EquiposManager />}
            {vistaActual === 'jugadores' && <JugadoresManager />}
            {vistaActual === 'partidos' && <PartidosManager />}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;