/** Solución de la Práctica 1. Ábrela solo después de intentarlo. */
public class Practica1_Fundamentos {

    static boolean esPar(int n) {
        return n % 2 == 0;
    }

    static int sumar(int[] a) {
        int suma = 0;
        for (int x : a) suma += x;
        return suma;
    }

    static int maximo(int[] a) {
        int mayor = a[0];
        for (int i = 1; i < a.length; i++) {
            if (a[i] > mayor) mayor = a[i];
        }
        return mayor;
    }

    static int contarAprobados(double[] notas) {
        int n = 0;
        for (double nota : notas) {
            if (nota >= 4.0) n++;
        }
        return n;
    }

    static int sumarMatriz(int[][] m) {
        int total = 0;
        for (int f = 0; f < m.length; f++) {
            for (int c = 0; c < m[f].length; c++) {
                total += m[f][c];
            }
        }
        return total;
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
