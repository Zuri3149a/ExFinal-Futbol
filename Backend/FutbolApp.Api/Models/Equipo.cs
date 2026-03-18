using System.Text.Json.Serialization; // <--- AGREGA ESTA LÍNEA

namespace FutbolApp.Api.Models 
{
    public class Equipo 
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = string.Empty;
        public string? Ciudad { get; set; }
        public string? LogoUrl { get; set; }
        public string? Estadio { get; set; }
        public DateTime FechaCreacion { get; set; } = DateTime.UtcNow;

        // --- RELACIONES CON PROTECCIÓN ---

        [JsonIgnore] // Evita que al cargar un jugador se intente cargar el equipo y luego otra vez los jugadores
        public ICollection<Jugador> Jugadores { get; set; } = new List<Jugador>();
        
        [JsonIgnore] // Evita el bucle con el personal técnico
        public ICollection<CuerpoTecnico> Staff { get; set; } = new List<CuerpoTecnico>();
    }
}