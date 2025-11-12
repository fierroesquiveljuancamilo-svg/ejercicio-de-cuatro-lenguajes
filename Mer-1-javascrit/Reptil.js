import { Animal } from "./Animal.js";

export class Reptil extends Animal {
  #esVenenoso;
  #tipoPiel;
  #zonaClimatica;
  #longitud;
  #poneHuevos;

  constructor(nombre, edad, especie, alimentacion, peso, esVenenoso, tipoPiel, zonaClimatica, longitud, poneHuevos) {
    super(nombre, edad, especie, alimentacion, peso);
    this.#esVenenoso = esVenenoso;
    this.#tipoPiel = tipoPiel;
    this.#zonaClimatica = zonaClimatica;
    this.#longitud = longitud;
    this.#poneHuevos = poneHuevos;
  }

  hacerSonido() {
    console.log(`${this.nombre} (reptil) emite un siseo o rugido bajo.`);
  }

  obtenerInformacion() {
    return super.obtenerInformacion() + `, Venenoso: ${this.#esVenenoso}`;
  }
}
