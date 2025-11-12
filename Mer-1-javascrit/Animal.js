// Clase madre (Abstracción)
export class Animal {
  nombre;
  edad;
  especie;
  alimentacion;
  peso;

  constructor(nombre, edad, especie, alimentacion, peso) {
    this.nombre = nombre;
    this.edad = edad;
    this.especie = especie;
    this.alimentacion = alimentacion;
    this.peso = peso;
  }

  hacerSonido() {
    console.log("El animal hace un sonido genérico.");
  }

  obtenerInformacion() {
    return `Nombre: ${this.nombre}, Especie: ${this.especie}`;
  }
}
