import { Animal } from "./Animal.js";

export class Pez extends Animal {
  #tipoAgua;
  #esTropical;
  #longitudCm;
  #colorEscamas;
  #viveEnCardumen;

  constructor(nombre, edad, especie, alimentacion, peso, tipoAgua, esTropical, longitudCm, colorEscamas, viveEnCardumen) {
    super(nombre, edad, especie, alimentacion, peso);
    this.#tipoAgua = tipoAgua;
    this.#esTropical = esTropical;
    this.#longitudCm = longitudCm;
    this.#colorEscamas = colorEscamas;
    this.#viveEnCardumen = viveEnCardumen;
  }

  hacerSonido() {
    console.log(`${this.nombre} (pez) no emite sonidos audibles.`);
  }

  obtenerInformacion() {
    return super.obtenerInformacion() + `, Tipo de agua: ${this.#tipoAgua}`;
  }
}

