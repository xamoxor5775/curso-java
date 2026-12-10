Curso.modulo({
  id: "cierre",
  titulo: "Ejercicios y proyectos",
  descripcion: "La hoja para la casa y dos programas chicos para cerrar el recorrido.",
  lecciones: [
    {
      id: "ejercicios-fundamentos",
      titulo: "Hoja: pares y diagonal",
      minutos: 12,
      resumen: "Los dos primeros de la hoja, de menor a mayor dificultad. Inténtalos antes de abrir la solución.",
      descarga: "ejercicios/Ejercicios.java",
      bloques: [
        { tipo: "html", html: "<p>La hoja pide resolver todo en un archivo <code>Ejercicios.java</code>, con un <code>main</code> que pruebe cada método. Tiempo holgado: entre una hora y una hora y media para los ocho. Aquí van el 1 y el 2.</p><p><strong>1.</strong> <code>static int contarPares(int[] a)</code>. <code>{1, 2, 3, 4, 6}</code> retorna 3.</p><p><strong>2.</strong> <code>static int sumaDiagonal(int[][] m)</code> en una matriz cuadrada. <code>{{1,2,3},{4,5,6},{7,8,9}}</code> retorna 15.</p>" },
      ],
      probar: {
        titulo: "El esqueleto de los dos métodos",
        ayuda: "Ahora imprimen 0. Cuando estén listos, 3 y 15.",
        codigo: String.raw`public class Main {
    static int contarPares(int[] a) {
        return 0;
    }
    static int sumaDiagonal(int[][] m) {
        return 0;
    }
    public static void main(String[] args) {
        System.out.println(contarPares(new int[] {1, 2, 3, 4, 6}));
        System.out.println(sumaDiagonal(new int[][] {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}));
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Completa los dos métodos en el editor de arriba hasta ver 3 y 15. No mires la solución al primer intento.</p>",
        pista: "<p>Par con <code>%</code>. Diagonal: un for donde la fila y la columna son <code>i</code>.</p>",
        solucion: String.raw`static int contarPares(int[] a) {
    int n = 0;
    for (int x : a) if (x % 2 == 0) n++;
    return n;
}
static int sumaDiagonal(int[][] m) {
    int suma = 0;
    for (int i = 0; i < m.length; i++) suma += m[i][i];
    return suma;
}`,
      },
      quiz: [
        { pregunta: "contarPares({1,2,3,4,6}) devuelve…", opciones: ["2", "3", "5", "6"], correcta: 1, explicacion: "2, 4 y 6. Tres pares." },
        { pregunta: "¿Por qué la diagonal se recorre con un solo índice?", opciones: ["Porque la matriz tiene una fila", "Porque en la diagonal fila y columna coinciden", "Porque las matrices no tienen columnas", "Porque length no existe"], correcta: 1, explicacion: "m[i][i] es exactamente la diagonal principal." },
        { pregunta: "1+5+9 de la matriz de ejemplo es…", opciones: ["12", "15", "45", "6"], correcta: 1, explicacion: "Esas tres casillas suman 15." },
      ],
    },
    {
      id: "ejercicios-poo-hoja",
      titulo: "Hoja: figuras y pagos",
      minutos: 15,
      resumen: "Herencia para las áreas. Interfaz para lo que se puede pagar, con IVA de 19%.",
      bloques: [
        { tipo: "html", html: "<p><strong>3.</strong> Clase abstracta <code>Figura</code> con <code>double area()</code>. Subclases <code>Circulo(r)</code> y <code>Rectangulo(b, h)</code>. Guárdalas en un <code>List&lt;Figura&gt;</code> e imprime cada área. Pregunta de la hoja: ¿por qué no puedes hacer <code>new Figura()</code>?</p><p><strong>4.</strong> Interfaz <code>Pagable</code> con <code>double calcularPago()</code>. <code>Empleado</code> paga el sueldo. <code>Factura</code> paga neto + 19% de IVA. <code>totalAPagar</code> suma la lista. Empleado de 800.000 y factura de 100.000 → <code>919000.0</code>.</p>" },
        { tipo: "nota", tono: "chile", titulo: "IVA", html: "<p>19% es el IVA en Chile. 100.000 × 1,19 = 119.000. Más el sueldo de 800.000 da 919.000. En el código: <code>800000</code> y <code>100000 * 1.19</code>.</p>" },
      ],
      probar: {
        titulo: "El total de la boleta y el sueldo",
        ayuda: "919000.0 si la factura aplica el 19%.",
        codigo: String.raw`import java.util.ArrayList;
import java.util.List;

public class Main {
    static double totalAPagar(List<Pagable> lista) {
        double total = 0;
        for (Pagable p : lista) total += p.calcularPago();
        return total;
    }
    public static void main(String[] args) {
        List<Pagable> pagos = new ArrayList<>();
        pagos.add(new Empleado(800000));
        pagos.add(new Factura(100000));
        System.out.println(totalAPagar(pagos));
    }
}
interface Pagable { double calcularPago(); }
class Empleado implements Pagable {
    private double sueldo;
    Empleado(double sueldo) { this.sueldo = sueldo; }
    public double calcularPago() { return sueldo; }
}
class Factura implements Pagable {
    private double neto;
    Factura(double neto) { this.neto = neto; }
    public double calcularPago() { return neto * 1.19; }
}`,
      },
      ejercicio: {
        enunciado: "<p>Arma también las figuras del ejercicio 3 en el mismo archivo y recórrelas imprimiendo el área. Responde en un comentario por qué <code>new Figura()</code> no compila.</p>",
        pista: "<p>Figura es abstracta. El círculo usa <code>Math.PI * r * r</code>.</p>",
        solucionHtml: "<p><code>new Figura()</code> no compila porque la clase es abstracta: <code>area()</code> no tiene cuerpo. Solo se crean Círculo y Rectángulo.</p>",
        solucion: String.raw`abstract class Figura {
    abstract double area();
}
class Circulo extends Figura {
    private double radio;
    Circulo(double radio) { this.radio = radio; }
    double area() { return Math.PI * radio * radio; }
}
class Rectangulo extends Figura {
    private double base, altura;
    Rectangulo(double b, double h) { base = b; altura = h; }
    double area() { return base * altura; }
}`,
      },
      quiz: [
        { pregunta: "800.000 de sueldo y factura neta de 100.000 con IVA 19%. ¿El total?", opciones: ["900000.0", "919000.0", "819000.0", "100000.0"], correcta: 1, explicacion: "100000 * 1.19 = 119000. Más 800000 = 919000." },
        { pregunta: "¿Por qué Factura e Empleado comparten interfaz y no herencia?", opciones: ["Porque una factura es un empleado", "Porque los dos se pueden pagar, pero no son la misma cosa", "Porque Java no tiene extends", "Porque el IVA obliga a usar interface"], correcta: 1, explicacion: "«Puede hacer»: calcular un pago. No «es un»." },
        { pregunta: "new Figura() con Figura abstracta…", opciones: ["Crea una figura de área 0", "No compila", "Compila si el método se llama area", "Retorna null"], correcta: 1, explicacion: "Una clase abstracta no se instancia." },
      ],
    },
    {
      id: "ejercicios-lista-pila",
      titulo: "Hoja: traza, lista y pila",
      minutos: 15,
      resumen: "Insertion a mano, bubble al revés, dar vuelta una lista y un String con pila.",
      bloques: [
        { tipo: "html", html: "<p><strong>5a.</strong> Traza de insertion sort sobre <code>[4, 3, 8, 1]</code> después de cada i. <strong>5b.</strong> Bubble de mayor a menor: ¿qué único carácter cambiaste?</p><p><strong>6.</strong> En tu lista simple, <code>contar()</code> y <code>invertir()</code> sin nodos nuevos. <code>1 → 2 → 3</code> queda <code>3 → 2 → 1</code>.</p><p><strong>7.</strong> <code>invertir(\"hola\")</code> con <code>ArrayDeque</code> devuelve <code>aloh</code>. ¿Por qué una cola no serviría?</p>" },
      ],
      probar: {
        titulo: "hola al revés",
        ayuda: "aloh.",
        codigo: String.raw`import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    static String invertir(String s) {
        Deque<Character> pila = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) pila.push(s.charAt(i));
        StringBuilder sb = new StringBuilder();
        while (!pila.isEmpty()) sb.append(pila.pop());
        return sb.toString();
    }
    public static void main(String[] args) {
        System.out.println(invertir("hola"));
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Escribe la traza del 5a en comentarios dentro del editor, cambia el signo del bubble que ya conoces, y deja funcionando <code>invertir</code> de la lista si todavía no lo hiciste en la lección de listas.</p>",
        pista: "<p>Traza: 4 3 8 1 → i=1: 3 4 8 1 → i=2: igual → i=3: 1 3 4 8. El carácter del bubble es el de la comparación.</p>",
        solucionHtml: "<p>5a: inicio 4 3 8 1; i=1 → 3 4 8 1; i=2 → 3 4 8 1; i=3 → 1 3 4 8. 5b: se cambia <code>&gt;</code> por <code>&lt;</code>. 7: una cola devolvería las letras en el mismo orden, porque es FIFO.</p>",
        solucion: String.raw`void invertir() {
    Nodo prev = null;
    Nodo act = cabeza;
    while (act != null) {
        Nodo sig = act.sig;
        act.sig = prev;
        prev = act;
        act = sig;
    }
    cabeza = prev;
}`,
      },
      quiz: [
        { pregunta: "Después de i=3 en insertion de [4, 3, 8, 1], el arreglo queda…", opciones: ["4 3 8 1", "1 3 4 8", "8 4 3 1", "3 4 1 8"], correcta: 1, explicacion: "El 1 se inserta al principio y el resto se corre." },
        { pregunta: "Para bubble descendente, el carácter que cambia es…", opciones: ["El + del for, que pasa a -", "El > de la comparación, que pasa a <", "Se borra el arreglo", "Se cambia int por double"], correcta: 1, explicacion: "Un solo carácter: el sentido de la comparación entre vecinos." },
        { pregunta: "¿Por qué la cola no invierte «hola»?", opciones: ["Porque no acepta char", "Porque devuelve primero lo primero que entró, y el orden se mantiene", "Porque poll lanza siempre", "Porque String es inmutable y ninguna estructura puede"], correcta: 1, explicacion: "FIFO conserva el orden. LIFO lo da vuelta." },
      ],
    },
    {
      id: "ejercicios-mapas",
      titulo: "Hoja: el primer carácter único",
      minutos: 12,
      resumen: "HashMap para frecuencias en orden de aparición, HashSet para detectar repetidos.",
      bloques: [
        { tipo: "html", html: "<p><strong>8a.</strong> <code>primerNoRepetido(String s)</code> retorna el primer carácter que aparece una sola vez, o null. «programar» → <code>p</code>. «aabb» → null.</p><p><strong>8b.</strong> <code>tieneDuplicados(int[] a)</code> con un <code>HashSet</code>. <code>{1, 2, 1}</code> → true.</p><p>Ojo con el 8a: el mapa no recuerda el orden, así que después de contar hay que recorrer el String otra vez, de izquierda a derecha, y devolver el primero cuya frecuencia es 1.</p>" },
      ],
      probar: {
        titulo: "programar, aabb y {1,2,1}",
        ayuda: "p, null y true. Si te sale otro carácter, estás devolviendo cualquiera, no el primero.",
        codigo: String.raw`import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;

public class Main {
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
        for (int x : a) if (!vistos.add(x)) return true;
        return false;
    }
    public static void main(String[] args) {
        System.out.println(primerNoRepetido("programar"));
        System.out.println(primerNoRepetido("aabb"));
        System.out.println(tieneDuplicados(new int[] {1, 2, 1}));
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Sin copiar el ejemplo de arriba, vuelve a escribir <code>tieneDuplicados</code> y pruébalo también con <code>{4, 1, 2}</code>, que debe dar false.</p>",
        pista: "<p><code>add</code> retorna false cuando el elemento ya estaba en el set.</p>",
        codigoInicial: String.raw`import java.util.HashSet;
import java.util.Set;

public class Main {
    static boolean tieneDuplicados(int[] a) {
        return false;
    }
    public static void main(String[] args) {
        System.out.println(tieneDuplicados(new int[] {1, 2, 1}));
        System.out.println(tieneDuplicados(new int[] {4, 1, 2}));
    }
}`,
        solucion: String.raw`static boolean tieneDuplicados(int[] a) {
    Set<Integer> vistos = new HashSet<>();
    for (int x : a) {
        if (!vistos.add(x)) return true;
    }
    return false;
}`,
      },
      quiz: [
        { pregunta: "primerNoRepetido(\"programar\") es…", opciones: ["r", "p", "a", "null"], correcta: 1, explicacion: "p aparece una vez y es el primero en esa condición. r y a se repiten." },
        { pregunta: "primerNoRepetido(\"aabb\") es…", opciones: ["a", "b", "null", "0"], correcta: 2, explicacion: "Los cuatro caracteres aparecen dos veces. No hay único." },
        { pregunta: "tieneDuplicados({1,2,1}) es…", opciones: ["false", "true", "1", "No compila"], correcta: 1, explicacion: "El 1 entra al set y, al aparecer de nuevo, add retorna false." },
      ],
    },
    {
      id: "proyecto-libreta",
      titulo: "Proyecto: libreta de notas",
      minutos: 15,
      resumen: "Un curso con alumnos, promedio, aprobados y la mejor nota. Escala de 1,0 a 7,0.",
      bloques: [
        { tipo: "html", html: "<p>Este programa junta clases, listas y la regla de aprobación. Un <code>Alumno</code> tiene nombre y nota, privados. Un <code>Curso</code> guarda un <code>ArrayList</code> y sabe el promedio, cuántos aprobaron (nota ≥ 4,0) y quién tiene la mejor nota.</p><p>Los datos van escritos en <code>main</code> para poder ejecutarlo aquí sin Scanner. Si lo pasas a tu computador, puedes leer los nombres desde el teclado: el resto de las clases no cambia.</p>" },
        { tipo: "nota", tono: "chile", titulo: "El 4,0 aprueba", html: "<p>Vicente con 4,0 cuenta como aprobado. Mateo con 3,8 no. El promedio del ejemplo es (6,5 + 3,8 + 5,2 + 4,0) / 4 = 4,875.</p>" },
      ],
      probar: {
        titulo: "El ramo de Java",
        ayuda: "Promedio 4.875, tres aprobados, la mejor es Isi.",
        codigo: String.raw`import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        Curso curso = new Curso("Java desde cero");
        curso.agregar(new Alumno("Isi", 6.5));
        curso.agregar(new Alumno("Mateo", 3.8));
        curso.agregar(new Alumno("Camila", 5.2));
        curso.agregar(new Alumno("Vicente", 4.0));
        System.out.println(curso.getNombre());
        System.out.println("Promedio: " + curso.promedio());
        System.out.println("Aprobados: " + curso.contarAprobados());
        System.out.println("Mejor: " + curso.mejor());
    }
}
class Alumno {
    private String nombre;
    private double nota;
    public Alumno(String nombre, double nota) {
        this.nombre = nombre;
        this.nota = nota;
    }
    public String getNombre() { return nombre; }
    public double getNota() { return nota; }
    public boolean aprobo() { return nota >= 4.0; }
}
class Curso {
    private String nombre;
    private ArrayList<Alumno> alumnos = new ArrayList<>();
    public Curso(String nombre) { this.nombre = nombre; }
    public String getNombre() { return nombre; }
    public void agregar(Alumno a) { alumnos.add(a); }
    public double promedio() {
        if (alumnos.isEmpty()) return 0;
        double suma = 0;
        for (Alumno a : alumnos) suma += a.getNota();
        return suma / alumnos.size();
    }
    public int contarAprobados() {
        int n = 0;
        for (Alumno a : alumnos) if (a.aprobo()) n++;
        return n;
    }
    public String mejor() {
        if (alumnos.isEmpty()) return "(sin alumnos)";
        Alumno mejor = alumnos.get(0);
        for (Alumno a : alumnos) {
            if (a.getNota() > mejor.getNota()) mejor = a;
        }
        return mejor.getNombre() + " (" + mejor.getNota() + ")";
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Agrega a <code>Curso</code> un método <code>void reprobados()</code> que imprima el nombre de quienes tienen nota menor que 4,0. En el ejemplo solo Mateo. Muestra la solución solo después de intentarlo en el editor.</p>",
        pista: "<p>Otro for-each. Si <code>!a.aprobo()</code>, imprimes el nombre.</p>",
        codigoInicial: String.raw`import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        Curso curso = new Curso("Java desde cero");
        curso.agregar(new Alumno("Isi", 6.5));
        curso.agregar(new Alumno("Mateo", 3.8));
        curso.agregar(new Alumno("Camila", 5.2));
        curso.agregar(new Alumno("Vicente", 4.0));
        curso.reprobados();
    }
}
class Alumno {
    private String nombre;
    private double nota;
    public Alumno(String nombre, double nota) {
        this.nombre = nombre;
        this.nota = nota;
    }
    public String getNombre() { return nombre; }
    public boolean aprobo() { return nota >= 4.0; }
}
class Curso {
    private ArrayList<Alumno> alumnos = new ArrayList<>();
    public Curso(String nombre) {}
    public void agregar(Alumno a) { alumnos.add(a); }
    public void reprobados() {
    }
}`,
        solucion: String.raw`public void reprobados() {
    for (Alumno a : alumnos) {
        if (!a.aprobo()) System.out.println(a.getNombre());
    }
}`,
      },
      quiz: [
        { pregunta: "En el ejemplo, ¿cuántos aprueban?", opciones: ["2", "3", "4", "1"], correcta: 1, explicacion: "Isi, Camila y Vicente. El 4,0 aprueba. Mateo queda abajo." },
        { pregunta: "¿Dónde vive la regla nota >= 4.0?", opciones: ["Copiada en main, en el for y en el promedio", "En Alumno.aprobo, para no repetirla", "En el nombre de la clase", "No hace falta escribirla"], correcta: 1, explicacion: "Una regla, un método. Curso pregunta aprobo() y no vuelve a escribir el 4.0." },
        { pregunta: "Si el curso no tiene alumnos, el promedio debería…", opciones: ["Dividir por cero", "Retornar 0 sin dividir", "Lanzar StackOverflowError siempre", "Retornar null, aunque el método sea double"], correcta: 1, explicacion: "Hay que mirar isEmpty antes de dividir por size()." },
      ],
    },
    {
      id: "proyecto-banco",
      titulo: "Proyecto: fila de la caja",
      minutos: 15,
      resumen: "Una cola de personas y una cuenta que solo se mueve por depositar y retirar.",
      bloques: [
        { tipo: "html", html: "<p>En una caja de un local en Valparaíso la gente espera en orden de llegada. Eso es una cola. Cada persona, cuando le toca, deposita o retira en una <code>CuentaBancaria</code> encapsulada.</p><p>El programa encola a Ana, Beto y Caro. Ana deposita 5000, Beto intenta retirar 9000 (no alcanza: el saldo parte en 0 y Ana dejó 5000) y Caro retira 2000. Al final se imprime el saldo y quién fue atendido primero.</p><p>Si más adelante quieres unir los dos proyectos, la libreta y la caja no se heredan entre sí: son programas distintos que reutilizan las mismas ideas.</p>" },
      ],
      probar: {
        titulo: "Atiende en orden",
        ayuda: "Primero Ana. El saldo termina en 3000: entraron 5000 y salieron 2000. El retiro de 9000 se rechaza.",
        codigo: String.raw`import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        CuentaBancaria cuenta = new CuentaBancaria(0);
        Deque<String> fila = new ArrayDeque<>();
        fila.offer("Ana");
        fila.offer("Beto");
        fila.offer("Caro");
        System.out.println("Primero: " + fila.poll());
        cuenta.depositar(5000);
        fila.poll();
        System.out.println("Beto retira 9000: " + cuenta.retirar(9000));
        fila.poll();
        System.out.println("Caro retira 2000: " + cuenta.retirar(2000));
        System.out.println("Saldo: " + cuenta.getSaldo());
    }
}
class CuentaBancaria {
    private double saldo;
    public CuentaBancaria(double saldo) { this.saldo = saldo; }
    public double getSaldo() { return saldo; }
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
}`,
      },
      ejercicio: {
        enunciado: "<p>Agrega a Javiera al final de la fila, antes de atender, y haz que deposite 1500 cuando le toque. El saldo final debe quedar en 4500. Imprime también cuántas personas había al principio (con <code>size()</code>, antes de hacer poll).</p>",
        pista: "<p>offer de Javiera después de Caro. size() antes del primer poll. El depósito se suma al saldo que ya venía de Ana, menos el retiro de Caro, más 1500.</p>",
        codigoInicial: String.raw`import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        Deque<String> fila = new ArrayDeque<>();
        fila.offer("Ana");
        fila.offer("Beto");
        fila.offer("Caro");
        System.out.println(fila.size());
    }
}`,
        solucionHtml: "<p>Cuatro personas si Javiera entra antes de atender. Saldo: 0 + 5000 − 2000 + 1500 = 4500. Beto no logra retirar 9000.</p>",
        solucion: String.raw`fila.offer("Javiera");
System.out.println(fila.size()); // 4
// ... atender como en el ejemplo, y al final:
cuenta.depositar(1500);
System.out.println(cuenta.getSaldo()); // 4500`,
      },
      quiz: [
        { pregunta: "¿Por qué la fila es una cola y no una pila?", opciones: ["Porque se atiende primero a quien llegó primero", "Porque push es más lento", "Porque las cuentas no pueden usar pilas", "Porque ArrayDeque no tiene offer"], correcta: 0, explicacion: "La caja respeta el orden de llegada. FIFO." },
        { pregunta: "retirar(9000) con saldo 5000 retorna…", opciones: ["true y saldo -4000", "false y el saldo no cambia", "true y saldo 0", "Una excepción siempre"], correcta: 1, explicacion: "No alcanza. El método rechaza y deja el saldo quieto." },
        { pregunta: "¿Quién puede modificar el saldo?", opciones: ["Cualquier clase, porque es public", "Solo los métodos de CuentaBancaria", "Solo main, aunque sea private", "El ArrayDeque"], correcta: 1, explicacion: "private: depositar y retirar son la única puerta." },
      ],
    },
  ],
});
