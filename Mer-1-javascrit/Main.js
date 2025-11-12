import { Mamifero } from "./Mamifero.js";
import { Ave } from "./Ave.js";
import { Reptil } from "./Reptil.js";
import { Pez } from "./Pez.js";
import { Cuidador } from "./Cuidador.js";

const leon = new Mamifero("León", 8, "Felino", "Carnívoro", 190, "Corto", false, "Sabana", "Carne", 2);
leon.hacerSonido();
console.log(leon.obtenerInformacion());

const aguila = new Ave("Águila", 5, "Ave rapaz", "Carnívoro", 6, 2.3, true, "Marrón", "Ganchudo", "Montañas");
aguila.hacerSonido();
console.log(aguila.obtenerInformacion());

const serpiente = new Reptil("Serpiente", 3, "Reptil", "Carnívoro", 15, true, "Escamosa", "Cálida", 2, true);
serpiente.hacerSonido();
console.log(serpiente.obtenerInformacion());

const pez = new Pez("Pez Payaso", 1, "Pez", "Omnívoro", 0.2, "Salada", true, 10, "Naranja", true);
pez.hacerSonido();
console.log(pez.obtenerInformacion());

const cuidador = new Cuidador("Carlos", 30, "Mañana", 5, "Zona Mamíferos");
cuidador.alimentarAnimales();
console.log(cuidador.obtenerDatos());
