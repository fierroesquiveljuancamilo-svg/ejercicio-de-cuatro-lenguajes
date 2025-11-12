public class Pez extends Animal {
   
    protected String tipoAgua;
    protected int aletas;
    protected boolean tieneEscamas;
    protected String color;
    protected double longitud;

    public Pez(String nombre, int edad, String especie, double peso, String habitat,
               String tipoAgua, int aletas, boolean tieneEscamas, String color, double longitud) {
        super(nombre, edad, especie, peso, habitat);
        this.tipoAgua = tipoAgua;
        this.aletas = aletas;
        this.tieneEscamas = tieneEscamas;
        this.color = color;
        this.longitud = longitud;
    }

    @Override
    public void hacerSonido() {
        System.out.println(nombre + " no emite sonidos audibles.");
    }

    public String getTipoAgua() {
        return tipoAgua;
    }
}
