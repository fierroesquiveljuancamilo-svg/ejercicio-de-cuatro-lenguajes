public class Main {
    public static void main(String[] args) {
        
        Mamifero perro = new Mamifero("Firulais", 5, "Canino", 20.5, "Doméstico",
                "Corto", true, 4, "Marrón", true);

        Ave loro = new Ave("Loro", 2, "Ave Tropical", 1.1, "Selva",
                0.5, true, "Curvo", "Verde", "¡Hola!");

        Reptil serpiente = new Reptil("Cobra", 3, "Reptil", 3.2, "Desierto",
                true, 1.8, "Grandes", "Amarillo", true);

        Pez pez = new Pez("Nemo", 1, "Pez Payaso", 0.2, "Océano",
                "Agua salada", 4, true, "Naranja", 0.1);

        Cuidador cuidador = new Cuidador("Carlos", 8, "Zona A", 2500.0, 10);

        
        System.out.println("--- INFORMACIÓN ---");
        System.out.println(perro.obtenerInfo());
        System.out.println(loro.obtenerInfo());
        System.out.println(serpiente.obtenerInfo());
        System.out.println(pez.obtenerInfo());

        System.out.println("\n--- SONIDOS ---");
        perro.hacerSonido();
        loro.hacerSonido();
        serpiente.hacerSonido();
        pez.hacerSonido();

        System.out.println("\n--- ACCIONES DEL CUIDADOR ---");
        cuidador.alimentarAnimal(perro);
        cuidador.alimentarAnimal(loro);
        cuidador.alimentarAnimal(serpiente);
        cuidador.alimentarAnimal(pez);

        System.out.println("\nBono del cuidador: " + cuidador.calcularBono());
    }
}
