using Microsoft.OpenApi.Models;

var builder = WebApplication.CreateBuilder(args);

// Adicionar controllers
builder.Services.AddControllers();

// Configurar CORS (permite o frontend Next.js conectar)
builder.Services.AddCors(options =>
{
    options.AddPolicy("PermitirFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// Configurar Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "API de Usuários",
        Version = "v1",
        Description = "CRUD completo de usuários — IFACI"
    });
});

var app = builder.Build();

// Ativar Swagger sempre (inclusive em produção para fins de avaliação)
app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "API de Usuários v1");
    c.RoutePrefix = "swagger";
});

app.UseCors("PermitirFrontend");
app.UseAuthorization();
app.MapControllers();

app.Run();