using System;

public class Pez : Animal
{
    protected internal string TipoAgua;
    protected internal bool EsTropical;
    protected internal double LongitudCm;
    protected internal string ColorEscamas;
    protected internal bool ViveEnCardumen;

    public string TipoDeAgua
    {
        get { return TipoAgua; }
        set { TipoAgua = value; }
    }

    public override void HacerSonido()
    {
        Console.WriteLine($"{Nombre} (pez) no emite sonidos audibles.");
    }

    public override string ObtenerInformacion()
    {
        return base.ObtenerInformacion() + $", Tipo de agua: {TipoAgua}";
    }
}
