import { Animal } from "./Animal.js";

export class Ave extends Animal {
  #envergadura;
  #puedeVolar;
  #colorPlumas;
  #tipoPico;
  #zonaHabitat;

  constructor(nombre, edad, especie, alimentacion, peso, envergadura, puedeVolar, colorPlumas, tipoPico, zonaHabitat) {
    super(nombre, edad, especie, alimentacion, peso);
    this.#envergadura = envergadura;
    this.#puedeVolar = puedeVolar;
    this.#colorPlumas = colorPlumas;
    this.#tipoPico = tipoPico;
    this.#zonaHabitat = zonaHabitat;
  }

  hacerSonido() {
    console.log(`${this.nombre} (ave) canta o emite sonidos melodiosos.`);
  }

  obtenerInformacion() {
    return super.obtenerInformacion() + `, Envergadura: ${this.#envergadura} m`;
  }
}
