public class Mamifero extends Animal {
    
    private String tipoPelo;
    private boolean domestico;
    private int numeroPatas;
    private String color;
    private boolean amamanta;

    public Mamifero(String nombre, int edad, String especie, double peso, String habitat,
                    String tipoPelo, boolean domestico, int numeroPatas, String color, boolean amamanta) {
        super(nombre, edad, especie, peso, habitat);
        this.tipoPelo = tipoPelo;
        this.domestico = domestico;
        this.numeroPatas = numeroPatas;
        this.color = color;
        this.amamanta = amamanta;
    }

   
    @Override
    public void hacerSonido() {
        System.out.println(nombre + " emite un sonido mamífero.");
    }


    public String getTipoPelo() {
        return tipoPelo;
    }
}

