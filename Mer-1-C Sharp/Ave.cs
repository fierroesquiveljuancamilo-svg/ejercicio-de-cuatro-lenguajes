using System;

public class Ave : Animal
{
    protected double envergadura;
    protected bool puedeVolar;
    protected string colorPlumas;
    protected string tipoPico;
    protected string zonaHabitat;

    public double Envergadura
    {
        get { return envergadura; }
        set { envergadura = value; }
    }

    public override void HacerSonido()
    {
        Console.WriteLine($"{Nombre} (ave) canta o emite un sonido melodioso.");
    }

    public override string ObtenerInformacion()
    {
        return base.ObtenerInformacion() + $", Envergadura: {envergadura} m";
    }
}
