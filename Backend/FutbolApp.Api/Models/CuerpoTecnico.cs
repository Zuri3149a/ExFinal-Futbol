namespace FutbolApp.Api.Models
{
    public class CuerpoTecnico
    {
        public int Id { get; set; }
        
        // Relación con Equipo
        public int? EquipoId { get; set; }
        public Equipo? Equipo { get; set; }

        public string Nombre { get; set; } = string.Empty;
        
        public string? Rol { get; set; } // DT, Asistente, Fisio
        
        public string? Licencia { get; set; }
    }
}