public class Cuidador {

    private String nombre;
    private int experiencia;
    private String zonaTrabajo;
    private double salario;
    private int animalesACargo;

    public Cuidador(String nombre, int experiencia, String zonaTrabajo, double salario, int animalesACargo) {
        this.nombre = nombre;
        this.experiencia = experiencia;
        this.zonaTrabajo = zonaTrabajo;
        this.salario = salario;
        this.animalesACargo = animalesACargo;
    }

    

    
    public String getNombre() { return nombre; }
    public void setSalario(double salario) { this.salario = salario; }

    
    public void alimentarAnimal(Animal a) {
        System.out.println(nombre + " alimenta a " + a.nombre);
    }

    
    public double calcularBono() {
        return salario * 0.10;
    }
}
