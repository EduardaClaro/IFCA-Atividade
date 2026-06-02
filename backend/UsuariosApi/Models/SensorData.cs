namespace UsuariosApi.Models
{
    public class SensorData
    {
        public double Temperatura { get; set; } = 0;
        public bool EspLigado { get; set; } = false;
        public double Velocidade { get; set; } = 0;
        public bool TravaAberta { get; set; } = false;
        public double Pressao { get; set; } = 0;
        public DateTime UltimaAtualizacao { get; set; } = DateTime.Now;
    }

    public class ComandoEscrita
    {
        public bool? AbrirTrava { get; set; }
        public double? Velocidade { get; set; }
    }
}