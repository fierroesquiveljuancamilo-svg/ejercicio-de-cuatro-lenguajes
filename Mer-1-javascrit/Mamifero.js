import { Animal } from "./Animal.js";

export class Mamifero extends Animal {
  #tipoPelo;
  #esDomestico;
  #habitat;
  #dieta;
  #numeroCrias;

  constructor(nombre, edad, especie, alimentacion, peso, tipoPelo, esDomestico, habitat, dieta, numeroCrias) {
    super(nombre, edad, especie, alimentacion, peso);
    this.#tipoPelo = tipoPelo;
    this.#esDomestico = esDomestico;
    this.#habitat = habitat;
    this.#dieta = dieta;
    this.#numeroCrias = numeroCrias;
  }

  get tipoPelo() {
    return this.#tipoPelo;
  }

  set tipoPelo(valor) {
    this.#tipoPelo = valor;
  }

  hacerSonido() {
    console.log(`${this.nombre} (mamífero) ruge o emite un sonido característico.`);
  }

  obtenerInformacion() {
    return super.obtenerInformacion() + `, Tipo de pelo: ${this.#tipoPelo}`;
  }
}
