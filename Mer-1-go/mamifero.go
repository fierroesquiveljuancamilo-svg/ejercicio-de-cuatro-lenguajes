package main

import "fmt"

// Herencia + Polimorfismo: Mamifero implementa Animal
type Mamifero struct {
    Nombre string
    Edad   int
    Especie string
}

func (m Mamifero) MostrarInfo() {
    fmt.Printf("Mamífero: %s, Edad: %d, Especie: %s\n", m.Nombre, m.Edad, m.Especie)
}

func (m Mamifero) HacerSonido() {
    fmt.Println("El mamífero hace un sonido característico.")
}
