namespace FutbolApp.Api.Models // <--- ESTA ES LA PIEZA QUE FALTA
{
    public class Jugador 
    {
        public int Id { get; set; }
        public int? EquipoId { get; set; }
        public Equipo? Equipo { get; set; } // Propiedad de navegación
        
        public string Nombre { get; set; } = string.Empty;
        public string? Posicion { get; set; }
        public int Edad { get; set; }
        public string? Nacionalidad { get; set; }
        public int NumeroCamiseta { get; set; }
    }
}