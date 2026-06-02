using Microsoft.AspNetCore.Mvc;
using UsuariosApi.Models;

namespace UsuariosApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        // Compartilha a mesma lista de usuários do UsuariosController
        // (lista estática = mesma instância em toda a aplicação)
        private static List<Usuario> Usuarios => UsuariosController.ListaUsuarios;

        // ─── POST /api/auth/cadastro ──────────────────────
        [HttpPost("cadastro")]
        public ActionResult<LoginResponse> Cadastro([FromBody] CadastroRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Nome) ||
                string.IsNullOrWhiteSpace(request.Email) ||
                string.IsNullOrWhiteSpace(request.Senha))
            {
                return BadRequest(new { mensagem = "Nome, email e senha são obrigatórios." });
            }

            bool emailJaExiste = Usuarios.Any(u =>
                u.Email.ToLower() == request.Email.ToLower());

            if (emailJaExiste)
                return Conflict(new { mensagem = "Já existe uma conta com este email." });

            var novoUsuario = new Usuario
            {
                Id = Usuarios.Count > 0 ? Usuarios.Max(u => u.Id) + 1 : 1,
                Nome = request.Nome,
                Email = request.Email,
                Senha = request.Senha
            };

            Usuarios.Add(novoUsuario);

            return Ok(new { mensagem = "Conta criada com sucesso! Faça login para continuar." });
        }

        // ─── POST /api/auth/login ─────────────────────────
        [HttpPost("login")]
        public ActionResult<LoginResponse> Login([FromBody] LoginRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Email) ||
                string.IsNullOrWhiteSpace(request.Senha))
            {
                return BadRequest(new { mensagem = "Email e senha são obrigatórios." });
            }

            // Verifica na lista de usuários cadastrados
            var usuario = Usuarios.FirstOrDefault(u =>
                u.Email.ToLower() == request.Email.ToLower() &&
                u.Senha == request.Senha);

            // Admin fixo como fallback
            if (usuario == null &&
                request.Email == "admin@ifaci.com" &&
                request.Senha == "admin123")
            {
                return Ok(new LoginResponse
                {
                    Token = "token-simulado-admin",
                    Nome = "Administrador",
                    Email = request.Email
                });
            }

            if (usuario == null)
                return Unauthorized(new { mensagem = "Email ou senha incorretos." });

            return Ok(new LoginResponse
            {
                Token = $"token-{usuario.Id}-{DateTime.Now.Ticks}",
                Nome = usuario.Nome,
                Email = usuario.Email
            });
        }
    }

    public class LoginRequest
    {
        public string Email { get; set; } = string.Empty;
        public string Senha { get; set; } = string.Empty;
    }

    public class CadastroRequest
    {
        public string Nome { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Senha { get; set; } = string.Empty;
    }

    public class LoginResponse
    {
        public string Token { get; set; } = string.Empty;
        public string Nome { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
    }
}