Curso.referenciaHTML = `
<div class="ref-grid">
  <section class="panel">
    <h2>Programa mínimo</h2>
    <pre><code class="java">public class Main {
    public static void main(String[] args) {
        System.out.println("Hola");
    }
}</code></pre>
    <p><code>javac -encoding UTF-8 Main.java</code><br><code>java Main</code></p>
  </section>
  <section class="panel">
    <h2>Tipos</h2>
    <pre><code class="java">int edad = 20;
double nota = 5.8;      // en voz alta: 5,8
boolean ok = nota >= 4.0;
char inicial = 'I';
String nombre = "Isi";
final int MAX = 3;</code></pre>
  </section>
  <section class="panel">
    <h2>Operadores</h2>
    <pre><code class="java">7 / 2        // 3  división entera
7 / 2.0      // 3.5
7 % 2        // 1  resto; par si n % 2 == 0
edad >= 18 ? "mayor" : "menor"
a && b    a || b    !a</code></pre>
  </section>
  <section class="panel">
    <h2>String</h2>
    <pre><code class="java">nombre.equals("Isi")   // nunca ==
nombre.length()
nombre.charAt(0)
nombre.substring(0, 2)
"la casa".split(" ")</code></pre>
  </section>
  <section class="panel">
    <h2>if y switch</h2>
    <pre><code class="java">if (nota >= 6.0) { }
else if (nota >= 4.0) { }
else { }

switch (dia) {
    case 1: break;   // sin break, cae
    default:
}</code></pre>
  </section>
  <section class="panel">
    <h2>Bucles</h2>
    <pre><code class="java">for (int i = 1; i <= 5; i++) { }
while (n > 0) { n--; }
do { } while (intentos < 3);
for (int x : arreglo) { }
break;       // corta
continue;    // siguiente vuelta</code></pre>
  </section>
  <section class="panel">
    <h2>Métodos</h2>
    <pre><code class="java">static int sumar(int a, int b) {
    return a + b;
}
static void saludar(String nom) {
    System.out.println("Hola " + nom);
}</code></pre>
  </section>
  <section class="panel">
    <h2>Scanner</h2>
    <pre><code class="java">import java.util.Scanner;
Scanner sc = new Scanner(System.in);
String nombre = sc.nextLine();
int edad = Integer.parseInt(sc.nextLine().trim());</code></pre>
  </section>
  <section class="panel">
    <h2>Arreglo y matriz</h2>
    <pre><code class="java">int[] notas = {55, 70, 42, 68};
notas[0]                  // primero
notas[notas.length - 1]   // último
int[] v = new int[3];     // 0, 0, 0
int[][] m = {{1, 2, 3}, {4, 5, 6}};
m.length                  // filas
m[f][c]
m[i][i]                   // diagonal</code></pre>
  </section>
  <section class="panel">
    <h2>ArrayList</h2>
    <pre><code class="java">import java.util.ArrayList;
ArrayList&lt;String&gt; a = new ArrayList&lt;&gt;();
a.add("Isi");
a.get(0);
a.size();</code></pre>
  </section>
  <section class="panel">
    <h2>Clase encapsulada</h2>
    <pre><code class="java">public class Alumno {
    private String nombre;
    private double nota;
    public Alumno(String nombre, double nota) {
        this.nombre = nombre;
        this.nota = nota;
    }
    public boolean aprobo() { return nota >= 4.0; }
}</code></pre>
  </section>
  <section class="panel">
    <h2>Herencia e interfaz</h2>
    <pre><code class="java">abstract class Animal {
    public abstract String hacerSonido();
}
class Perro extends Animal {
    public Perro(String nombre) { super(nombre); }
    @Override public String hacerSonido() { return "Guau"; }
}
interface Pagable { double calcularPago(); }
class Factura implements Pagable {
    public double calcularPago() { return neto * 1.19; }
}</code></pre>
  </section>
  <section class="panel">
    <h2>Excepciones</h2>
    <pre><code class="java">try {
    System.out.println(notas[5]);
} catch (ArrayIndexOutOfBoundsException ex) {
    System.out.println("índice ilegal");
} finally {
    // corre igual
}
if (tope == null) throw new RuntimeException("vacía");</code></pre>
  </section>
  <section class="panel">
    <h2>Ordenar</h2>
    <pre><code class="java">// bubble: vecinos, bandera cambio, estable, mejor O(n)
// selection: un swap por pasada, no estable, O(n²)
// insertion: como cartas, estable, casi ordenado O(n)
Arrays.sort(a);   // lo que se usa de verdad</code></pre>
  </section>
  <section class="panel">
    <h2>Pila, cola, mapa, conjunto</h2>
    <pre><code class="java">Deque&lt;String&gt; pila = new ArrayDeque&lt;&gt;();
pila.push("A"); pila.pop();          // LIFO

Deque&lt;String&gt; cola = new ArrayDeque&lt;&gt;();
cola.offer("Ana"); cola.poll();      // FIFO

Set&lt;String&gt; set = new HashSet&lt;&gt;();    // sin repetir
Map&lt;String, Integer&gt; map = new HashMap&lt;&gt;();
map.put(p, map.getOrDefault(p, 0) + 1);</code></pre>
  </section>
  <section class="panel">
    <h2>Errores que vas a ver</h2>
    <ul>
      <li><code>illegal start of type</code> o <code>statements not expected outside of methods and initializers</code>: el if está fuera de un método.</li>
      <li><code>';' expected</code>: falta un punto y coma.</li>
      <li><code>cannot find symbol</code>: nombre mal escrito. Java distingue mayúsculas.</li>
      <li><code>missing return statement</code>: un camino no retorna.</li>
      <li><code>class X is public, should be declared in a file named X.java</code>.</li>
      <li><code>unmappable character</code>: compila con <code>-encoding UTF-8</code>.</li>
    </ul>
  </section>
</div>
<p>Escala de este curso: se aprueba con 4,0. En el código el decimal se escribe con punto.</p>
`;
