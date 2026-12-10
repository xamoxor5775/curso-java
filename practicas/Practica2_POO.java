import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * Práctica 2 · POO
 * CuentaBancaria con encapsulamiento, y figuras con interfaz + herencia.
 *   javac -encoding UTF-8 Practica2_POO.java
 *   java Practica2_POO
 */
class CuentaBancaria {
    private double saldo;

    public CuentaBancaria(double saldoInicial) {
        this.saldo = saldoInicial;
    }

    public double getSaldo() {
        return saldo;
    }

    public void depositar(double monto) {
        // TODO 1: suma el monto solo si es mayor que 0.
    }

    public boolean retirar(double monto) {
        // TODO 2: si alcanza, resta y retorna true. Si no, retorna false y no cambia el saldo.
        return false;
    }
}

interface Figura {
    double area();
}

class Rectangulo implements Figura {
    protected double base;
    protected double altura;

    public Rectangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    public double area() {
        // TODO 3: base por altura.
        return 0;
    }
}

class Cuadrado extends Rectangulo {
    public Cuadrado(double lado) {
        super(lado, lado);
    }
}

class Circulo implements Figura {
    private double radio;

    public Circulo(double radio) {
        this.radio = radio;
    }

    public double area() {
        // TODO 4: π × r². Math.PI es la constante π.
        return 0;
    }
}

public class Practica2_POO {

    static double areaTotal(List<Figura> lista) {
        // TODO 5: suma f.area() de cada figura. No mires de qué clase concreta es.
        return 0;
    }

    static void linea(boolean ok, String msg) {
        System.out.println((ok ? "OK " : "FALTA ") + msg);
    }

    static String dos(double x) {
        return String.format(Locale.US, "%.2f", x);
    }

    public static void main(String[] args) {
        System.out.println("=== Práctica 2: POO ===");
        int ok = 0;

        CuentaBancaria deposito = new CuentaBancaria(1000);
        deposito.depositar(500);
        deposito.depositar(-100);
        boolean t1 = Math.abs(deposito.getSaldo() - 1500) < 0.001;
        linea(t1, "TODO 1 depositar(500) suma; depositar(-100) se ignora");
        if (t1) ok++;

        CuentaBancaria retiro = new CuentaBancaria(1000);
        boolean pudo = retiro.retirar(300);
        double saldo = retiro.getSaldo();
        boolean rechazo = !retiro.retirar(5000) && Math.abs(retiro.getSaldo() - saldo) < 0.001;
        boolean t2 = pudo && Math.abs(saldo - 700) < 0.001 && rechazo;
        linea(t2, "TODO 2 retirar(300) ok; retirar(5000) rechazado");
        if (t2) ok++;

        Rectangulo rect = new Rectangulo(2, 3);
        Cuadrado cuadrado = new Cuadrado(4);
        Circulo circulo = new Circulo(1);
        boolean t3 = Math.abs(rect.area() - 6.0) < 0.001;
        linea(t3, "TODO 3 Rectangulo(2, 3).area() = 6.0");
        if (t3) ok++;

        boolean t3b = Math.abs(cuadrado.area() - 16.0) < 0.001;
        linea(t3b, "TODO 3 (herencia) Cuadrado(4).area() = 16.0");
        if (t3b) ok++;

        boolean t4 = Math.abs(circulo.area() - Math.PI) < 0.000001;
        linea(t4, "TODO 4 Circulo(1).area() = 3.14159...");
        if (t4) ok++;

        List<Figura> figuras = new ArrayList<>();
        figuras.add(rect);
        figuras.add(cuadrado);
        figuras.add(circulo);
        double total = areaTotal(figuras);
        boolean t5 = Math.abs(total - (6 + 16 + Math.PI)) < 0.0001;
        linea(t5, "TODO 5 areaTotal = 6 + 16 + 3.14159 = 25.14159...");
        if (t5) ok++;

        System.out.println("-- Polimorfismo en acción --");
        System.out.println("Rectángulo área = " + dos(rect.area()));
        System.out.println("Cuadrado área = " + dos(cuadrado.area()));
        System.out.println("Círculo área = " + dos(circulo.area()));

        System.out.print("Resultado: " + ok + "/6 OK");
        if (ok == 6) System.out.print(" ¡Excelente!");
        System.out.println();
    }
}
