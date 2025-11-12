package main

import "fmt"

// Encapsulamiento: Campos privados con funciones públicas para acceso controlado
type Cuidador struct {
    nombre           string
    edad             int
    experienciaAnios int
    zonaAsignada     string
}

// Constructor (Go no tiene constructores formales, se hace con función)
func NuevoCuidador(nombre string, edad int, exp int, zona string) Cuidador {
    return Cuidador{
        nombre:           nombre,
        edad:             edad,
        experienciaAnios: exp,
        zonaAsignada:     zona,
    }
}

// Métodos públicos (Getters)
func (c Cuidador) GetNombre() string {
    return c.nombre
}

func (c Cuidador) GetEdad() int {
    return c.edad
}

// Método
func (c Cuidador) MostrarInfo() {
    fmt.Printf("Cuidador: %s, Edad: %d, Experiencia: %d años, Zona: %s\n",
        c.nombre, c.edad, c.experienciaAnios, c.zonaAsignada)
}
