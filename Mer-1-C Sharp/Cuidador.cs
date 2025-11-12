using System;

public class Cuidador
{
    private string nombre;
    private int edad;
    private string turno;
    private int experienciaAnios;
    private string zonaAsignada;

    public string Nombre
    {
        get { return nombre; }
        set { nombre = value; }
    }

    public void AlimentarAnimales()
    {
        Console.WriteLine($"{nombre} está alimentando a los animales.");
    }

    public string ObtenerDatos()
    {
        return $"Cuidador: {nombre}, Zona: {zonaAsignada}, Turno: {turno}";
    }
}
