using System;

public class Mamifero : Animal
{
    private string tipoPelo;
    private bool esDomestico;
    private string habitat;
    private string dieta;
    private int numeroCrias;

    public string TipoPelo
    {
        get { return tipoPelo; }
        set { tipoPelo = value; }
    }

    public override void HacerSonido()
    {
        Console.WriteLine($"{Nombre} (mamífero) emite un sonido característico.");
    }

    public override string ObtenerInformacion()
    {
        return base.ObtenerInformacion() + $", Tipo de pelo: {tipoPelo}";
    }
}
