using System.Text.Json.Serialization;

namespace FutbolApp.Api.Models
{
    public class Partido
    {
        public int Id { get; set; }
        public int EquipoLocalId { get; set; }
        public int EquipoVisitanteId { get; set; }
        public DateTime FechaPartido { get; set; }
        public int GolesLocal { get; set; }
        public int GolesVisitante { get; set; }
        public string? Estadio { get; set; }

        // --- PROPIEDADES DE NAVEGACIÓN ---
        // Ambos deben estar SIN el JsonIgnore para que React los vea
        public Equipo? EquipoLocal { get; set; }
        
        public Equipo? EquipoVisitante { get; set; }
    }
}