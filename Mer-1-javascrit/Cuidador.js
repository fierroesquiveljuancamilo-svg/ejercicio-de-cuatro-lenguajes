export class Cuidador {
  #nombre;
  #edad;
  #turno;
  #experienciaAnios;
  #zonaAsignada;

  constructor(nombre, edad, turno, experienciaAnios, zonaAsignada) {
    this.#nombre = nombre;
    this.#edad = edad;
    this.#turno = turno;
    this.#experienciaAnios = experienciaAnios;
    this.#zonaAsignada = zonaAsignada;
  }

  alimentarAnimales() {
    console.log(`${this.#nombre} está alimentando a los animales.`);
  }

  obtenerDatos() {
    return `Cuidador: ${this.#nombre}, Zona: ${this.#zonaAsignada}, Turno: ${this.#turno}`;
  }
}
