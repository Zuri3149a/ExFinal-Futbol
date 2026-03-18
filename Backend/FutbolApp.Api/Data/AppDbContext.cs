using Microsoft.EntityFrameworkCore;
using FutbolApp.Api.Models;

namespace FutbolApp.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Equipo> Equipos { get; set; }
        public DbSet<Jugador> Jugadores { get; set; }
        public DbSet<CuerpoTecnico> CuerposTecnicos { get; set; }
        public DbSet<Partido> Partidos { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            
            // Mapeo de nombres de tablas a minúsculas para PostgreSQL
            modelBuilder.Entity<Equipo>().ToTable("equipos");
            modelBuilder.Entity<Jugador>().ToTable("jugadores");
            modelBuilder.Entity<CuerpoTecnico>().ToTable("cuerpo_tecnico");
            modelBuilder.Entity<Partido>().ToTable("partidos");

            // Configuración para la relación del Equipo Local
            modelBuilder.Entity<Partido>()
                .HasOne(p => p.EquipoLocal)
                .WithMany()
                .HasForeignKey(p => p.EquipoLocalId)
                .OnDelete(DeleteBehavior.Restrict); // Evita borrados accidentales en cascada

            // Configuración para la relación del Equipo Visitante
            modelBuilder.Entity<Partido>()
                .HasOne(p => p.EquipoVisitante)
                .WithMany()
                .HasForeignKey(p => p.EquipoVisitanteId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}