Curso.modulo({
  id: "datos",
  titulo: "Datos y operaciones",
  descripcion: "Variables, tipos, cuentas, textos y cómo leer lo que escribe el aprendiz.",
  lecciones: [
    {
      id: "variables-y-tipos",
      titulo: "Variables y tipos",
      minutos: 10,
      resumen: "Una variable es una caja con nombre y con un tipo que no cambia.",
      bloques: [
        { tipo: "html", html: "<p>Antes de usar un dato hay que decir cómo se llama y qué tipo tiene. El tipo decide qué operaciones tienen sentido y cuánta memoria ocupa.</p><p>Los primitivos que más vamos a usar:</p><ul><li><code>int</code>: enteros. <code>20</code>, <code>-3</code>, la edad.</li><li><code>double</code>: números con decimal. <code>5.8</code>, un promedio. En el código el decimal es un punto, aunque al hablar digamos 5,8.</li><li><code>boolean</code>: <code>true</code> o <code>false</code>.</li><li><code>char</code>: un solo carácter, con comillas simples: <code>'A'</code>.</li></ul><p>También existen <code>long</code>, <code>float</code>, <code>byte</code> y <code>short</code>. Con <code>int</code> y <code>double</code> se cubre casi todo este curso.</p><p><code>String</code> no es primitivo: es un objeto, un texto entre comillas dobles. <code>final</code> convierte la variable en constante: se le asigna una vez y no se vuelve a cambiar. Por convención el nombre va en mayúsculas: <code>MAX</code>.</p>" },
        { tipo: "codigo", titulo: "Declarar y usar", codigo: String.raw`int edad = 20;
double nota = 5.8;
boolean aprobado = nota >= 4.0;
char inicial = 'I';
String nombre = "Isi";
final int MAX = 3;
System.out.println(nombre);
System.out.println(aprobado);` },
        { tipo: "nota", tono: "chile", titulo: "Notas de 1,0 a 7,0", html: "<p>En el colegio y en muchos ramos se aprueba con 4,0. En Java eso se escribe <code>4.0</code>. Un 5,8 es <code>5.8</code>. La coma es para las personas; el punto es para el código.</p>" },
      ],
      probar: {
        titulo: "Imprime los datos de Isi",
        ayuda: "La salida debería mostrar el nombre, la nota y true, porque 5.8 es mayor o igual que 4.0.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        int edad = 20;
        double nota = 5.8;
        boolean aprobado = nota >= 4.0;
        String nombre = "Isi";
        final int MAX = 3;
        System.out.println(nombre);
        System.out.println(edad);
        System.out.println(nota);
        System.out.println(aprobado);
        System.out.println(MAX);
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Declara un <code>String</code> con un ramo, un <code>double</code> con la nota 3.9 y un <code>boolean</code> que diga si aprobó (nota mayor o igual que 4.0). Imprime los tres. Con 3.9 el boolean tiene que salir <code>false</code>.</p>",
        pista: "<p><code>boolean aprobo = nota &gt;= 4.0;</code></p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
    }
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        String ramo = "Programación";
        double nota = 3.9;
        boolean aprobo = nota >= 4.0;
        System.out.println(ramo);
        System.out.println(nota);
        System.out.println(aprobo);
    }
}`,
      },
      quiz: [
        { pregunta: "¿Qué tipo usarías para una nota 6.2?", opciones: ["int", "boolean", "double", "char"], correcta: 2, explicacion: "Tiene decimal. int se queda con enteros y botaría el ,2." },
        { pregunta: "¿Cuál es una constante bien escrita?", opciones: ["final int maxIntentos = 3; y después maxIntentos = 4;", "int MAX = 3; y se puede reasignar", "final int MAX = 3;", "constant MAX = 3;"], correcta: 2, explicacion: "final impide una segunda asignación. El nombre en mayúsculas es la convención, no una regla del compilador." },
        { pregunta: "¿Cómo se escribe un char y cómo un String?", opciones: ["Ambos con comillas dobles", "char con comillas simples y String con dobles", "char sin comillas", "String con comillas simples"], correcta: 1, explicacion: "'A' es char. \"A\" es String, aunque tenga una sola letra." },
      ],
    },
    {
      id: "operadores",
      titulo: "Operadores y la división entera",
      minutos: 10,
      resumen: "Sumar es fácil. El susto llega cuando 7 / 2 da 3.",
      bloques: [
        { tipo: "html", html: "<p>Los aritméticos son <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> y <code>%</code>. El <code>%</code> es el resto: <code>7 % 2</code> es 1, y por eso sirve para saber si un número es par (<code>n % 2 == 0</code>).</p><p>Si los dos lados de <code>/</code> son <code>int</code>, el resultado es <code>int</code>. La parte decimal se bota, no se redondea: <code>7 / 2</code> es <code>3</code>, no 3,5 ni 4. Para obtener el decimal, uno de los dos tiene que ser <code>double</code>: <code>7 / 2.0</code> o <code>(double) 7 / 2</code>.</p><p>Comparar: <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>. El resultado es <code>boolean</code>. Cuidado: <code>==</code> no es <code>=</code>. Uno compara, el otro asigna.</p><p>Combinar condiciones: <code>&amp;&amp;</code> es «y», <code>||</code> es «o», <code>!</code> es «no». El ternario escribe un if corto: <code>condicion ? valorSi : valorNo</code>.</p>" },
        { tipo: "codigo", titulo: "7 / 2 y el ternario", codigo: String.raw`int x = 7 / 2;                 // 3
double y = 7 / 2.0;           // 3.5
int resto = 7 % 2;            // 1
int edad = 20;
String e = (edad >= 18) ? "mayor" : "menor";
System.out.println(x);
System.out.println(y);
System.out.println(e);` },
        { tipo: "nota", tono: "ojo", titulo: "El orden sí importa", html: "<p><code>(double) (7 / 2)</code> sigue siendo 3.0: primero divide enteros y después convierte. <code>(double) 7 / 2</code> convierte el 7 antes de dividir y da 3.5.</p>" },
      ],
      probar: {
        titulo: "Mira la división entera",
        ayuda: "Tiene que imprimir 3, luego 3.5, luego mayor.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        int x = 7 / 2;
        double y = 7 / 2.0;
        int edad = 20;
        String e = (edad >= 18) ? "mayor" : "menor";
        System.out.println(x);
        System.out.println(y);
        System.out.println(e);
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Dado <code>int nota = 55;</code> en escala de 1 a 100, imprime <code>true</code> si es par <strong>y</strong> mayor o igual que 40. Prueba también mentalmente con 41 y con 38.</p>",
        pista: "<p><code>nota % 2 == 0 &amp;&amp; nota &gt;= 40</code></p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
        int nota = 55;
        boolean sirve = false; // cámbialo
        System.out.println(sirve);
    }
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        int nota = 55;
        boolean sirve = nota % 2 == 0 && nota >= 40;
        System.out.println(sirve);
    }
}`,
      },
      quiz: [
        { pregunta: "¿Qué imprime int x = 7 / 2; System.out.println(x); y por qué?", opciones: ["3.5, porque la división siempre es real", "4, porque redondea", "3, porque los dos operandos son int y se pierde el decimal", "2, porque es el resto"], correcta: 2, explicacion: "División entera: 7 cabe 3 veces en el 2 y el resto 1 se descarta. El resto se pide con %." },
        { pregunta: "¿Cómo obtienes 3.5 a partir de 7 y 2?", opciones: ["7 / 2", "(double) (7 / 2)", "7 / 2.0", "7 % 2"], correcta: 2, explicacion: "Con un double en la operación el resultado conserva el decimal. Convertir después de dividir enteros llega tarde." },
        { pregunta: "edad >= 18 ? \"mayor\" : \"menor\" con edad = 17 devuelve…", opciones: ["mayor", "menor", "true", "17"], correcta: 1, explicacion: "El ternario elige el valor de después de los dos puntos cuando la condición es falsa." },
      ],
    },
    {
      id: "strings",
      titulo: "String: textos, concatenar y equals",
      minutos: 9,
      resumen: "Los textos se suman con +. Para saber si son iguales se usa equals, no ==.",
      bloques: [
        { tipo: "html", html: "<p>Un <code>String</code> es una cadena de caracteres. Se concatena con <code>+</code>: <code>\"Hola \" + nombre</code>. Si sumas un texto y un número, el número se convierte en texto: <code>\"nota \" + 6.2</code> da <code>nota 6.2</code>.</p><p><code>==</code> en objetos pregunta si son <strong>el mismo objeto en memoria</strong>, no si tienen las mismas letras. Dos textos armados por separado pueden verse iguales y aun así fallar con <code>==</code>. Para comparar contenido se usa <code>equals</code>.</p><p>Métodos que vas a ocupar: <code>length()</code> (el largo), <code>charAt(i)</code> (la letra en la posición i, partiendo de 0), <code>substring(desde, hasta)</code> (el hasta no se incluye), <code>toLowerCase()</code>, <code>trim()</code> (saca espacios de los bordes) y <code>split(\" \")</code> (parte en un arreglo).</p>" },
        { tipo: "codigo", titulo: "equals, nunca ==", codigo: String.raw`String nombre = "Isi";
System.out.println(nombre.equals("Isi"));   // true
System.out.println("Hola " + nombre);       // Hola Isi
System.out.println(nombre.length());        // 3
System.out.println(nombre.charAt(0));       // I
String frase = "la casa la mesa";
String[] palabras = frase.split(" ");
System.out.println(palabras.length);        // 4` },
        { tipo: "nota", tono: "ojo", titulo: "equals y null", html: "<p>Si <code>nombre</code> es <code>null</code>, <code>nombre.equals(\"Isi\")</code> revienta. Al revés es seguro: <code>\"Isi\".equals(nombre)</code> devuelve false si nombre es null.</p>" },
      ],
      probar: {
        titulo: "Compara textos",
        ayuda: "La primera línea es true. La segunda también puede ser true o false según cómo arme los textos la JVM: por eso no confiamos en ==.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        String a = "Java";
        String b = "Ja" + "va";
        System.out.println(a.equals(b));
        System.out.println("Hola " + a);
        System.out.println(a.substring(0, 2));
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Escribe un programa que reciba el texto <code>Programación</code> en una variable e imprima su largo y la primera letra. No uses Scanner todavía: deja el texto escrito en el código.</p>",
        pista: "<p><code>length()</code> y <code>charAt(0)</code>. La primera posición es 0, no 1.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
        String ramo = "Programación";
    }
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        String ramo = "Programación";
        System.out.println(ramo.length());
        System.out.println(ramo.charAt(0));
    }
}`,
      },
      quiz: [
        { pregunta: "Dos String con las mismas letras. ¿Cómo sabes si el contenido es igual?", opciones: ["Con ==", "Con equals", "Con =", "Con length"], correcta: 1, explicacion: "== compara identidad (si es el mismo objeto). equals compara el texto." },
        { pregunta: "¿Qué imprime System.out.println(\"nota \" + 4);?", opciones: ["8, si suma", "nota 4", "Un error, no se puede sumar texto y número", "nota"], correcta: 1, explicacion: "Si uno de los lados del + es String, el otro se convierte a texto y se pegan." },
        { pregunta: "charAt y substring numeran desde…", opciones: ["1", "0", "El largo del texto", "-1"], correcta: 1, explicacion: "La primera letra está en el índice 0. Es la misma idea que en los arreglos." },
      ],
    },
    {
      id: "scanner",
      titulo: "Entrada y salida con Scanner",
      minutos: 12,
      resumen: "System.out escribe. Scanner lee lo que la persona tipea.",
      bloques: [
        { tipo: "html", html: "<p><code>System.out</code> es la salida estándar: la terminal. <code>System.in</code> es la entrada: el teclado. <code>Scanner</code> envuelve esa entrada y te da métodos para leer.</p><p>Hay que importarlo: <code>import java.util.Scanner;</code> va arriba, fuera de la clase. Se crea con <code>new Scanner(System.in)</code>.</p><ul><li><code>nextLine()</code> lee una línea completa, hasta el Enter, y la devuelve como String.</li><li><code>nextInt()</code> lee un entero. <code>nextDouble()</code> lee un decimal. Aquí el decimal se escribe con punto: <code>5.8</code>.</li><li><code>next()</code> lee una sola palabra.</li></ul><p>Trampa clásica: después de <code>nextInt()</code> queda pendiente el Enter. El <code>nextLine()</code> que sigue se lo come y te devuelve un texto vacío. Dos salidas cómodas: leer todo con <code>nextLine()</code> y convertir con <code>Integer.parseInt</code>, o hacer un <code>nextLine()</code> extra para descartar el Enter.</p>" },
        { tipo: "codigo", titulo: "Leer nombre y edad", codigo: String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("Nombre:");
        String nombre = sc.nextLine();
        System.out.println("Edad:");
        int edad = Integer.parseInt(sc.nextLine().trim());
        System.out.println("Hola " + nombre + ", tienes " + edad + " años.");
    }
}` },
        { tipo: "nota", tono: "ojo", titulo: "En este editor la entrada va antes", html: "<p>No hay un teclado en vivo dentro de la página. Escribe los datos en «Entrada del programa», un dato por línea, y después pulsa Ejecutar. El programa los lee en silencio: si quieres verlos, imprímelos tú.</p>" },
      ],
      probar: {
        titulo: "Saluda con lo que leas",
        ayuda: "La entrada ya trae <code>Isi</code> y <code>20</code>. La salida tiene que ser <code>Hola Isi, tienes 20 años.</code> Cambia la entrada y vuelve a ejecutar.",
        entrada: "Isi\n20\n",
        codigo: String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String nombre = sc.nextLine();
        int edad = Integer.parseInt(sc.nextLine().trim());
        System.out.println("Hola " + nombre + ", tienes " + edad + " años.");
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Lee una nota <code>double</code> (usa <code>nextLine</code> y <code>Double.parseDouble</code>) e imprime <code>Aprobado</code> si es mayor o igual que 4.0, y <code>Reprobado</code> si no. Prueba con la entrada <code>5.8</code> y después con <code>3.2</code>.</p>",
        pista: "<p>El if va después de leer. No lo dejes fuera de main.</p>",
        entrada: "5.8\n",
        codigoInicial: String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double nota = Double.parseDouble(sc.nextLine().trim());
    }
}`,
        solucion: String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double nota = Double.parseDouble(sc.nextLine().trim());
        if (nota >= 4.0) {
            System.out.println("Aprobado");
        } else {
            System.out.println("Reprobado");
        }
    }
}`,
      },
      quiz: [
        { pregunta: "¿Qué hay que escribir arriba del archivo para usar Scanner?", opciones: ["import java.util.Scanner;", "include Scanner;", "using System.Scanner;", "Nada, siempre está"], correcta: 0, explicacion: "Scanner vive en java.util. Sin el import, el compilador dice cannot find symbol." },
        { pregunta: "¿Por qué nextLine() justo después de nextInt() a veces devuelve vacío?", opciones: ["Porque nextLine no existe", "Porque nextInt deja el Enter sin leer y nextLine se lo toma", "Porque los int no caben en un String", "Porque falta final"], correcta: 1, explicacion: "nextInt no consume el salto de línea. El nextLine siguiente lee esa línea vacía." },
        { pregunta: "En el cuadro de entrada del sitio, ¿cómo le pasas nombre y edad?", opciones: ["En la misma línea, separados por coma, siempre", "Una línea para el nombre y otra para la edad, si el programa usa dos nextLine", "No se puede leer nada", "Hay que gritarle al computador"], correcta: 1, explicacion: "Cada nextLine consume una línea. El orden tiene que calzar con lo que el programa pide." },
      ],
    },
  ],
});
