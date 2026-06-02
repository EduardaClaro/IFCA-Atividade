using Microsoft.AspNetCore.Mvc;
using UsuariosApi.Models;

namespace UsuariosApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DispositivosController : ControllerBase
    {
        private static List<Dispositivo> _dispositivos = new List<Dispositivo>();
        private static int _proximoId = 1;

        // GET /api/dispositivos
        [HttpGet]
        public ActionResult<IEnumerable<Dispositivo>> GetTodos()
        {
            return Ok(_dispositivos);
        }

        // GET /api/dispositivos/{id}
        [HttpGet("{id}")]
        public ActionResult<Dispositivo> GetPorId(int id)
        {
            var dispositivo = _dispositivos.FirstOrDefault(d => d.Id == id);
            if (dispositivo == null)
                return NotFound(new { mensagem = "Dispositivo não encontrado." });
            return Ok(dispositivo);
        }

        // POST /api/dispositivos
        [HttpPost]
        public ActionResult<Dispositivo> Criar([FromBody] Dispositivo novoDispositivo)
        {
            if (string.IsNullOrWhiteSpace(novoDispositivo.Nome))
                return BadRequest(new { mensagem = "Nome é obrigatório." });

            novoDispositivo.Id = _proximoId++;
            _dispositivos.Add(novoDispositivo);
            return CreatedAtAction(nameof(GetPorId), new { id = novoDispositivo.Id }, novoDispositivo);
        }

        // PUT /api/dispositivos/{id}
        [HttpPut("{id}")]
        public ActionResult<Dispositivo> Atualizar(int id, [FromBody] Dispositivo atualizado)
        {
            var dispositivo = _dispositivos.FirstOrDefault(d => d.Id == id);
            if (dispositivo == null)
                return NotFound(new { mensagem = "Dispositivo não encontrado." });

            if (!string.IsNullOrWhiteSpace(atualizado.Nome)) dispositivo.Nome = atualizado.Nome;
            if (!string.IsNullOrWhiteSpace(atualizado.Tipo)) dispositivo.Tipo = atualizado.Tipo;
            if (!string.IsNullOrWhiteSpace(atualizado.Ip)) dispositivo.Ip = atualizado.Ip;
            dispositivo.Ativo = atualizado.Ativo;

            return Ok(dispositivo);
        }

        // DELETE /api/dispositivos/{id}
        [HttpDelete("{id}")]
        public ActionResult Deletar(int id)
        {
            var dispositivo = _dispositivos.FirstOrDefault(d => d.Id == id);
            if (dispositivo == null)
                return NotFound(new { mensagem = "Dispositivo não encontrado." });

            _dispositivos.Remove(dispositivo);
            return Ok(new { mensagem = "Dispositivo deletado com sucesso." });
        }
    }
}