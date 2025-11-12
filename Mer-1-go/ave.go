package main

import "fmt"

// Polimorfismo: Ave implementa Animal
type Ave struct {
    Nombre   string
    Edad     int
    PuedeVolar bool
}

func (a Ave) MostrarInfo() {
    fmt.Printf("Ave: %s, Edad: %d, Puede volar: %t\n", a.Nombre, a.Edad, a.PuedeVolar)
}

func (a Ave) HacerSonido() {
    fmt.Println("El ave canta alegremente.")
}
