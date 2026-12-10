Curso.modulo({
  id: "practicas",
  titulo: "Prácticas en el computador",
  descripcion: "Cuatro archivos con huecos TODO. Se revisan solos: OK o FALTA.",
  lecciones: [
    {
      id: 'practica-1',
      titulo: 'Práctica 1 · Fundamentos',
      minutos: 8,
      resumen: 'Condiciones, bucles, métodos, arreglos y matrices. Cinco métodos cortos.',
      descarga: "practicas/Practica1_Fundamentos.java",
      descargaSolucion: "practicas/soluciones/Practica1_Fundamentos.java",
      bloques: [
        { tipo: "html", html: '<p>Compila y ejecuta sin cambiar nada: las cinco líneas dicen FALTA. Es lo esperado. Completa cada TODO, guarda y vuelve a ejecutar. La meta es <code>Resultado: 5/5 OK</code>.</p><ul><li>TODO 1 <code>esPar</code>: true si n es par.</li><li>TODO 2 <code>sumar</code>: suma del arreglo.</li><li>TODO 3 <code>maximo</code>: el mayor, recorriendo desde i = 1.</li><li>TODO 4 <code>contarAprobados</code>: cuántas notas son ≥ 4,0.</li><li>TODO 5 <code>sumarMatriz</code>: suma de todas las casillas.</li></ul>' },
        { tipo: "nota", tono: "ojo", titulo: "Cómo correrlo en tu computador", html: "<p><code>javac -encoding UTF-8 Practica1_Fundamentos.java</code> y después <code>java Practica1_Fundamentos</code>. En OnlineGDB cambia solo la clase pública a <code>Main</code>. En esta página no hace falta: el motor usa el nombre de la clase.</p>" },
      ],
      probar: {
        titulo: "Completa los TODO y ejecuta",
        ayuda: "La primera ejecución, sin editar, debe mostrar las líneas en FALTA. Edita el código de arriba y vuelve a pulsar Ejecutar.",
        archivo: 'Practica1_Fundamentos.java',
        codigo: String.raw`/**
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
`,
      },
      ejercicio: {
        enunciado: "<p>Llega a todas las líneas en OK. Si te trabas, usa la pista y deja la solución para el final.</p>",
        pista: '<p>Par: <code>n % 2 == 0</code>. Para sumar, un for-each. En la matriz, for de filas y for de columnas.</p>',
        solucion: String.raw`/** Solución de la Práctica 1. Ábrela solo después de intentarlo. */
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
`,
      },
      quiz: [
        { pregunta: "Al abrir la práctica por primera vez, ¿qué deberías ver?", opciones: ["Todo en OK", "Las líneas en FALTA", "Un error de compilación", "La solución impresa"], correcta: 1, explicacion: "El archivo está hecho para correr incompleto y decirte qué falta." },
        { pregunta: "En OnlineGDB, ¿qué línea se cambia?", opciones: ["Todas las clases pasan a llamarse Main", "Solo la clase pública, a Main", "Ninguna", "Se borra el main"], correcta: 1, explicacion: "OnlineGDB espera public class Main. Las otras clases del archivo se quedan." },
        { pregunta: "¿Dónde está la solución para mirarla al final?", opciones: ["Dentro del enunciado, visible siempre", "En practicas/soluciones/ y detrás del botón Ver solución", "No existe", "En el glosario"], correcta: 1, explicacion: "Inténtalo primero. La solución está en la carpeta soluciones y también se puede revelar en la lección." },
      ],
    },
    {
      id: 'practica-2',
      titulo: 'Práctica 2 · POO',
      minutos: 10,
      resumen: 'Encapsulamiento en una cuenta, y figuras con interfaz, herencia y polimorfismo.',
      descarga: "practicas/Practica2_POO.java",
      descargaSolucion: "practicas/soluciones/Practica2_POO.java",
      bloques: [
        { tipo: "html", html: '<p>Sin tocar nada, todo sale FALTA. El cuadrado no tiene fórmula propia: cuando <code>Rectangulo.area</code> esté bien, el cuadrado también, porque hereda.</p><ul><li>TODO 1 depositar solo si el monto es &gt; 0.</li><li>TODO 2 retirar si alcanza; si no, false y el saldo quieto.</li><li>TODO 3 área del rectángulo = base × altura.</li><li>TODO 4 área del círculo = π r². <code>Math.PI</code>.</li><li>TODO 5 sumar <code>f.area()</code> sin mirar la clase concreta.</li></ul>' },
        { tipo: "nota", tono: "ojo", titulo: "Cómo correrlo en tu computador", html: "<p><code>javac -encoding UTF-8 Practica2_POO.java</code> y después <code>java Practica2_POO</code>. En OnlineGDB cambia solo la clase pública a <code>Main</code>. En esta página no hace falta: el motor usa el nombre de la clase.</p>" },
      ],
      probar: {
        titulo: "Completa los TODO y ejecuta",
        ayuda: "La primera ejecución, sin editar, debe mostrar las líneas en FALTA. Edita el código de arriba y vuelve a pulsar Ejecutar.",
        archivo: 'Practica2_POO.java',
        codigo: String.raw`import java.util.ArrayList;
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
`,
      },
      ejercicio: {
        enunciado: "<p>Llega a todas las líneas en OK. Si te trabas, usa la pista y deja la solución para el final.</p>",
        pista: '<p>El saldo es private. En <code>areaTotal</code> no preguntes si es círculo o cuadrado: llama <code>area()</code>.</p>',
        solucion: String.raw`import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/** Solución de la Práctica 2. */
class CuentaBancaria {
    private double saldo;

    public CuentaBancaria(double saldoInicial) {
        this.saldo = saldoInicial;
    }

    public double getSaldo() {
        return saldo;
    }

    public void depositar(double monto) {
        if (monto > 0) saldo += monto;
    }

    public boolean retirar(double monto) {
        if (monto > 0 && monto <= saldo) {
            saldo -= monto;
            return true;
        }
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
        return base * altura;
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
        return Math.PI * radio * radio;
    }
}

public class Practica2_POO {

    static double areaTotal(List<Figura> lista) {
        double suma = 0;
        for (Figura f : lista) suma += f.area();
        return suma;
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
`,
      },
      quiz: [
        { pregunta: "Al abrir la práctica por primera vez, ¿qué deberías ver?", opciones: ["Todo en OK", "Las líneas en FALTA", "Un error de compilación", "La solución impresa"], correcta: 1, explicacion: "El archivo está hecho para correr incompleto y decirte qué falta." },
        { pregunta: "En OnlineGDB, ¿qué línea se cambia?", opciones: ["Todas las clases pasan a llamarse Main", "Solo la clase pública, a Main", "Ninguna", "Se borra el main"], correcta: 1, explicacion: "OnlineGDB espera public class Main. Las otras clases del archivo se quedan." },
        { pregunta: "¿Dónde está la solución para mirarla al final?", opciones: ["Dentro del enunciado, visible siempre", "En practicas/soluciones/ y detrás del botón Ver solución", "No existe", "En el glosario"], correcta: 1, explicacion: "Inténtalo primero. La solución está en la carpeta soluciones y también se puede revelar en la lección." },
      ],
    },
    {
      id: 'practica-3',
      titulo: 'Práctica 3 · Ordenamiento',
      minutos: 8,
      resumen: 'Bubble ya está escrito y depende de intercambiar. Faltan el mínimo de selection y el while de insertion.',
      descarga: "practicas/Practica3_Ordenamiento.java",
      descargaSolucion: "practicas/soluciones/Practica3_Ordenamiento.java",
      bloques: [
        { tipo: "html", html: '<p>Cada algoritmo se prueba con repetidos, ya ordenado, al revés, un elemento y vacío. Llegar a 4/4 OK.</p><ul><li>TODO 1 <code>intercambiar</code> con una variable temporal. Con eso bubble pasa a OK.</li><li>TODO 2 el for interno que busca el índice del mínimo.</li><li>TODO 3 el while que desplaza a la derecha. Incluye <code>j &gt;= 0</code>.</li></ul>' },
        { tipo: "nota", tono: "ojo", titulo: "Cómo correrlo en tu computador", html: "<p><code>javac -encoding UTF-8 Practica3_Ordenamiento.java</code> y después <code>java Practica3_Ordenamiento</code>. En OnlineGDB cambia solo la clase pública a <code>Main</code>. En esta página no hace falta: el motor usa el nombre de la clase.</p>" },
      ],
      probar: {
        titulo: "Completa los TODO y ejecuta",
        ayuda: "La primera ejecución, sin editar, debe mostrar las líneas en FALTA. Edita el código de arriba y vuelve a pulsar Ejecutar.",
        archivo: 'Practica3_Ordenamiento.java',
        codigo: String.raw`import java.util.Arrays;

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
`,
      },
      ejercicio: {
        enunciado: "<p>Llega a todas las líneas en OK. Si te trabas, usa la pista y deja la solución para el final.</p>",
        pista: '<p><code>int tmp = a[i]; a[i] = a[j]; a[j] = tmp;</code></p>',
        solucion: String.raw`import java.util.Arrays;

/** Solución de la Práctica 3. */
public class Practica3_Ordenamiento {

    static void intercambiar(int[] a, int i, int j) {
        int tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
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
            for (int j = i + 1; j < n; j++) {
                if (a[j] < a[iMin]) iMin = j;
            }
            int tmp = a[i];
            a[i] = a[iMin];
            a[iMin] = tmp;
        }
    }

    static void insertionSort(int[] a) {
        for (int i = 1; i < a.length; i++) {
            int clave = a[i];
            int j = i - 1;
            while (j >= 0 && a[j] > clave) {
                a[j + 1] = a[j];
                j--;
            }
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
        insertionSort(demo);
        System.out.println("insertionSort([5, 2, 9, 1, 6]) = " + Arrays.toString(demo));

        System.out.print("Resultado: " + ok + "/4 OK");
        if (ok == 4) System.out.print(" ¡Excelente!");
        System.out.println();
    }
}
`,
      },
      quiz: [
        { pregunta: "Al abrir la práctica por primera vez, ¿qué deberías ver?", opciones: ["Todo en OK", "Las líneas en FALTA", "Un error de compilación", "La solución impresa"], correcta: 1, explicacion: "El archivo está hecho para correr incompleto y decirte qué falta." },
        { pregunta: "En OnlineGDB, ¿qué línea se cambia?", opciones: ["Todas las clases pasan a llamarse Main", "Solo la clase pública, a Main", "Ninguna", "Se borra el main"], correcta: 1, explicacion: "OnlineGDB espera public class Main. Las otras clases del archivo se quedan." },
        { pregunta: "¿Dónde está la solución para mirarla al final?", opciones: ["Dentro del enunciado, visible siempre", "En practicas/soluciones/ y detrás del botón Ver solución", "No existe", "En el glosario"], correcta: 1, explicacion: "Inténtalo primero. La solución está en la carpeta soluciones y también se puede revelar en la lección." },
      ],
    },
    {
      id: 'practica-4',
      titulo: 'Práctica 4 · Estructuras de datos',
      minutos: 10,
      resumen: 'Lista, pila y cola con nodos, más HashMap y HashSet.',
      descarga: "practicas/Practica4_EDD.java",
      descargaSolucion: "practicas/soluciones/Practica4_EDD.java",
      bloques: [
        { tipo: "html", html: '<p>El archivo corre desde el primer momento y marca FALTA. No dejes que un TODO a medias lance una excepción sin atrapar: el arnés ya atrapa varias, pero pop vacío debe lanzar a propósito.</p><ul><li>TODO 1 agregar al inicio: primero <code>nuevo.sig = cabeza</code>, después <code>cabeza = nuevo</code>.</li><li>TODO 2 push y pop. Pop en vacío lanza <code>RuntimeException</code>.</li><li>TODO 3 encolar, con el caso de cola vacía y el caso normal.</li><li>TODO 4 contar palabras con <code>getOrDefault</code>.</li><li>TODO 5 distintos con <code>HashSet</code>: el tamaño del set es la respuesta.</li></ul>' },
        { tipo: "nota", tono: "ojo", titulo: "Cómo correrlo en tu computador", html: "<p><code>javac -encoding UTF-8 Practica4_EDD.java</code> y después <code>java Practica4_EDD</code>. En OnlineGDB cambia solo la clase pública a <code>Main</code>. En esta página no hace falta: el motor usa el nombre de la clase.</p>" },
      ],
      probar: {
        titulo: "Completa los TODO y ejecuta",
        ayuda: "La primera ejecución, sin editar, debe mostrar las líneas en FALTA. Edita el código de arriba y vuelve a pulsar Ejecutar.",
        archivo: 'Practica4_EDD.java',
        codigo: String.raw`import java.util.HashMap;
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
`,
      },
      ejercicio: {
        enunciado: "<p>Llega a todas las líneas en OK. Si te trabas, usa la pista y deja la solución para el final.</p>",
        pista: '<p>La pila es agregar al inicio. <code>frec.put(p, frec.getOrDefault(p, 0) + 1)</code>.</p>',
        solucion: String.raw`import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;

/** Solución de la Práctica 4. */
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
        Nodo<Integer> nuevo = new Nodo<>(x);
        nuevo.sig = cabeza;
        cabeza = nuevo;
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
        tope = new Nodo<>(x, tope);
    }

    T pop() {
        if (tope == null) throw new RuntimeException("vacía");
        T x = tope.dato;
        tope = tope.sig;
        return x;
    }
}

class Cola<T> {
    private Nodo<T> frente;
    private Nodo<T> fin;

    void encolar(T x) {
        Nodo<T> n = new Nodo<>(x);
        if (fin == null) {
            frente = fin = n;
        } else {
            fin.sig = n;
            fin = n;
        }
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
        for (String p : texto.split(" ")) {
            frec.put(p, frec.getOrDefault(p, 0) + 1);
        }
        return frec;
    }

    static int contarDistintos(int[] a) {
        Set<Integer> vistos = new HashSet<>();
        for (int x : a) vistos.add(x);
        return vistos.size();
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
`,
      },
      quiz: [
        { pregunta: "Al abrir la práctica por primera vez, ¿qué deberías ver?", opciones: ["Todo en OK", "Las líneas en FALTA", "Un error de compilación", "La solución impresa"], correcta: 1, explicacion: "El archivo está hecho para correr incompleto y decirte qué falta." },
        { pregunta: "En OnlineGDB, ¿qué línea se cambia?", opciones: ["Todas las clases pasan a llamarse Main", "Solo la clase pública, a Main", "Ninguna", "Se borra el main"], correcta: 1, explicacion: "OnlineGDB espera public class Main. Las otras clases del archivo se quedan." },
        { pregunta: "¿Dónde está la solución para mirarla al final?", opciones: ["Dentro del enunciado, visible siempre", "En practicas/soluciones/ y detrás del botón Ver solución", "No existe", "En el glosario"], correcta: 1, explicacion: "Inténtalo primero. La solución está en la carpeta soluciones y también se puede revelar en la lección." },
      ],
    }
  ],
});
