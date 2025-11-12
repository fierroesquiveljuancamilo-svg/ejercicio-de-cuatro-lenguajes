public class Ave extends Animal {
    
    public double envergaduraAlas;
    public boolean vuela;
    public String tipoPico;
    public String colorPlumas;
    public String canto;

    public Ave(String nombre, int edad, String especie, double peso, String habitat,
               double envergaduraAlas, boolean vuela, String tipoPico, String colorPlumas, String canto) {
        super(nombre, edad, especie, peso, habitat);
        this.envergaduraAlas = envergaduraAlas;
        this.vuela = vuela;
        this.tipoPico = tipoPico;
        this.colorPlumas = colorPlumas;
        this.canto = canto;
    }

    @Override
    public void hacerSonido() {
        System.out.println(nombre + " canta: " + canto);
    }

    public double getEnvergaduraAlas() {
        return envergaduraAlas;
    }
}
