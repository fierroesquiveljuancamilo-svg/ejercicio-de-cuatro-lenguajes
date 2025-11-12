public abstract class Animal {
   
    protected String nombre;
    protected int edad;
    protected String especie;
    protected double peso;
    protected String habitat;

    public Animal(String nombre, int edad, String especie, double peso, String habitat) {
        this.nombre = nombre;
        this.edad = edad;
        this.especie = especie;
        this.peso = peso;
        this.habitat = habitat;
    }

    
    public abstract void hacerSonido();

    
    public String obtenerInfo() {
        return "Animal: " + nombre + " (" + especie + "), hábitat: " + habitat;
    }
}
