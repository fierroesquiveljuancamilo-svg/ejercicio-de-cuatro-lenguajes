using System;

public class Program
{
    public static void Main()
    {
        Mamifero leon = new Mamifero();
        leon.Nombre = "León";
        leon.TipoPelo = "Corto";
        leon.HacerSonido();
        Console.WriteLine(leon.ObtenerInformacion());

        Ave aguila = new Ave();
        aguila.Nombre = "Águila";
        aguila.Envergadura = 2.3;
        aguila.HacerSonido();
        Console.WriteLine(aguila.ObtenerInformacion());

        Reptil serpiente = new Reptil();
        serpiente.Nombre = "Serpiente";
        serpiente.EsVenenoso = true;
        serpiente.HacerSonido();
        Console.WriteLine(serpiente.ObtenerInformacion());

        Pez pez = new Pez();
        pez.Nombre = "Pez Payaso";
        pez.TipoAgua = "Salada";
        pez.HacerSonido();
        Console.WriteLine(pez.ObtenerInformacion());

        Cuidador cuidador = new Cuidador();
        cuidador.Nombre = "Carlos";
        cuidador.AlimentarAnimales();
        Console.WriteLine(cuidador.ObtenerDatos());
    }
}
