import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * Hoja de ejercicios del repaso, resuelta.
 *   javac -encoding UTF-8 Ejercicios.java
 *   java Ejercicios
 */
public class Ejercicios {

    static int contarPares(int[] a) {
        int n = 0;
        for (int x : a) {
            if (x % 2 == 0) n++;
        }
        return n;
    }

    static int sumaDiagonal(int[][] m) {
        int suma = 0;
        for (int i = 0; i < m.length; i++) suma += m[i][i];
        return suma;
    }

    static String invertirConPila(String s) {
        Deque<Character> pila = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) pila.push(s.charAt(i));
        StringBuilder sb = new StringBuilder();
        while (!pila.isEmpty()) sb.append(pila.pop());
        return sb.toString();
    }

    static Character primerNoRepetido(String s) {
        Map<Character, Integer> frec = new HashMap<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            frec.put(c, frec.getOrDefault(c, 0) + 1);
        }
        for (int i = 0; i < s.length(); i++) {
            if (frec.get(s.charAt(i)) == 1) return s.charAt(i);
        }
        return null;
    }

    static boolean tieneDuplicados(int[] a) {
        Set<Integer> vistos = new HashSet<>();
        for (int x : a) {
            if (!vistos.add(x)) return true;
        }
        return false;
    }

    static double totalAPagar(List<Pagable> lista) {
        double total = 0;
        for (Pagable p : lista) total += p.calcularPago();
        return total;
    }

    public static void main(String[] args) {
        System.out.println("1 contarPares({1,2,3,4,6}) = " + contarPares(new int[] {1, 2, 3, 4, 6}));
        System.out.println("2 sumaDiagonal = " + sumaDiagonal(new int[][] {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}));

        List<Figura> figuras = new ArrayList<>();
        figuras.add(new Circulo(1));
        figuras.add(new Rectangulo(2, 3));
        for (Figura f : figuras) {
            System.out.println("3 " + f.getClass().getSimpleName() + " área = " + f.area());
        }

        List<Pagable> pagos = new ArrayList<>();
        pagos.add(new Empleado(800000));
        pagos.add(new Factura(100000));
        System.out.println("4 totalAPagar = " + totalAPagar(pagos));

        System.out.println("5b bubble descendente de {4,3,8,1}:");
        int[] desc = {4, 3, 8, 1};
        bubbleDescendente(desc);
        System.out.println(java.util.Arrays.toString(desc));

        ListaSimple lista = new ListaSimple();
        lista.agregarAlFinal(1);
        lista.agregarAlFinal(2);
        lista.agregarAlFinal(3);
        System.out.println("6 antes: " + lista + " tamaño " + lista.contar());
        lista.invertir();
        System.out.println("6 después: " + lista);

        System.out.println("7 invertir(\"hola\") = " + invertirConPila("hola"));
        System.out.println("8a primerNoRepetido(\"programar\") = " + primerNoRepetido("programar"));
        System.out.println("8a primerNoRepetido(\"aabb\") = " + primerNoRepetido("aabb"));
        System.out.println("8b tieneDuplicados({1,2,1}) = " + tieneDuplicados(new int[] {1, 2, 1}));
    }

    static void bubbleDescendente(int[] a) {
        int n = a.length;
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - 1 - i; j++) {
                if (a[j] < a[j + 1]) {
                    int tmp = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = tmp;
                }
            }
        }
    }
}

abstract class Figura {
    abstract double area();
}

class Circulo extends Figura {
    private double radio;

    Circulo(double radio) {
        this.radio = radio;
    }

    double area() {
        return Math.PI * radio * radio;
    }
}

class Rectangulo extends Figura {
    private double base;
    private double altura;

    Rectangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    double area() {
        return base * altura;
    }
}

interface Pagable {
    double calcularPago();
}

class Empleado implements Pagable {
    private double sueldo;

    Empleado(double sueldo) {
        this.sueldo = sueldo;
    }

    public double calcularPago() {
        return sueldo;
    }
}

class Factura implements Pagable {
    private double neto;

    Factura(double neto) {
        this.neto = neto;
    }

    public double calcularPago() {
        return neto * 1.19;
    }
}

class NodoEj {
    int dato;
    NodoEj sig;

    NodoEj(int dato) {
        this.dato = dato;
    }
}

class ListaSimple {
    private NodoEj cabeza;

    void agregarAlFinal(int x) {
        NodoEj nuevo = new NodoEj(x);
        if (cabeza == null) {
            cabeza = nuevo;
            return;
        }
        NodoEj act = cabeza;
        while (act.sig != null) act = act.sig;
        act.sig = nuevo;
    }

    int contar() {
        int n = 0;
        for (NodoEj act = cabeza; act != null; act = act.sig) n++;
        return n;
    }

    void invertir() {
        NodoEj prev = null;
        NodoEj act = cabeza;
        while (act != null) {
            NodoEj sig = act.sig;
            act.sig = prev;
            prev = act;
            act = sig;
        }
        cabeza = prev;
    }

    public String toString() {
        StringBuilder sb = new StringBuilder();
        for (NodoEj act = cabeza; act != null; act = act.sig) {
            sb.append(act.dato).append(" -> ");
        }
        sb.append("null");
        return sb.toString();
    }
}
