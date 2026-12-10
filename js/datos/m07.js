Curso.modulo({
  id: "edd",
  titulo: "Estructuras de datos",
  descripcion: "Nodos, listas, pilas, colas, conjuntos y mapas. Elegir según la operación, no por costumbre.",
  lecciones: [
    {
      id: "lista-simple",
      titulo: "Lista enlazada simple",
      minutos: 11,
      resumen: "Cada nodo guarda un dato y la referencia al siguiente. La cabeza es la puerta de entrada.",
      bloques: [
        { tipo: "html", html: "<p>En un arreglo, el elemento 5 está a un salto: <code>a[5]</code>. En una lista enlazada hay que caminar desde la cabeza. Cada <strong>nodo</strong> tiene el dato y <code>sig</code>, la referencia al que sigue. El último apunta a <code>null</code>.</p><p>Insertar al inicio es O(1): el nuevo apunta a la cabeza actual y después la cabeza pasa a ser el nuevo. El orden de esas dos líneas importa. Si mueves la cabeza primero, pierdes la lista. Buscar o llegar al final es O(n). Eliminar es «puentear»: el anterior queda apuntando al siguiente del que sacas.</p><p><code>LinkedList</code> de <code>java.util</code> es doblemente enlazada. Si te piden la lista simple, se escribe con nodos propios.</p>" },
        { tipo: "codigo", titulo: "Inicio y final", codigo: String.raw`class Nodo {
    int dato;
    Nodo sig;
}
Nodo cabeza;

void agregarAlInicio(int x) {
    Nodo nuevo = new Nodo();
    nuevo.dato = x;
    nuevo.sig = cabeza;   // primero
    cabeza = nuevo;        // después
}
void agregarAlFinal(int x) {
    Nodo nuevo = new Nodo();
    nuevo.dato = x;
    if (cabeza == null) { cabeza = nuevo; return; }
    Nodo act = cabeza;
    while (act.sig != null) act = act.sig;
    act.sig = nuevo;
}` },
        { tipo: "nota", tono: "ojo", titulo: "El dibujo", html: "<p>cabeza → 5 → 10 → 30 → null. Insertar 7 al inicio deja cabeza → 7 → 5 → 10 → 30 → null.</p>" },
      ],
      probar: {
        titulo: "Tres inserciones al inicio",
        ayuda: "Agregar 1, luego 2, luego 3 al inicio deja 3 → 2 → 1 → null.",
        archivo: "Lista.java",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        Lista lista = new Lista();
        lista.agregarAlInicio(1);
        lista.agregarAlInicio(2);
        lista.agregarAlInicio(3);
        System.out.println(lista);
    }
}
class Nodo {
    int dato;
    Nodo sig;
}
class Lista {
    Nodo cabeza;
    void agregarAlInicio(int x) {
        Nodo nuevo = new Nodo();
        nuevo.dato = x;
        nuevo.sig = cabeza;
        cabeza = nuevo;
    }
    public String toString() {
        String s = "";
        for (Nodo a = cabeza; a != null; a = a.sig) s += a.dato + " -> ";
        return s + "null";
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Sobre una lista simple, implementa <code>int contar()</code> y <code>void invertir()</code> sin crear nodos nuevos. <code>1 → 2 → 3 → null</code> queda <code>3 → 2 → 1 → null</code>.</p>",
        pista: "<p>Tres referencias: <code>prev</code>, <code>act</code> y <code>sig</code>. En cada paso, <code>act.sig = prev</code> y avanzas. Al final, la cabeza es <code>prev</code>.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
        Lista lista = new Lista();
        lista.agregarAlFinal(1);
        lista.agregarAlFinal(2);
        lista.agregarAlFinal(3);
        System.out.println(lista.contar());
        lista.invertir();
        System.out.println(lista);
    }
}
class Nodo {
    int dato;
    Nodo sig;
    Nodo(int d) { dato = d; }
}
class Lista {
    Nodo cabeza;
    void agregarAlFinal(int x) {
        Nodo nuevo = new Nodo(x);
        if (cabeza == null) { cabeza = nuevo; return; }
        Nodo act = cabeza;
        while (act.sig != null) act = act.sig;
        act.sig = nuevo;
    }
    int contar() { return 0; }
    void invertir() { }
    public String toString() {
        String s = "";
        for (Nodo a = cabeza; a != null; a = a.sig) s += a.dato + " -> ";
        return s + "null";
    }
}`,
        solucion: String.raw`int contar() {
    int n = 0;
    for (Nodo act = cabeza; act != null; act = act.sig) n++;
    return n;
}
void invertir() {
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
        { pregunta: "Insertar al inicio de una lista simple es…", opciones: ["O(n)", "O(1)", "O(n²)", "O(log n)"], correcta: 1, explicacion: "Dos asignaciones de referencias, sin recorrer." },
        { pregunta: "¿En qué orden se engancha un nodo al inicio?", opciones: ["Primero cabeza = nuevo, después nuevo.sig = cabeza", "Primero nuevo.sig = cabeza, después cabeza = nuevo", "Da lo mismo", "Solo se cambia el dato del primer nodo"], correcta: 1, explicacion: "Si mueves la cabeza antes, pierdes la referencia al resto de la lista." },
        { pregunta: "Llegar al elemento de la posición k cuesta…", opciones: ["O(1), como un arreglo", "O(k), hay que caminar desde la cabeza", "O(1) si la lista es larga", "Nada, las listas tienen índice"], correcta: 1, explicacion: "No hay acceso directo. Desde la cabeza, k saltos." },
      ],
    },
    {
      id: "lista-doble",
      titulo: "Lista doblemente enlazada",
      minutos: 8,
      resumen: "Cada nodo mira al anterior y al siguiente. Con un puntero a la cola, agregar al final es O(1).",
      bloques: [
        { tipo: "html", html: "<p>En la lista doble el nodo tiene <code>ant</code>, el dato y <code>sig</code>. Puedes caminar en los dos sentidos. Si además guardas <code>cola</code>, insertar al final no recorre: el nuevo apunta hacia atrás a la cola, la cola apunta hacia adelante al nuevo, y mueves <code>cola</code>.</p><p>Para sacar un nodo <code>a</code> que no es extremo: <code>a.ant.sig = a.sig</code> y <code>a.sig.ant = a.ant</code>. Si es la cabeza o la cola, hay que actualizar esos punteros. <code>java.util.LinkedList</code> es esta estructura.</p>" },
        { tipo: "codigo", titulo: "Agregar al final en O(1)", codigo: String.raw`void agregarAlFinal(int x) {
    Nodo n = new Nodo(x);
    if (cola == null) {
        cabeza = cola = n;
    } else {
        n.ant = cola;     // 1) el nuevo apunta atrás
        cola.sig = n;     // 2) el último apunta al nuevo
        cola = n;         // 3) mover la cola
    }
}` },
      ],
      probar: {
        titulo: "1, 2 y 3 hacia la cola",
        ayuda: "1 → 2 → 3 → null. Agregar al final conserva el orden de llegada.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        ListaDoble lista = new ListaDoble();
        lista.agregarAlFinal(1);
        lista.agregarAlFinal(2);
        lista.agregarAlFinal(3);
        System.out.println(lista);
    }
}
class Nodo {
    int dato;
    Nodo ant, sig;
    Nodo(int d) { dato = d; }
}
class ListaDoble {
    Nodo cabeza, cola;
    void agregarAlFinal(int x) {
        Nodo n = new Nodo(x);
        if (cola == null) { cabeza = cola = n; }
        else {
            n.ant = cola;
            cola.sig = n;
            cola = n;
        }
    }
    public String toString() {
        String s = "";
        for (Nodo a = cabeza; a != null; a = a.sig) s += a.dato + " -> ";
        return s + "null";
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>En un comentario, escribe las dos asignaciones para eliminar un nodo del medio <code>a</code>, sin perder el enlace hacia adelante ni hacia atrás.</p>",
        pista: "<p>El anterior debe saltar hacia el siguiente, y el siguiente debe mirar hacia el anterior.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
        // a.ant.sig = ?
        // a.sig.ant = ?
        System.out.println("puente");
    }
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        // a.ant.sig = a.sig;
        // a.sig.ant = a.ant;
        // Si a era cabeza o cola, actualizar esos punteros.
        System.out.println("puente");
    }
}`,
      },
      quiz: [
        { pregunta: "Con puntero a la cola, agregar al final es…", opciones: ["O(n)", "O(1)", "O(n²)", "Imposible"], correcta: 1, explicacion: "No recorres: enganchas el nuevo detrás de cola y mueves cola." },
        { pregunta: "¿Qué guarda cada nodo además del dato?", opciones: ["Solo sig", "ant y sig", "El arreglo completo", "Un HashMap"], correcta: 1, explicacion: "Doble: anterior y siguiente. Por eso se recorre en los dos sentidos." },
        { pregunta: "LinkedList de java.util es…", opciones: ["Una lista simple", "Una lista doble", "Un arreglo fijo", "Una pila que no permite recorrer"], correcta: 1, explicacion: "La clase de la biblioteca es doblemente enlazada. La simple, si te la piden, se escribe a mano." },
      ],
    },
    {
      id: "pila",
      titulo: "Pila: LIFO",
      minutos: 9,
      resumen: "El último en entrar es el primero en salir. Como una pila de platos.",
      bloques: [
        { tipo: "html", html: "<p>Una pila hace tres cosas en O(1): <code>push</code> (apilar), <code>pop</code> (sacar el tope) y <code>peek</code> (mirar el tope sin sacarlo). El último que entró es el primero que sale: LIFO.</p><p>Sirve para deshacer (Ctrl+Z), para ver si los paréntesis están balanceados y para las llamadas de métodos: cada llamada se apila y vuelve cuando termina. No uses la clase vieja <code>Stack</code>. En la biblioteca, <code>ArrayDeque</code> con <code>push</code> y <code>pop</code>.</p><p>Implementarla con nodos es igual que agregar al inicio de una lista: el tope es la cabeza. Si <code>pop</code> encuentra la pila vacía, lanza una excepción. Devolver null escondería el error.</p>" },
        { tipo: "codigo", titulo: "Pila genérica", codigo: String.raw`class Pila<T> {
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
}` },
      ],
      probar: {
        titulo: "1, 2, 3 entran; 3 sale primero",
        ayuda: "pop da 3, después 2, después 1.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        Pila<Integer> p = new Pila<>();
        p.push(1);
        p.push(2);
        p.push(3);
        System.out.println(p.pop());
        System.out.println(p.pop());
        System.out.println(p.pop());
    }
}
class Nodo<T> {
    T dato;
    Nodo<T> sig;
    Nodo(T dato, Nodo<T> sig) { this.dato = dato; this.sig = sig; }
}
class Pila<T> {
    private Nodo<T> tope;
    void push(T x) { tope = new Nodo<>(x, tope); }
    T pop() {
        if (tope == null) throw new RuntimeException("vacía");
        T x = tope.dato;
        tope = tope.sig;
        return x;
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Invierte un String con una pila: <code>Deque&lt;Character&gt; pila = new ArrayDeque&lt;&gt;()</code>. <code>invertir(\"hola\")</code> devuelve <code>aloh</code>. ¿Por qué una cola no serviría?</p>",
        pista: "<p>Push de cada carácter y después pop armando el resultado. La cola devolvería las letras en el mismo orden.</p>",
        codigoInicial: String.raw`import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    static String invertir(String s) {
        return s;
    }
    public static void main(String[] args) {
        System.out.println(invertir("hola"));
    }
}`,
        solucion: String.raw`import java.util.ArrayDeque;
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
        solucionHtml: "<p>Una cola es FIFO: la primera letra en entrar sería la primera en salir, y «hola» seguiría siendo «hola». La pila entrega primero la última letra.</p>",
      },
      quiz: [
        { pregunta: "El historial del botón Atrás de un navegador se modela con…", opciones: ["Una cola", "Una pila", "Un HashSet", "Una matriz"], correcta: 1, explicacion: "Vuelves a la última página que visitaste. LIFO." },
        { pregunta: "push y pop bien implementados son…", opciones: ["O(n)", "O(1)", "O(n²)", "O(log n)"], correcta: 1, explicacion: "Solo se toca el tope. No se recorre la pila." },
        { pregunta: "¿Qué clase de java.util conviene para una pila?", opciones: ["La clase Stack, es la moderna", "ArrayDeque", "HashMap", "Arrays"], correcta: 1, explicacion: "Stack es vieja. ArrayDeque ofrece push y pop." },
      ],
    },
    {
      id: "cola",
      titulo: "Cola: FIFO",
      minutos: 9,
      resumen: "El primero en entrar es el primero en salir. Como la fila del banco.",
      bloques: [
        { tipo: "html", html: "<p>En una cola se encola por el final (<code>offer</code> o <code>encolar</code>) y se desencola por el frente (<code>poll</code>). El primero que llegó es el primero que atiendes: FIFO. <code>peek</code> mira el frente sin sacarlo. Las tres operaciones son O(1) si guardas frente y fin.</p><p>Ejemplos: la fila del banco, la cola de impresión, el recorrido BFS de un grafo. Una cola no sirve para deshacer: devolvería lo más antiguo, no lo último que hiciste.</p><p>Ojo al desencolar el último: si <code>frente</code> queda null, <code>fin</code> también tiene que quedar null. Si no, el siguiente encolado se engancha a un nodo que ya no está en la cola.</p>" },
        { tipo: "codigo", titulo: "Frente y fin", codigo: String.raw`class Cola<T> {
    private Nodo<T> frente, fin;
    void encolar(T x) {
        Nodo<T> n = new Nodo<>(x);
        if (fin == null) frente = fin = n;
        else { fin.sig = n; fin = n; }
    }
    T desencolar() {
        T x = frente.dato;
        frente = frente.sig;
        if (frente == null) fin = null;  // quedó vacía
        return x;
    }
}` },
      ],
      probar: {
        titulo: "Ana, Beto y Caro",
        ayuda: "Salen en el mismo orden: Ana, Beto, Caro.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        Cola<String> fila = new Cola<>();
        fila.encolar("Ana");
        fila.encolar("Beto");
        fila.encolar("Caro");
        System.out.println(fila.desencolar());
        System.out.println(fila.desencolar());
        System.out.println(fila.desencolar());
    }
}
class Nodo<T> {
    T dato;
    Nodo<T> sig;
    Nodo(T d) { dato = d; }
}
class Cola<T> {
    private Nodo<T> frente, fin;
    void encolar(T x) {
        Nodo<T> n = new Nodo<>(x);
        if (fin == null) frente = fin = n;
        else { fin.sig = n; fin = n; }
    }
    T desencolar() {
        T x = frente.dato;
        frente = frente.sig;
        if (frente == null) fin = null;
        return x;
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Simula una fila de impresión. Encola <code>tareaA</code>, <code>tareaB</code> y <code>tareaC</code>. Imprime quién se imprime primero. En un comentario, di por qué una pila imprimiría otra.</p>",
        pista: "<p>La cola entrega tareaA. La pila entregaría tareaC, la última que entró.</p>",
        codigoInicial: String.raw`import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        Deque<String> impresora = new ArrayDeque<>();
    }
}`,
        solucion: String.raw`import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        Deque<String> impresora = new ArrayDeque<>();
        impresora.offer("tareaA");
        impresora.offer("tareaB");
        impresora.offer("tareaC");
        // Una pila haría pop de tareaC, la última en entrar.
        System.out.println(impresora.poll());
    }
}`,
      },
      quiz: [
        { pregunta: "Atender pedidos en el orden en que llegaron se modela con…", opciones: ["Una pila", "Una cola", "Un HashSet", "Selection sort"], correcta: 1, explicacion: "FIFO: el primero que llegó es el primero que sale." },
        { pregunta: "Al desencolar el último elemento hay que…", opciones: ["Dejar fin apuntando al nodo viejo", "Poner fin en null si frente quedó null", "Borrar la clase Cola", "Llamar a push"], correcta: 1, explicacion: "Si no limpias fin, el próximo encolar se engancha mal." },
        { pregunta: "offer y poll en ArrayDeque, usados como cola, son…", opciones: ["O(n)", "O(1)", "O(n²)", "O(log n)"], correcta: 1, explicacion: "Tocar el frente o el fin no recorre la estructura." },
      ],
    },
    {
      id: "hash",
      titulo: "HashSet y HashMap",
      minutos: 11,
      resumen: "Buscar en promedio en un paso. El conjunto no repite. El mapa asocia clave y valor.",
      bloques: [
        { tipo: "html", html: "<p>Un <code>HashSet</code> guarda elementos sin repetir y sin un orden que puedas contar. <code>add</code> de un duplicado no cambia el conjunto. <code>contains</code> y <code>size</code> responden, en promedio, en O(1). Sirve para «¿este número ya apareció?».</p><p>Un <code>HashMap</code> asocia una clave con un valor. <code>put</code> guarda, <code>get</code> recupera. Si la clave no está, <code>get</code> devuelve <code>null</code>. <code>getOrDefault(clave, 0)</code> evita ese null cuando cuentas. Las claves son únicas: un segundo <code>put</code> con la misma clave reemplaza el valor.</p><p>Por dentro, la clave pasa por <code>hashCode()</code> y eso elige un casillero. Si dos claves caen en el mismo, hay una colisión y esa casilla se alarga. Por eso el O(1) es el caso promedio: el peor, con muchas colisiones, es O(n). Si redefines <code>equals</code>, también redefines <code>hashCode</code>. Si no, el mapa «pierde» objetos que para ti son iguales.</p>" },
        { tipo: "codigo", titulo: "Ramos y frecuencias", codigo: String.raw`Set<String> ramos = new HashSet<>();
ramos.add("Java");
ramos.add("Java");          // duplicado: se ignora
ramos.size();               // 1
ramos.contains("Java");     // true

Map<String, Integer> frec = new HashMap<>();
for (String p : "la casa la mesa".split(" ")) {
    frec.put(p, frec.getOrDefault(p, 0) + 1);
}
frec.get("la");             // 2
frec.get("auto");           // null
for (Map.Entry<String, Integer> e : frec.entrySet()) {
    System.out.println(e.getKey() + "=" + e.getValue());
}` },
        { tipo: "nota", tono: "ojo", titulo: "Sin orden de llegada", html: "<p>El for de <code>entrySet</code> no promete que «la» salga antes que «casa». Si necesitas el orden en que aparecieron las palabras, un HashMap solo no alcanza: guarda también una lista, o usa <code>LinkedHashMap</code>.</p>" },
      ],
      probar: {
        titulo: "Cuenta las palabras",
        ayuda: "la sale 2. casa y mesa salen 1. El orden de las líneas puede variar.",
        codigo: String.raw`import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> frec = new HashMap<>();
        for (String p : "la casa la mesa".split(" ")) {
            frec.put(p, frec.getOrDefault(p, 0) + 1);
        }
        System.out.println(frec.get("la"));
        System.out.println(frec.get("auto"));
        for (Map.Entry<String, Integer> e : frec.entrySet()) {
            System.out.println(e.getKey() + "=" + e.getValue());
        }
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>a) <code>primerNoRepetido</code> retorna el primer carácter que aparece una sola vez, o null. Usa un <code>HashMap&lt;Character, Integer&gt;</code>. «programar» → p. «aabb» → null. b) <code>tieneDuplicados</code> con un <code>HashSet</code>: <code>{1, 2, 1}</code> → true.</p>",
        pista: "<p>Primero cuentas, después recorres el String otra vez y devuelves el primer carácter cuya cuenta es 1. En el set, <code>add</code> retorna false si el número ya estaba.</p>",
        codigoInicial: String.raw`import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;

public class Main {
    static Character primerNoRepetido(String s) {
        return null;
    }
    static boolean tieneDuplicados(int[] a) {
        return false;
    }
    public static void main(String[] args) {
        System.out.println(primerNoRepetido("programar"));
        System.out.println(primerNoRepetido("aabb"));
        System.out.println(tieneDuplicados(new int[] {1, 2, 1}));
    }
}`,
        solucion: String.raw`import java.util.HashMap;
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
        for (int x : a) {
            if (!vistos.add(x)) return true;
        }
        return false;
    }
    public static void main(String[] args) {
        System.out.println(primerNoRepetido("programar"));
        System.out.println(primerNoRepetido("aabb"));
        System.out.println(tieneDuplicados(new int[] {1, 2, 1}));
    }
}`,
      },
      quiz: [
        { pregunta: "ramos.add(\"Java\") dos veces. ¿Cuánto vale size()?", opciones: ["2", "1", "0", "Depende del orden"], correcta: 1, explicacion: "HashSet ignora el duplicado. La clave, o el elemento, es única." },
        { pregunta: "frec.get(\"auto\") si nunca hiciste put de esa clave.", opciones: ["0", "\"auto\"", "null", "Lanza una excepción siempre"], correcta: 2, explicacion: "get devuelve null si la clave no está. getOrDefault sirve cuando quieres un 0 para contar." },
        { pregunta: "Si escribes equals en tu clase y la usas de clave, también debes…", opciones: ["Borrar hashCode", "Escribir hashCode de forma coherente con equals", "Hacer la clase abstract", "Usar == en el mapa"], correcta: 1, explicacion: "El mapa ubica por hashCode y confirma con equals. Si no coinciden, dos objetos «iguales» no se encuentran." },
      ],
    },
    {
      id: "elegir-estructura",
      titulo: "Qué estructura usar",
      minutos: 8,
      resumen: "La pregunta no es cuál es la más moderna. Es qué operación tienes que hacer rápido.",
      bloques: [
        { tipo: "html", html: "<div class=\"tabla-wrap\"><table><thead><tr><th>Estructura</th><th>Insertar</th><th>Buscar</th><th>Eliminar</th><th>En java.util</th></tr></thead><tbody><tr><td>Lista simple</td><td>O(1) al inicio, O(n) al final</td><td>O(n)</td><td>O(n)</td><td>LinkedList es doble. La simple se escribe con un nodo y una cabeza.</td></tr><tr><td>Lista doble</td><td>O(1) al inicio y al final</td><td>O(n)</td><td>O(1) si ya tienes el nodo</td><td>LinkedList</td></tr><tr><td>Pila</td><td>push O(1)</td><td>peek del tope O(1)</td><td>pop O(1)</td><td>ArrayDeque. Evita la clase Stack.</td></tr><tr><td>Cola</td><td>offer O(1)</td><td>peek del frente O(1)</td><td>poll O(1)</td><td>ArrayDeque o LinkedList</td></tr><tr><td>HashSet</td><td>add O(1) promedio</td><td>contains O(1) promedio</td><td>remove O(1) promedio</td><td>HashSet</td></tr><tr><td>HashMap</td><td>put O(1) promedio</td><td>get O(1) promedio</td><td>remove O(1) promedio</td><td>HashMap</td></tr></tbody></table></div><p>El asterisco del promedio importa: si todo cae en el mismo casillero, un hash se degrada a O(n). Para el curso, quédate con «en promedio, un paso».</p><p>Checkpoint: historial de Atrás → pila. Pedidos en orden de llegada → cola. Contar palabras → HashMap. Saber si un número ya salió → HashSet.</p>" },
      ],
      probar: {
        titulo: "Elige en voz alta, el programa confirma",
        ayuda: "Cuatro líneas: pila, cola, mapa, conjunto.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        System.out.println("Atrás del navegador: pila");
        System.out.println("Pedidos en orden: cola");
        System.out.println("Contar palabras: mapa");
        System.out.println("¿Ya apareció?: conjunto");
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Para cada situación, escribe la estructura en un comentario y haz que el programa imprima las cuatro palabras: pila, cola, mapa, conjunto.</p><ol><li>Historial del botón Atrás.</li><li>Atender pedidos en el orden en que llegaron.</li><li>Contar cuántas veces aparece cada palabra.</li><li>Saber si un número ya apareció en un arreglo.</li></ol>",
        pista: "<p>LIFO, FIFO, clave→cantidad, y pertenencia sin duplicados.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
    }
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        // 1 LIFO
        System.out.println("pila");
        // 2 FIFO
        System.out.println("cola");
        // 3 clave y cantidad
        System.out.println("mapa");
        // 4 pertenencia
        System.out.println("conjunto");
    }
}`,
      },
      quiz: [
        { pregunta: "Historial del botón Atrás.", opciones: ["Cola", "Pila", "HashMap", "Matriz"], correcta: 1, explicacion: "Lo último visitado es lo primero a lo que vuelves." },
        { pregunta: "Atender en el orden de llegada.", opciones: ["Pila", "Cola", "HashSet", "Selection sort"], correcta: 1, explicacion: "FIFO." },
        { pregunta: "Contar cuántas veces aparece cada palabra.", opciones: ["HashMap", "Pila", "Un solo int", "Lista doble"], correcta: 0, explicacion: "La palabra es la clave y el conteo es el valor." },
        { pregunta: "Saber si un número ya apareció.", opciones: ["HashSet", "Cola", "Dos arreglos siempre", "switch"], correcta: 0, explicacion: "contains en promedio es O(1), y el set no guarda duplicados." },
      ],
    },
  ],
});
