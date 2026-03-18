using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using FutbolApp.Api.Data;
using FutbolApp.Api.Models;

namespace FutbolApp.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CuerpoTecnicoController : ControllerBase
    {
        private readonly AppDbContext _context;

        // Inyección de dependencias única (sin ambigüedades)
        public CuerpoTecnicoController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/CuerpoTecnico
        [HttpGet]
        public async Task<ActionResult<IEnumerable<CuerpoTecnico>>> GetStaff()
        {
            return await _context.CuerposTecnicos
                .Include(s => s.Equipo) // Trae la info del equipo asociado
                .ToListAsync();
        }

        // GET: api/CuerpoTecnico/5
        [HttpGet("{id}")]
        public async Task<ActionResult<CuerpoTecnico>> GetStaffMember(int id)
        {
            var staff = await _context.CuerposTecnicos
                .Include(s => s.Equipo)
                .FirstOrDefaultAsync(s => s.Id == id);

            if (staff == null) return NotFound();

            return staff;
        }

        // POST: api/CuerpoTecnico
        [HttpPost]
        public async Task<ActionResult<CuerpoTecnico>> PostStaff(CuerpoTecnico staff)
        {
            _context.CuerposTecnicos.Add(staff);
            await _context.SaveChangesAsync();

            // Retorna 201 Created con la ubicación del nuevo recurso
            return CreatedAtAction(nameof(GetStaffMember), new { id = staff.Id }, staff);
        }

        // PUT: api/CuerpoTecnico/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutStaff(int id, CuerpoTecnico staff)
        {
            if (id != staff.Id) return BadRequest("El ID no coincide");

            _context.Entry(staff).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!StaffExists(id)) return NotFound();
                throw;
            }

            return NoContent();
        }

        // DELETE: api/CuerpoTecnico/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteStaff(int id)
        {
            var staff = await _context.CuerposTecnicos.FindAsync(id);
            if (staff == null) return NotFound();

            _context.CuerposTecnicos.Remove(staff);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool StaffExists(int id)
        {
            return _context.CuerposTecnicos.Any(e => e.Id == id);
        }
    }
}