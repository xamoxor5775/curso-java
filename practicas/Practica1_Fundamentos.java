/**
 * Práctica 1 · Fundamentos
 * Completa los 5 TODO. Compila y ejecuta hasta ver "Resultado: 5/5 OK".
 *
 *   javac -encoding UTF-8 Practica1_Fundamentos.java
 *   java Practica1_Fundamentos
 */
public class Practica1_Fundamentos {

    static boolean esPar(int n) {
        // TODO 1: retorna true si n es par.
        return false;
    }

    static int sumar(int[] a) {
        // TODO 2: suma de los elementos del arreglo.
        return 0;
    }

    static int maximo(int[] a) {
        // TODO 3: el mayor elemento. Recorre desde i = 1.
        return 0;
    }

    static int contarAprobados(double[] notas) {
        // TODO 4: cuántas notas son >= 4.0 (escala chilena).
        return 0;
    }

    static int sumarMatriz(int[][] m) {
        // TODO 5: suma de todos los elementos de la matriz.
        return 0;
    }

    static void linea(boolean ok, String msg) {
        System.out.println((ok ? "OK " : "FALTA ") + msg);
    }

    public static void main(String[] args) {
        System.out.println("=== Práctica 1: Fundamentos ===");
        int ok = 0;

        boolean t1 = esPar(4) && !esPar(7);
        linea(t1, "TODO 1 esPar(4)=true, esPar(7)=false");
        if (t1) ok++;

        boolean t2 = sumar(new int[] {3, 5, 2}) == 10;
        linea(t2, "TODO 2 sumar({3, 5, 2}) = 10");
        if (t2) ok++;

        boolean t3 = maximo(new int[] {4, 9, 1, 7}) == 9;
        linea(t3, "TODO 3 maximo({4, 9, 1, 7}) = 9");
        if (t3) ok++;

        boolean t4 = contarAprobados(new double[] {3.5, 4.0, 6.2, 2.0}) == 2;
        linea(t4, "TODO 4 contarAprobados({3.5, 4.0, 6.2, 2.0}) = 2");
        if (t4) ok++;

        boolean t5 = sumarMatriz(new int[][] {{1, 2, 3}, {4, 5, 6}}) == 21;
        linea(t5, "TODO 5 sumarMatriz({{1,2,3},{4,5,6}}) = 21");
        if (t5) ok++;

        System.out.print("Resultado: " + ok + "/5 OK");
        if (ok == 5) System.out.print(" ¡Excelente!");
        System.out.println();
    }
}
