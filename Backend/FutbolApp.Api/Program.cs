using Microsoft.EntityFrameworkCore;
using FutbolApp.Api.Data;

var builder = WebApplication.CreateBuilder(args);

// 1. Configuración de la Base de Datos (PostgreSQL)
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(connectionString));

// 2. Configuración de CORS (Vital para que React pueda entrar)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy => policy.AllowAnyOrigin() // En producción aquí pondrías la URL de tu web
                        .AllowAnyMethod()
                        .AllowAnyHeader());
});

// 3. Servicios básicos de API
// Busca esta línea y déjala así:
builder.Services.AddControllers()
    .AddJsonOptions(options => 
    {
        options.JsonSerializerOptions.ReferenceHandler = System.Text.Json.Serialization.ReferenceHandler.IgnoreCycles;
    });

// 4. Swagger/OpenAPI (Para probar tus endpoints fácilmente)
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// --- CONFIGURACIÓN DEL MIDDLEWARE ---

// Habilitar Swagger siempre en este proyecto para facilitar tu evaluación
app.UseSwagger();
app.UseSwaggerUI();

// Importante: El orden importa. CORS debe ir antes de MapControllers
app.UseCors("AllowReactApp");

app.UseAuthorization();

app.MapControllers();

app.Run();