public class Reptil extends Animal {
    
    boolean venenoso;
    double longitud;
    String tipoEscamas;
    String color;
    boolean poneHuevos;

    public Reptil(String nombre, int edad, String especie, double peso, String habitat,
                  boolean venenoso, double longitud, String tipoEscamas, String color, boolean poneHuevos) {
        super(nombre, edad, especie, peso, habitat);
        this.venenoso = venenoso;
        this.longitud = longitud;
        this.tipoEscamas = tipoEscamas;
        this.color = color;
        this.poneHuevos = poneHuevos;
    }

    @Override
    public void hacerSonido() {
        System.out.println(nombre + " hace un siseo característico.");
    }

    public boolean esVenenoso() {
        return venenoso;
    }
}
