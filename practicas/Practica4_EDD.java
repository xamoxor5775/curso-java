import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;

/**
 * Práctica 4 · Estructuras de datos
 * Lista, pila y cola con nodos, más HashMap y HashSet.
 *   javac -encoding UTF-8 Practica4_EDD.java
 *   java Practica4_EDD
 */
class Nodo<T> {
    T dato;
    Nodo<T> sig;

    Nodo(T dato) {
        this(dato, null);
    }

    Nodo(T dato, Nodo<T> sig) {
        this.dato = dato;
        this.sig = sig;
    }
}

class ListaEnlazada {
    private Nodo<Integer> cabeza;

    void agregarAlInicio(int x) {
        // TODO 1: primero el nuevo apunta a la cabeza, después la cabeza pasa a ser el nuevo.
    }

    int tamano() {
        int n = 0;
        for (Nodo<Integer> act = cabeza; act != null; act = act.sig) n++;
        return n;
    }

    public String toString() {
        StringBuilder sb = new StringBuilder();
        for (Nodo<Integer> act = cabeza; act != null; act = act.sig) {
            if (sb.length() > 0) sb.append(" -> ");
            sb.append(act.dato);
        }
        if (sb.length() > 0) sb.append(" -> ");
        sb.append("null");
        return sb.toString();
    }
}

class Pila<T> {
    private Nodo<T> tope;

    void push(T x) {
        // TODO 2: el tope nuevo apunta al tope anterior.
    }

    T pop() {
        // TODO 2: si está vacía, lanza RuntimeException. Si no, saca el tope y lo retorna.
        return null;
    }
}

class Cola<T> {
    private Nodo<T> frente;
    private Nodo<T> fin;

    void encolar(T x) {
        // TODO 3: si la cola está vacía, frente y fin son el nuevo nodo.
        // Si no, fin.sig apunta al nuevo y fin se mueve.
    }

    T desencolar() {
        T x = frente.dato;
        frente = frente.sig;
        if (frente == null) fin = null;
        return x;
    }
}

public class Practica4_EDD {

    static Map<String, Integer> contarPalabras(String texto) {
        Map<String, Integer> frec = new HashMap<>();
        // TODO 4: parte el texto por espacios y suma 1 con getOrDefault.
        return frec;
    }

    static int contarDistintos(int[] a) {
        // TODO 5: un HashSet ignora repetidos. Su size() es la respuesta.
        return 0;
    }

    static void linea(boolean ok, String msg) {
        System.out.println((ok ? "OK " : "FALTA ") + msg);
    }

    public static void main(String[] args) {
        System.out.println("=== Práctica 4: Estructuras de datos ===");
        int ok = 0;

        ListaEnlazada lista = new ListaEnlazada();
        lista.agregarAlInicio(1);
        lista.agregarAlInicio(2);
        lista.agregarAlInicio(3);
        System.out.println("Lista: " + lista);
        boolean t1 = "3 -> 2 -> 1 -> null".equals(lista.toString()) && lista.tamano() == 3;
        linea(t1, "TODO 1 lista = 3 -> 2 -> 1 -> null, tamaño 3");
        if (t1) ok++;

        boolean t2 = false;
        try {
            Pila<Integer> pila = new Pila<>();
            pila.push(1);
            pila.push(2);
            pila.push(3);
            t2 = pila.pop() == 3 && pila.pop() == 2 && pila.pop() == 1;
        } catch (RuntimeException ex) {
            t2 = false;
        }
        linea(t2, "TODO 2 pila: push 1,2,3 -> pop da 3, 2, 1");
        if (t2) ok++;

        boolean vacia = false;
        try {
            new Pila<Integer>().pop();
        } catch (RuntimeException ex) {
            vacia = true;
        }
        linea(vacia, "TODO 2 pop en pila vacía lanza excepción");
        if (vacia) ok++;

        boolean t3 = false;
        try {
            Cola<Integer> cola = new Cola<>();
            cola.encolar(1);
            cola.encolar(2);
            cola.encolar(3);
            t3 = cola.desencolar() == 1 && cola.desencolar() == 2 && cola.desencolar() == 3;
        } catch (RuntimeException ex) {
            t3 = false;
        }
        linea(t3, "TODO 3 cola: encolar 1,2,3 -> desencolar da 1, 2, 3");
        if (t3) ok++;

        Map<String, Integer> frec = contarPalabras("la casa la mesa la");
        boolean t4 = frec != null
                && Integer.valueOf(3).equals(frec.get("la"))
                && Integer.valueOf(1).equals(frec.get("casa"))
                && Integer.valueOf(1).equals(frec.get("mesa"));
        linea(t4, "TODO 4 contarPalabras(\"la casa la mesa la\") -> la=3, casa=1");
        if (t4) ok++;

        boolean t5 = contarDistintos(new int[] {4, 1, 4, 2, 1}) == 3;
        linea(t5, "TODO 5 contarDistintos({4, 1, 4, 2, 1}) = 3");
        if (t5) ok++;

        System.out.print("Resultado: " + ok + "/6 OK");
        if (ok == 6) System.out.print(" ¡Excelente!");
        System.out.println();
    }
}
