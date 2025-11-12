package main

import "fmt"

// Polimorfismo: Pez implementa Animal
type Pez struct {
    Nombre  string
    Edad    int
    TipoAgua string
}

func (p Pez) MostrarInfo() {
    fmt.Printf("Pez: %s, Edad: %d, Tipo de agua: %s\n", p.Nombre, p.Edad, p.TipoAgua)
}

func (p Pez) HacerSonido() {
    fmt.Println("El pez no emite sonidos audibles.")
}
