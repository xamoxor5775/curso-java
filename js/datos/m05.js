Curso.modulo({
  id: "poo",
  titulo: "Programación orientada a objetos",
  descripcion: "Clases, objetos, herencia, polimorfismo e interfaces. El molde y lo que sale del molde.",
  lecciones: [
    {
      id: "clases-y-objetos",
      titulo: "Clases y objetos",
      minutos: 9,
      resumen: "La clase es el molde. El objeto es una pieza hecha con ese molde.",
      bloques: [
        { tipo: "html", html: "<p>Hasta ahora todo era <code>static</code> y vivía en la clase. Un <strong>objeto</strong> es un valor con sus propios datos y sus propios comportamientos. La <strong>clase</strong> describe qué datos (atributos) y qué acciones (métodos) tiene cada objeto.</p><p>Piensa en un ramo. La clase <code>Alumno</code> dice que todo alumno tiene nombre y nota, y que se le puede preguntar si aprobó. <code>new Alumno(...)</code> fabrica un alumno concreto. Puedes tener muchos, y cada uno guarda su propia nota.</p><p>El tipo de la variable y la clase del objeto pueden coincidir: <code>Alumno a = new Alumno(...)</code>. Más adelante el tipo de la variable será más general que el objeto real. Eso es el polimorfismo.</p>" },
        { tipo: "codigo", titulo: "Molde y una instancia", codigo: String.raw`public class Alumno {
    String nombre;
    double nota;
    boolean aprobo() {
        return nota >= 4.0;
    }
}
// en main:
Alumno a = new Alumno();
a.nombre = "Isi";
a.nota = 6.5;
System.out.println(a.aprobo()); // true` },
      ],
      probar: {
        titulo: "Dos alumnos, dos notas",
        ayuda: "Isi aprueba, Mateo no. Son dos objetos distintos de la misma clase.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        Alumno isi = new Alumno();
        isi.nombre = "Isi";
        isi.nota = 6.5;
        Alumno mateo = new Alumno();
        mateo.nombre = "Mateo";
        mateo.nota = 3.8;
        System.out.println(isi.nombre + " " + isi.aprobo());
        System.out.println(mateo.nombre + " " + mateo.aprobo());
    }
}
class Alumno {
    String nombre;
    double nota;
    boolean aprobo() {
        return nota >= 4.0;
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Crea una clase <code>Auto</code> con atributo <code>String patente</code> y un método <code>boolean esDeSantiago()</code> que retorne true si la patente empieza con <code>B</code>. En main, crea un auto con patente <code>BBCD12</code> e imprime el resultado. Inventa tú el ejemplo: la idea es que la clase sea el molde y el auto, el objeto.</p>",
        pista: "<p><code>patente.startsWith(\"B\")</code>. El objeto se crea con <code>new Auto()</code> y después le asignas la patente.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
    }
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        Auto movil = new Auto();
        movil.patente = "BBCD12";
        System.out.println(movil.esDeSantiago());
    }
}
class Auto {
    String patente;
    boolean esDeSantiago() {
        return patente.startsWith("B");
    }
}`,
      },
      quiz: [
        { pregunta: "¿Cuál es la diferencia entre clase y objeto?", opciones: ["Son sinónimos", "La clase es el molde; el objeto es una instancia creada con new", "El objeto se escribe una vez y la clase se copia sola", "La clase vive en la JVM y el objeto en el JDK"], correcta: 1, explicacion: "Una clase Alumno, muchos alumnos. new fabrica la instancia." },
        { pregunta: "Dos variables Alumno creadas con new. ¿Comparten la nota?", opciones: ["Sí, siempre", "No: cada objeto tiene sus atributos", "Solo si son static", "Solo si se llaman igual"], correcta: 1, explicacion: "Los atributos de instancia pertenecen al objeto. Cambiar la nota de Isi no toca la de Mateo." },
        { pregunta: "¿Qué hace new?", opciones: ["Borra la clase", "Reserva el objeto y llama al constructor", "Compila el archivo", "Importa java.util"], correcta: 1, explicacion: "new crea la instancia. Si no escribiste constructor, Java pone uno vacío." },
      ],
    },
    {
      id: "constructores",
      titulo: "Constructores y this",
      minutos: 8,
      resumen: "El constructor deja el objeto listo. this es el objeto que se está construyendo.",
      bloques: [
        { tipo: "html", html: "<p>Un <strong>constructor</strong> es un bloque con el mismo nombre de la clase y sin tipo de retorno. Se ejecuta cuando haces <code>new</code>. Sirve para exigir los datos desde el nacimiento: un alumno sin nombre no debería existir.</p><p><code>this</code> es el objeto actual. <code>this.nombre = nombre</code> distingue el atributo del parámetro cuando se llaman igual. Si no chocan los nombres, <code>this</code> es opcional, pero deja claro que hablas del atributo.</p><p>Si escribes un constructor con parámetros, el constructor vacío deja de existir solo. Hay que escribirlo si todavía lo quieres.</p>" },
        { tipo: "codigo", titulo: "Alumno que nace completo", codigo: String.raw`public class Alumno {
    private String nombre;
    private double nota;
    public Alumno(String nombre, double nota) {
        this.nombre = nombre;
        this.nota = nota;
    }
    public String getNombre() { return nombre; }
    public boolean aprobo() { return nota >= 4.0; }
}
Alumno a = new Alumno("Isi", 6.5);
a.aprobo(); // true` },
      ],
      probar: {
        titulo: "new con los datos",
        ayuda: "true, porque 6.5 aprueba.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        Alumno a = new Alumno("Isi", 6.5);
        System.out.println(a.getNombre());
        System.out.println(a.aprobo());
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
}`,
      },
      ejercicio: {
        enunciado: "<p>El constructor de abajo asigna mal: el parámetro se copia a sí mismo y el atributo queda null. Usa <code>this</code> para que imprima <code>Camila</code>.</p>",
        pista: "<p>A la izquierda va el atributo: <code>this.nombre</code>. A la derecha, el parámetro.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
        Alumno a = new Alumno("Camila", 5.0);
        System.out.println(a.nombre);
    }
}
class Alumno {
    String nombre;
    double nota;
    Alumno(String nombre, double nota) {
        nombre = nombre;
        nota = nota;
    }
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        Alumno a = new Alumno("Camila", 5.0);
        System.out.println(a.nombre);
    }
}
class Alumno {
    String nombre;
    double nota;
    Alumno(String nombre, double nota) {
        this.nombre = nombre;
        this.nota = nota;
    }
}`,
      },
      quiz: [
        { pregunta: "¿Cómo se reconoce un constructor?", opciones: ["Se llama igual que la clase y no tiene tipo de retorno", "Siempre se llama main", "Retorna void y se llama new", "Es un comentario"], correcta: 0, explicacion: "Mismo nombre que la clase, sin int ni void delante. new lo llama." },
        { pregunta: "¿Para qué sirve this.nombre = nombre?", opciones: ["Para borrar el objeto", "Para guardar el parámetro en el atributo cuando se llaman igual", "Para heredar", "Para hacer el método static"], correcta: 1, explicacion: "Sin this, nombre = nombre no toca el atributo: es el parámetro asignándose a sí mismo." },
        { pregunta: "Si escribes Alumno(String, double), ¿sigue existiendo Alumno()?", opciones: ["Sí, Java siempre lo deja", "No, a menos que tú también lo declares", "Solo si la clase es abstract", "Solo en ArrayList"], correcta: 1, explicacion: "El constructor vacío automático desaparece cuando escribes cualquier otro." },
      ],
    },
    {
      id: "encapsulamiento",
      titulo: "Encapsulamiento",
      minutos: 8,
      resumen: "Los datos quedan private. Se entra por métodos, no por la ventana.",
      bloques: [
        { tipo: "html", html: "<p>Si <code>nota</code> es pública, cualquiera escribe <code>a.nota = 80</code> o <code>a.nota = -3</code> y el objeto deja de tener sentido. <strong>Encapsular</strong> es dejar los atributos <code>private</code> y ofrecer métodos para leer y, si corresponde, para cambiar.</p><p>El getter <code>getNombre()</code> solo lee. El setter puede negarse: <code>depositar</code> suma solo si el monto es positivo; <code>retirar</code> no deja la cuenta en negativo. La regla del negocio queda en un solo lugar.</p><p>Quien usa la clase no necesita saber si la nota está en un double o se calcula. Le pregunta <code>aprobo()</code>. Mañana puedes cambiar la representación y el resto del programa sigue igual.</p>" },
        { tipo: "codigo", titulo: "Private y métodos", codigo: String.raw`public class Alumno {
    private String nombre;
    private double nota;
    public Alumno(String nombre, double nota) {
        this.nombre = nombre;
        this.nota = nota;
    }
    public String getNombre() { return nombre; }
    public boolean aprobo() { return nota >= 4.0; }
}` },
      ],
      probar: {
        titulo: "La nota no se toca desde fuera",
        ayuda: "Compila e imprime true. Si en main escribes a.nota, el compilador dice que nota es private.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        Alumno a = new Alumno("Isi", 6.5);
        System.out.println(a.getNombre());
        System.out.println(a.aprobo());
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
}`,
      },
      ejercicio: {
        enunciado: "<p>Completa <code>depositar</code> para que sume solo si el monto es mayor que 0, y <code>retirar</code> para que reste y retorne true si alcanza el saldo. Si no alcanza, retorna false y no cambia nada. Parte con saldo 1000, deposita 500, deposita -100 y retira 300. El saldo final es 1200.</p>",
        pista: "<p>El saldo es private: solo estos métodos pueden cambiarlo. Revisa el monto antes de tocar el saldo.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
        CuentaBancaria c = new CuentaBancaria(1000);
        c.depositar(500);
        c.depositar(-100);
        c.retirar(300);
        System.out.println(c.getSaldo());
    }
}
class CuentaBancaria {
    private double saldo;
    public CuentaBancaria(double saldo) { this.saldo = saldo; }
    public double getSaldo() { return saldo; }
    public void depositar(double monto) { }
    public boolean retirar(double monto) { return false; }
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        CuentaBancaria c = new CuentaBancaria(1000);
        c.depositar(500);
        c.depositar(-100);
        c.retirar(300);
        System.out.println(c.getSaldo());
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
      quiz: [
        { pregunta: "¿Por qué el atributo se declara private?", opciones: ["Para que el programa sea más lento", "Para que solo la propia clase lo modifique, con reglas", "Porque private es obligatorio en main", "Para poder usar new"], correcta: 1, explicacion: "Encapsular protege el estado. Afuera se entra por métodos." },
        { pregunta: "Un getter típico…", opciones: ["Borra el atributo", "Retorna el atributo sin dejar que cualquiera lo pise", "Es un constructor", "Tiene que ser static"], correcta: 1, explicacion: "getNombre() deja leer. No abre la puerta a nota = -3 desde main." },
        { pregunta: "depositar(-100) bien encapsulado…", opciones: ["Deja el saldo negativo", "Ignora el monto", "No compila por el signo menos", "Borra la cuenta"], correcta: 1, explicacion: "La regla «solo si monto > 0» vive dentro de la clase. El llamado inválido no hace nada." },
      ],
    },
    {
      id: "herencia",
      titulo: "Herencia: es un",
      minutos: 11,
      resumen: "extends reutiliza. super llama al constructor del padre. abstract obliga a completar el método.",
      bloques: [
        { tipo: "html", html: "<p>Si un perro, un gato y una vaca <strong>son</strong> animales, la clase <code>Animal</code> guarda lo común (el nombre) y cada subclase agrega lo propio. <code>class Perro extends Animal</code>. Java solo permite un padre: una sola cadena de <code>extends</code>.</p><p><code>super(nombre)</code> llama al constructor del padre y tiene que ser la primera línea del constructor hijo. <code>@Override</code> avisa que estás redefiniendo un método. Si te equivocas en el nombre, el compilador te lo dice.</p><p>Una clase <code>abstract</code> puede tener métodos sin cuerpo: <code>abstract String hacerSonido()</code>. No se puede hacer <code>new Animal(...)</code>, porque faltaría ese método. Sirve de molde para las hijas, no de objeto.</p>" },
        { tipo: "codigo", titulo: "Animal y Perro", codigo: String.raw`abstract class Animal {
    private String nombre;
    public Animal(String nombre) { this.nombre = nombre; }
    public String getNombre() { return nombre; }
    public abstract String hacerSonido();
}
class Perro extends Animal {
    public Perro(String nombre) {
        super(nombre);          // primera línea
    }
    @Override
    public String hacerSonido() { return "Guau"; }
}` },
      ],
      probar: {
        titulo: "Firulais ladra",
        ayuda: "La salida es Guau. El objeto es un Perro guardado en una variable... aquí la variable también es Perro. En la lección siguiente la variable será Animal.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        Perro p = new Perro("Firulais");
        System.out.println(p.getNombre());
        System.out.println(p.hacerSonido());
    }
}
abstract class Animal {
    private String nombre;
    public Animal(String nombre) { this.nombre = nombre; }
    public String getNombre() { return nombre; }
    public abstract String hacerSonido();
}
class Perro extends Animal {
    public Perro(String nombre) { super(nombre); }
    @Override
    public String hacerSonido() { return "Guau"; }
}`,
      },
      ejercicio: {
        enunciado: "<p>Agrega <code>Gato</code> que extienda <code>Animal</code>, llame a <code>super</code> y retorne <code>Miau</code>. En main imprime el sonido de un gato llamado Michi.</p>",
        pista: "<p>Copia la forma de Perro y cambia el texto. No intentes <code>new Animal</code>.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
    }
}
abstract class Animal {
    private String nombre;
    public Animal(String nombre) { this.nombre = nombre; }
    public abstract String hacerSonido();
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        Gato g = new Gato("Michi");
        System.out.println(g.hacerSonido());
    }
}
abstract class Animal {
    private String nombre;
    public Animal(String nombre) { this.nombre = nombre; }
    public abstract String hacerSonido();
}
class Gato extends Animal {
    public Gato(String nombre) { super(nombre); }
    @Override
    public String hacerSonido() { return "Miau"; }
}`,
      },
      quiz: [
        { pregunta: "¿Qué significa extends?", opciones: ["La clase hija es un caso del padre y hereda sus miembros", "Las dos clases no se relacionan", "Se pueden heredar varias clases a la vez", "Borra los métodos del padre"], correcta: 0, explicacion: "Herencia es relación «es un». Un Perro es un Animal. Java permite un solo extends." },
        { pregunta: "¿Por qué new Animal(\"x\") no compila si Animal es abstracta?", opciones: ["Porque el nombre es corto", "Porque una clase abstracta no se instancia: le faltan métodos por definir", "Porque falta Scanner", "Porque super está prohibido"], correcta: 1, explicacion: "Abstract significa «todavía no está completa». Las hijas concretas sí se crean con new." },
        { pregunta: "super(nombre) en el constructor del hijo…", opciones: ["Puede ir en cualquier línea", "Tiene que ser la primera instrucción del constructor", "Reemplaza a this", "Solo funciona en interfaces"], correcta: 1, explicacion: "Primero se construye la parte del padre, después el resto del hijo." },
      ],
    },
    {
      id: "polimorfismo",
      titulo: "Polimorfismo",
      minutos: 10,
      resumen: "La variable dice Animal. El objeto, en ejecución, dice Guau, Miau o Muuu.",
      bloques: [
        { tipo: "html", html: "<p>Puedes guardar un <code>Perro</code> en una variable <code>Animal</code>, porque un perro es un animal. El compilador solo ve los métodos de <code>Animal</code>. En ejecución, <code>hacerSonido()</code> usa el método del objeto real. A eso se le llama enlace dinámico.</p><p>La ganancia: un <code>for</code> recorre la granja sin preguntar de qué clase es cada uno. Agregas un <code>Caballo</code> y el for no se toca.</p><p>No confundir con la sobrecarga. <strong>Sobrecarga</strong>: mismo nombre, distintos parámetros, se decide al compilar. <strong>Sobrescritura</strong>: la subclase redefine el método del padre, se decide al ejecutar.</p>" },
        { tipo: "codigo", titulo: "Una granja", codigo: String.raw`List<Animal> granja = new ArrayList<>();
granja.add(new Perro("Firulais"));
granja.add(new Gato("Michi"));
granja.add(new Vaca("Lola"));
for (Animal a : granja) {
    System.out.println(a.hacerSonido());
}
// Guau
// Miau
// Muuu` },
      ],
      probar: {
        titulo: "El for no sabe quién es quién",
        ayuda: "Tres líneas: Guau, Miau, Muuu. El tipo de la variable es Animal en las tres.",
        codigo: String.raw`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Animal> granja = new ArrayList<>();
        granja.add(new Perro("Firulais"));
        granja.add(new Gato("Michi"));
        granja.add(new Vaca("Lola"));
        for (Animal a : granja) {
            System.out.println(a.hacerSonido());
        }
    }
}
abstract class Animal {
    private String nombre;
    public Animal(String nombre) { this.nombre = nombre; }
    public abstract String hacerSonido();
}
class Perro extends Animal {
    public Perro(String nombre) { super(nombre); }
    public String hacerSonido() { return "Guau"; }
}
class Gato extends Animal {
    public Gato(String nombre) { super(nombre); }
    public String hacerSonido() { return "Miau"; }
}
class Vaca extends Animal {
    public Vaca(String nombre) { super(nombre); }
    public String hacerSonido() { return "Muuu"; }
}`,
      },
      ejercicio: {
        enunciado: "<p>Crea una clase abstracta <code>Figura</code> con <code>abstract double area()</code>. Haz <code>Circulo</code> (π r²) y <code>Rectangulo</code> (base × altura). Guarda una de cada una en un <code>List&lt;Figura&gt;</code> e imprime las áreas. ¿Por qué no puedes hacer <code>new Figura()</code>?</p>",
        pista: "<p>Figura es abstracta: no está completa. El for llama <code>f.area()</code> y cada objeto responde con su fórmula.</p>",
        codigoInicial: String.raw`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Figura> figuras = new ArrayList<>();
    }
}`,
        solucion: String.raw`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Figura> figuras = new ArrayList<>();
        figuras.add(new Circulo(1));
        figuras.add(new Rectangulo(2, 3));
        for (Figura f : figuras) {
            System.out.println(f.area());
        }
        // new Figura() no compila: la clase es abstracta.
    }
}
abstract class Figura {
    abstract double area();
}
class Circulo extends Figura {
    private double radio;
    Circulo(double radio) { this.radio = radio; }
    double area() { return Math.PI * radio * radio; }
}
class Rectangulo extends Figura {
    private double base, altura;
    Rectangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }
    double area() { return base * altura; }
}`,
        solucionHtml: "<p><code>new Figura()</code> no compila porque <code>Figura</code> es abstracta: tiene un método sin cuerpo. Solo se instancian las subclases que implementan <code>area()</code>.</p>",
      },
      quiz: [
        { pregunta: "Animal a = new Perro(\"Rex\"); a.hacerSonido(); ¿qué método se ejecuta?", opciones: ["El de Animal, vacío", "El de Perro, el del objeto real", "Los dos, primero el padre", "Ninguno: no compila"], correcta: 1, explicacion: "El compilador ve Animal. En ejecución manda el objeto, que es un Perro. Enlace dinámico." },
        { pregunta: "¿Qué ventaja tiene el for sobre List<Animal>?", opciones: ["Hay que reescribirlo para cada especie", "Puedes agregar un Caballo sin tocar el for", "Solo acepta una especie", "Evita usar new"], correcta: 1, explicacion: "El for habla con Animal. Cualquier hija nueva entra a la lista y el ciclo sigue igual." },
        { pregunta: "Sobrecarga y sobrescritura. ¿Cuál se decide al ejecutar?", opciones: ["La sobrecarga", "La sobrescritura (override)", "Las dos al compilar", "Ninguna"], correcta: 1, explicacion: "Override: el objeto real elige. Overload: el compilador elige por los tipos de los argumentos." },
      ],
    },
    {
      id: "interfaces",
      titulo: "Interfaces y clases abstractas",
      minutos: 10,
      resumen: "Implements es «puede hacer». Extends es «es un». Una clase puede implementar varias interfaces.",
      bloques: [
        { tipo: "html", html: "<p>Una <strong>interfaz</strong> es un contrato: métodos que alguien se compromete a tener. No guarda estado (salvo constantes <code>public static final</code>) y no tiene constructor. Se adopta con <code>implements</code>. Una clase puede implementar varias interfaces, y solo puede extender una clase.</p><p>Ni la interfaz ni la clase abstracta se crean con <code>new</code>. La diferencia de idea: la clase abstracta dice «es un» y puede traer atributos. La interfaz dice «puede hacer» y se combina. Un gato es un animal (extends) y además puede ser sonoro (implements).</p><p>En Chile el IVA es 19%. Una factura y un sueldo no son la misma cosa, pero los dos se pueden pagar. Eso es interfaz, no herencia: no tiene sentido decir que una factura «es un» empleado.</p>" },
        { tipo: "codigo", titulo: "Un contrato Sonoro", codigo: String.raw`interface Sonoro {
    String hacerSonido();
}
class Alarma implements Sonoro {
    public String hacerSonido() { return "Riiiing"; }
}
// Sonoro[] cosas = { new Gato("Tom"), new Alarma() };` },
        { tipo: "html", html: "<div class=\"tabla-wrap\"><table><thead><tr><th></th><th>Interfaz</th><th>Clase abstracta</th></tr></thead><tbody><tr><td>Palabra</td><td><code>implements</code></td><td><code>extends</code></td></tr><tr><td>¿Cuántas?</td><td>Varias</td><td>Solo una</td></tr><tr><td>Atributos</td><td>Solo constantes</td><td>Sí, con estado</td></tr><tr><td>Constructor</td><td>No</td><td>Sí</td></tr><tr><td>Idea</td><td>puede hacer</td><td>es un</td></tr><tr><td>new</td><td>No</td><td>No</td></tr></tbody></table></div>" },
      ],
      probar: {
        titulo: "Gato y alarma, el mismo contrato",
        ayuda: "Miau y Riiiing. El arreglo es de tipo Sonoro.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        Sonoro[] cosas = { new Gato("Tom"), new Alarma() };
        for (Sonoro s : cosas) {
            System.out.println(s.hacerSonido());
        }
    }
}
interface Sonoro {
    String hacerSonido();
}
class Gato implements Sonoro {
    private String nombre;
    Gato(String nombre) { this.nombre = nombre; }
    public String hacerSonido() { return "Miau"; }
}
class Alarma implements Sonoro {
    public String hacerSonido() { return "Riiiing"; }
}`,
      },
      ejercicio: {
        enunciado: "<p>Define <code>Pagable</code> con <code>double calcularPago()</code>. <code>Empleado</code> paga su sueldo. <code>Factura</code> paga el neto más 19% de IVA. Escribe <code>totalAPagar</code>. Un empleado de 800000 y una factura de 100000 dan 919000.0.</p>",
        pista: "<p><code>neto * 1.19</code>. El total es un for que suma <code>p.calcularPago()</code> sin preguntar la clase.</p>",
        codigoInicial: String.raw`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Pagable> pagos = new ArrayList<>();
        pagos.add(new Empleado(800000));
        pagos.add(new Factura(100000));
        System.out.println(totalAPagar(pagos));
    }
    static double totalAPagar(List<Pagable> lista) {
        return 0;
    }
}`,
        solucion: String.raw`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Pagable> pagos = new ArrayList<>();
        pagos.add(new Empleado(800000));
        pagos.add(new Factura(100000));
        System.out.println(totalAPagar(pagos));
    }
    static double totalAPagar(List<Pagable> lista) {
        double total = 0;
        for (Pagable p : lista) total += p.calcularPago();
        return total;
    }
}
interface Pagable {
    double calcularPago();
}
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
      quiz: [
        { pregunta: "¿Cuándo usarías una interfaz en vez de herencia?", opciones: ["Cuando quieres decir «es un» y compartir atributos", "Cuando varias clases pueden hacer lo mismo sin ser la misma cosa", "Cuando necesitas un constructor común", "Nunca: extends alcanza para todo"], correcta: 1, explicacion: "Factura y Empleado se pagan, pero una factura no es un empleado. Además, una clase ya puede estar extendiendo otra: igual puede implementar interfaces." },
        { pregunta: "¿Cuántas interfaces puede implementar una clase?", opciones: ["Solo una", "Varias", "Ninguna si ya tiene extends", "Exactamente dos"], correcta: 1, explicacion: "implements puede listar varias. extends de clase, solo una." },
        { pregunta: "¿Qué tienen en común interfaz y clase abstracta?", opciones: ["Las dos se instancian con new", "Ninguna de las dos se instancia con new", "Las dos guardan estado libremente", "Las dos tienen constructor"], correcta: 1, explicacion: "Son moldes incompletos. Se instancian las clases concretas que los completan." },
      ],
    },
    {
      id: "repaso-poo",
      titulo: "Repaso: checkpoint de POO",
      minutos: 8,
      resumen: "Clase y objeto, qué método corre, por qué no hay new de una abstracta, y cuándo una interfaz.",
      bloques: [
        { tipo: "html", html: "<ol><li>¿Diferencia entre clase y objeto? Da un ejemplo propio.</li><li><code>Animal a = new Perro(\"Rex\"); a.hacerSonido();</code> ¿qué método se ejecuta?</li><li>¿Por qué <code>new Animal(\"x\")</code> no compila si Animal es abstracta?</li><li>¿Cuándo usarías una interfaz en vez de herencia?</li></ol>" },
      ],
      probar: {
        titulo: "Rex",
        ayuda: "El sonido es el del Perro, aunque la variable diga Animal.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        Animal a = new Perro("Rex");
        System.out.println(a.hacerSonido());
    }
}
abstract class Animal {
    private String nombre;
    Animal(String nombre) { this.nombre = nombre; }
    abstract String hacerSonido();
}
class Perro extends Animal {
    Perro(String nombre) { super(nombre); }
    String hacerSonido() { return "Guau"; }
}`,
      },
      ejercicio: {
        enunciado: "<p>Responde con tus palabras, en comentarios, las cuatro preguntas del checkpoint. Usa un ejemplo que no sea Alumno ni Animal: puede ser un medio de transporte, un pago o un ramo.</p>",
        pista: "<p>Clase = molde, objeto = instancia. El método que corre es el del objeto. Abstract no se instancia. Interfaz = puede hacer, y puedes tener varias.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
        // 1)
        // 2)
        // 3)
        // 4)
        System.out.println("checkpoint");
    }
}`,
        solucionHtml: "<p>1) La clase es el molde (atributos y métodos). El objeto es una instancia: <code>Auto a = new Auto(\"BBCD12\")</code>. 2) Se ejecuta <code>Perro.hacerSonido()</code>, enlace dinámico: Guau. 3) Una clase abstracta no está completa; <code>new</code> está prohibido. 4) Cuando la relación es «puede hacer» y no «es un», o cuando la clase ya extiende a otra. Una factura y un empleado pueden ser <code>Pagable</code> sin que uno herede del otro.</p>",
      },
      quiz: [
        { pregunta: "Clase versus objeto.", opciones: ["El objeto es el molde y la clase es la copia", "La clase describe; el objeto es la instancia creada con new", "Solo existen las clases", "Solo existen los objetos, la clase es un comentario"], correcta: 1, explicacion: "Un molde, muchas instancias, cada una con sus datos." },
        { pregunta: "Animal a = new Perro(\"Rex\"); a.hacerSonido();", opciones: ["No compila", "Corre el método de Perro", "Corre un método vacío de Animal", "Imprime Rex"], correcta: 1, explicacion: "La variable es Animal para el compilador. El objeto Perro decide en ejecución." },
        { pregunta: "new de una clase abstracta.", opciones: ["Compila si le pasas un String", "No compila", "Compila y retorna null", "Solo falla en el for"], correcta: 1, explicacion: "Abstract = incompleta. No hay new." },
        { pregunta: "Interfaz en vez de herencia.", opciones: ["Para compartir un contrato «puede hacer» sin forzar un «es un»", "Porque extends permite varias clases padre", "Porque la interfaz tiene constructor", "Da exactamente lo mismo"], correcta: 0, explicacion: "implements se puede repetir. extends de clase, no. La idea de la interfaz es la capacidad, no la identidad." },
      ],
    },
  ],
});
