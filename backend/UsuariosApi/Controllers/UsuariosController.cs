using Microsoft.AspNetCore.Mvc;
using UsuariosApi.Models;

namespace UsuariosApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UsuariosController : ControllerBase
    {
        // Banco de dados em memória (lista estática)
        // DEPOIS
        public static List<Usuario> ListaUsuarios = new List<Usuario>();
        private static List<Usuario> _usuarios => ListaUsuarios;
        private static int _proximoId = 1;

        // ─── GET /api/usuarios ────────────────────────────
        [HttpGet]
        public ActionResult<IEnumerable<Usuario>> GetTodos()
        {
            return Ok(_usuarios);
        }

        // ─── GET /api/usuarios/{id} ───────────────────────
        [HttpGet("{id}")]
        public ActionResult<Usuario> GetPorId(int id)
        {
            var usuario = _usuarios.FirstOrDefault(u => u.Id == id);
            if (usuario == null)
                return NotFound(new { mensagem = "Usuário não encontrado." });

            return Ok(usuario);
        }

        // ─── POST /api/usuarios ───────────────────────────
        [HttpPost]
        public ActionResult<Usuario> Criar([FromBody] Usuario novoUsuario)
        {
            if (string.IsNullOrWhiteSpace(novoUsuario.Nome) ||
                string.IsNullOrWhiteSpace(novoUsuario.Email) ||
                string.IsNullOrWhiteSpace(novoUsuario.Senha))
            {
                return BadRequest(new { mensagem = "Nome, email e senha são obrigatórios." });
            }

            bool emailJaExiste = _usuarios.Any(u =>
                u.Email.ToLower() == novoUsuario.Email.ToLower());

            if (emailJaExiste)
                return Conflict(new { mensagem = "Já existe um usuário com este email." });

            novoUsuario.Id = _proximoId++;
            _usuarios.Add(novoUsuario);

            return CreatedAtAction(nameof(GetPorId),
                new { id = novoUsuario.Id }, novoUsuario);
        }

        // ─── PUT /api/usuarios/{id} ───────────────────────
        [HttpPut("{id}")]
        public ActionResult<Usuario> Atualizar(int id, [FromBody] Usuario usuarioAtualizado)
        {
            var usuario = _usuarios.FirstOrDefault(u => u.Id == id);
            if (usuario == null)
                return NotFound(new { mensagem = "Usuário não encontrado." });

            if (!string.IsNullOrWhiteSpace(usuarioAtualizado.Nome))
                usuario.Nome = usuarioAtualizado.Nome;

            if (!string.IsNullOrWhiteSpace(usuarioAtualizado.Email))
                usuario.Email = usuarioAtualizado.Email;

            if (!string.IsNullOrWhiteSpace(usuarioAtualizado.Senha))
                usuario.Senha = usuarioAtualizado.Senha;

            return Ok(usuario);
        }

        // ─── DELETE /api/usuarios/{id} ────────────────────
        [HttpDelete("{id}")]
        public ActionResult Deletar(int id)
        {
            var usuario = _usuarios.FirstOrDefault(u => u.Id == id);
            if (usuario == null)
                return NotFound(new { mensagem = "Usuário não encontrado." });

            _usuarios.Remove(usuario);
            return Ok(new { mensagem = "Usuário deletado com sucesso." });
        }
    }
}