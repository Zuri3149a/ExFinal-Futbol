using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using FutbolApp.Api.Data;
using FutbolApp.Api.Models;

namespace FutbolApp.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class JugadoresController : ControllerBase
    {
        private readonly AppDbContext _context;

        public JugadoresController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Jugadores?equipoId=1
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Jugador>>> GetJugadores([FromQuery] int? equipoId)
        {
            var query = _context.Jugadores.Include(j => j.Equipo).AsQueryable();
            
            if (equipoId.HasValue) 
            {
                query = query.Where(j => j.EquipoId == equipoId);
            }
            
            return await query.ToListAsync();
        }

        // GET: api/Jugadores/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Jugador>> GetJugador(int id)
        {
            var jugador = await _context.Jugadores
                .Include(j => j.Equipo)
                .FirstOrDefaultAsync(j => j.Id == id);

            if (jugador == null) return NotFound();

            return jugador;
        }

        // POST: api/Jugadores
        [HttpPost]
        public async Task<ActionResult<Jugador>> PostJugador(Jugador jugador)
        {
            _context.Jugadores.Add(jugador);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetJugador), new { id = jugador.Id }, jugador);
        }

        // PUT: api/Jugadores/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutJugador(int id, Jugador jugador)
        {
            if (id != jugador.Id) return BadRequest("El ID no coincide");

            _context.Entry(jugador).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!JugadorExists(id)) return NotFound();
                throw;
            }

            return NoContent();
        }

        // DELETE: api/Jugadores/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteJugador(int id)
        {
            var jugador = await _context.Jugadores.FindAsync(id);
            if (jugador == null) return NotFound();

            _context.Jugadores.Remove(jugador);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool JugadorExists(int id)
        {
            return _context.Jugadores.Any(e => e.Id == id);
        }
    }
}