import java.util.Arrays;

/**
 * Práctica 3 · Ordenamiento
 * Bubble ya está escrito y usa intercambiar(). Completa selection e insertion.
 *   javac -encoding UTF-8 Practica3_Ordenamiento.java
 *   java Practica3_Ordenamiento
 */
public class Practica3_Ordenamiento {

    static void intercambiar(int[] a, int i, int j) {
        // TODO 1: intercambia a[i] con a[j] usando una variable temporal.
    }

    static void bubbleSort(int[] a) {
        int n = a.length;
        for (int i = 0; i < n - 1; i++) {
            boolean cambio = false;
            for (int j = 0; j < n - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    intercambiar(a, j, j + 1);
                    cambio = true;
                }
            }
            if (!cambio) break;
        }
    }

    static void selectionSort(int[] a) {
        int n = a.length;
        for (int i = 0; i < n - 1; i++) {
            int iMin = i;
            // TODO 2: for interno que busca el índice del mínimo desde i + 1.
            int tmp = a[i];
            a[i] = a[iMin];
            a[iMin] = tmp;
        }
    }

    static void insertionSort(int[] a) {
        for (int i = 1; i < a.length; i++) {
            int clave = a[i];
            int j = i - 1;
            // TODO 3: while que desplaza a la derecha los valores mayores que clave.
            // No olvides j >= 0, o te sales del arreglo.
            a[j + 1] = clave;
        }
    }

    static int[] copia(int[] a) {
        return Arrays.copyOf(a, a.length);
    }

    static boolean ordenado(int[] a) {
        for (int i = 1; i < a.length; i++) {
            if (a[i - 1] > a[i]) return false;
        }
        return true;
    }

    static boolean mismos(int[] original, int[] resultado) {
        int[] x = copia(original);
        int[] y = copia(resultado);
        Arrays.sort(x);
        Arrays.sort(y);
        return Arrays.equals(x, y);
    }

    static boolean ordenaBien(java.util.function.Consumer<int[]> algoritmo, int[][] casos) {
        try {
            for (int[] caso : casos) {
                int[] a = copia(caso);
                algoritmo.accept(a);
                if (!ordenado(a) || !mismos(caso, a)) return false;
            }
            return true;
        } catch (RuntimeException ex) {
            return false;
        }
    }

    static void linea(boolean ok, String msg) {
        System.out.println((ok ? "OK " : "FALTA ") + msg);
    }

    public static void main(String[] args) {
        System.out.println("=== Práctica 3: Ordenamiento ===");
        int[][] casos = {
            {5, 2, 9, 1, 6},
            {3, 3, 1},
            {1, 2, 3, 4},
            {4, 3, 2, 1},
            {7},
            {}
        };
        int ok = 0;

        int[] par = {1, 2};
        intercambiar(par, 0, 1);
        boolean t1 = par[0] == 2 && par[1] == 1;
        linea(t1, "TODO 1 intercambiar({1, 2}, 0, 1) -> {2, 1}");
        if (t1) ok++;

        boolean tb = ordenaBien(Practica3_Ordenamiento::bubbleSort, casos);
        linea(tb, "TODO 1 bubbleSort ordena (usa intercambiar)");
        if (tb) ok++;

        boolean ts = ordenaBien(Practica3_Ordenamiento::selectionSort, casos);
        linea(ts, "TODO 2 selectionSort ordena");
        if (ts) ok++;

        boolean ti = ordenaBien(Practica3_Ordenamiento::insertionSort, casos);
        linea(ti, "TODO 3 insertionSort ordena");
        if (ti) ok++;

        int[] demo = {5, 2, 9, 1, 6};
        try {
            insertionSort(demo);
        } catch (RuntimeException ex) {
            demo = new int[] {5, 2, 9, 1, 6};
        }
        System.out.println("insertionSort([5, 2, 9, 1, 6]) = " + Arrays.toString(demo));

        System.out.print("Resultado: " + ok + "/4 OK");
        if (ok == 4) System.out.print(" ¡Excelente!");
        System.out.println();
    }
}
