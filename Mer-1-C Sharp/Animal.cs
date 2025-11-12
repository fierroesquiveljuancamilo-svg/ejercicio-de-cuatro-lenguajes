using System;

public abstract class Animal
{
    // 5 atributos públicos
    public string Nombre;
    public int Edad;
    public string Especie;
    public string Alimentacion;
    public double Peso;

    // Encapsulamiento
    public string NombreAnimal
    {
        get { return Nombre; }
        set { Nombre = value; }
    }

    // Método sin retorno
    public virtual void HacerSonido()
    {
        Console.WriteLine("El animal hace un sonido genérico.");
    }

    // Método con retorno
    public virtual string ObtenerInformacion()
    {
        return $"Nombre: {Nombre}, Especie: {Especie}";
    }
}
