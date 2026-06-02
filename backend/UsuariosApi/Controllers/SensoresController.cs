using Microsoft.AspNetCore.Mvc;
using UsuariosApi.Models;

namespace UsuariosApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SensoresController : ControllerBase
    {
        // Estado simulado dos sensores (em produção viria de um ESP32/OPC-UA)
        private static SensorData _estado = new SensorData
        {
            Temperatura = 23.5,
            EspLigado = true,
            Velocidade = 0,
            TravaAberta = false,
            Pressao = 101.3,
            UltimaAtualizacao = DateTime.Now
        };

        // GET /api/sensores — lê estado atual
        [HttpGet]
        public ActionResult<SensorData> GetEstado()
        {
            // Simula variação de temperatura e pressão a cada leitura
            _estado.Temperatura = Math.Round(20 + new Random().NextDouble() * 10, 1);
            _estado.Pressao = Math.Round(100 + new Random().NextDouble() * 5, 1);
            _estado.UltimaAtualizacao = DateTime.Now;
            return Ok(_estado);
        }

        // POST /api/sensores/escrever — envia comandos
        [HttpPost("escrever")]
        public ActionResult Escrever([FromBody] ComandoEscrita comando)
        {
            if (comando.AbrirTrava.HasValue)
                _estado.TravaAberta = comando.AbrirTrava.Value;

            if (comando.Velocidade.HasValue)
            {
                if (comando.Velocidade < 0 || comando.Velocidade > 100)
                    return BadRequest(new { mensagem = "Velocidade deve estar entre 0 e 100." });
                _estado.Velocidade = comando.Velocidade.Value;
            }

            _estado.UltimaAtualizacao = DateTime.Now;
            return Ok(new { mensagem = "Comando enviado com sucesso.", estado = _estado });
        }

        // POST /api/sensores/ligar — liga/desliga ESP
        [HttpPost("ligar")]
        public ActionResult AlternarEsp()
        {
            _estado.EspLigado = !_estado.EspLigado;
            _estado.UltimaAtualizacao = DateTime.Now;
            return Ok(new { mensagem = $"ESP {(_estado.EspLigado ? "ligado" : "desligado")}.", estado = _estado });
        }

        // POST /api/sensores/atualizar — recebe dados do Node-RED
        [HttpPost("atualizar")]
        public ActionResult Atualizar([FromBody] SensorData novoEstado)
        {
            _estado.Temperatura = novoEstado.Temperatura;
            _estado.EspLigado = novoEstado.EspLigado;
            _estado.Velocidade = novoEstado.Velocidade;
            _estado.TravaAberta = novoEstado.TravaAberta;
            _estado.Pressao = novoEstado.Pressao;
            _estado.UltimaAtualizacao = DateTime.Now;

            return Ok(new { mensagem = "Sensores atualizados pelo Node-RED.", estado = _estado });
        }
    }
}