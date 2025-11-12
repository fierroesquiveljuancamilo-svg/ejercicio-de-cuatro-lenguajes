using System;

internal class Reptil : Animal
{
    internal bool EsVenenoso;
    internal string TipoPiel;
    internal string ZonaClimatica;
    internal int Longitud;
    internal bool PoneHuevos;

    public bool EsReptilVenenoso
    {
        get { return EsVenenoso; }
        set { EsVenenoso = value; }
    }

    public override void HacerSonido()
    {
        Console.WriteLine($"{Nombre} (reptil) emite un siseo o rugido bajo.");
    }

    public override string ObtenerInformacion()
    {
        return base.ObtenerInformacion() + $", Venenoso: {EsVenenoso}";
    }
}
