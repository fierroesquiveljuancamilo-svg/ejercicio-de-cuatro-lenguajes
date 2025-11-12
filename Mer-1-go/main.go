package main

func main() {
    // Crear animales
    leon := Mamifero{Nombre: "León", Edad: 8, Especie: "Felino"}
    loro := Ave{Nombre: "Loro", Edad: 3, PuedeVolar: true}
    pez := Pez{Nombre: "Nemo", Edad: 1, TipoAgua: "Salada"}

    // Crear cuidador
    cuidador := NuevoCuidador("Carlos Pérez", 35, 10, "Zona Mamíferos")

    // Mostrar información
    leon.MostrarInfo()
    leon.HacerSonido()

    loro.MostrarInfo()
    loro.HacerSonido()

    pez.MostrarInfo()
    pez.HacerSonido()

    cuidador.MostrarInfo()
}
