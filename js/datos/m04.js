Curso.modulo({
  id: "metodos-arreglos",
  titulo: "Métodos, arreglos y listas",
  descripcion: "Partir el programa en pedazos con nombre, y guardar varios datos juntos.",
  lecciones: [
    {
      id: "metodos",
      titulo: "Métodos: firma, parámetros y retorno",
      minutos: 10,
      resumen: "Un método es un nombre, unos parámetros y un tipo de retorno. void si no devuelve nada.",
      bloques: [
        { tipo: "html", html: "<p>Cuando la misma idea se repite, o cuando <code>main</code> se vuelve un bloque largo, la sacas a un método. La <strong>firma</strong> dice cómo se llama, qué recibe y qué devuelve.</p><p><code>static int sumar(int a, int b)</code> se lee: método estático, devuelve un <code>int</code>, se llama sumar, recibe dos enteros. <code>return</code> entrega el resultado y se sale del método. <code>void</code> significa que no hay return de un valor: hace un efecto, como imprimir.</p><p>En este tramo los métodos son <code>static</code> porque los llamamos desde <code>main</code>, que también es static, sin tener todavía un objeto. Más adelante los métodos de una clase viven en el objeto y dejan de ser static.</p>" },
        { tipo: "codigo", titulo: "Sumar y saludar", codigo: String.raw`static int sumar(int a, int b) {
    return a + b;
}
static void saludar(String nom) {
    System.out.println("Hola " + nom);
}
// uso, dentro de main:
int r = sumar(3, 4);   // 7
saludar("Isi");` },
      ],
      probar: {
        titulo: "Llama a los dos",
        ayuda: "Tiene que imprimir 7 y después Hola Isi.",
        codigo: String.raw`public class Main {
    static int sumar(int a, int b) {
        return a + b;
    }
    static void saludar(String nom) {
        System.out.println("Hola " + nom);
    }
    public static void main(String[] args) {
        int r = sumar(3, 4);
        System.out.println(r);
        saludar("Isi");
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Escribe la firma y el cuerpo de un método <code>static int</code> que reciba un <code>int[]</code> y retorne la suma de sus elementos. Pruébalo desde main con <code>{3, 5, 2}</code>. Tiene que imprimir 10.</p>",
        pista: "<p>Un for-each acumula en una variable que parte en 0. El return va después del for.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
        int[] datos = {3, 5, 2};
        System.out.println(sumar(datos));
    }
}`,
        solucion: String.raw`public class Main {
    static int sumar(int[] a) {
        int suma = 0;
        for (int x : a) suma += x;
        return suma;
    }
    public static void main(String[] args) {
        int[] datos = {3, 5, 2};
        System.out.println(sumar(datos));
    }
}`,
      },
      quiz: [
        { pregunta: "¿Qué significa void en la firma?", opciones: ["Que el método está vacío de parámetros", "Que no retorna un valor", "Que es privado", "Que recibe un arreglo"], correcta: 1, explicacion: "void: no hay return de un dato. Puede recibir parámetros igual." },
        { pregunta: "static int sumar(int a, int b). ¿Qué es int a?", opciones: ["El tipo de retorno", "Un parámetro", "El nombre del método", "Una clase"], correcta: 1, explicacion: "Los parámetros son los datos que el método recibe. El int de la izquierda del nombre es lo que retorna." },
        { pregunta: "¿Dónde escribes los métodos en este tramo del curso?", opciones: ["Fuera de la clase", "Dentro de la clase, al lado de main, no dentro de main", "Dentro de un println", "En otro archivo siempre"], correcta: 1, explicacion: "Un método es miembro de la clase. Meter un método dentro de otro método no compila en Java." },
      ],
    },
    {
      id: "ambito",
      titulo: "Ámbito, nombres y sobrecarga",
      minutos: 8,
      resumen: "Una variable vive donde la declaraste. Dos métodos pueden llamarse igual si sus parámetros cambian.",
      bloques: [
        { tipo: "html", html: "<p>El <strong>ámbito</strong> es la zona donde un nombre existe. Una variable declarada dentro de <code>main</code> no se ve desde otro método. Una declarada dentro de un <code>if</code> muere al cerrar la llave. El parámetro <code>a</code> de <code>sumar</code> es otra caja distinta de cualquier <code>a</code> de <code>main</code>.</p><p>Convenciones que vamos a respetar: clases en <code>PascalCase</code> (<code>CuentaBancaria</code>), métodos y variables en <code>camelCase</code> (<code>calcularPago</code>, <code>notaFinal</code>), constantes <code>final</code> en mayúsculas (<code>MAX</code>).</p><p><strong>Sobrecarga</strong> (overload): varios métodos con el mismo nombre y distintos parámetros. <code>sumar(int, int)</code> y <code>sumar(double, double)</code> conviven. Java elige según los argumentos. No es lo mismo que <strong>sobrescribir</strong> (override), que aparece con la herencia: ahí la subclase reemplaza un método que ya existía en el padre.</p>" },
        { tipo: "codigo", titulo: "Dos sumar", codigo: String.raw`static int sumar(int a, int b) {
    return a + b;
}
static double sumar(double a, double b) {
    return a + b;
}` },
      ],
      probar: {
        titulo: "Java elige la firma",
        ayuda: "3 + 4 enteros da 7. 1.5 + 2.5 da 4.0. Son dos métodos distintos.",
        codigo: String.raw`public class Main {
    static int sumar(int a, int b) { return a + b; }
    static double sumar(double a, double b) { return a + b; }
    public static void main(String[] args) {
        System.out.println(sumar(3, 4));
        System.out.println(sumar(1.5, 2.5));
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Este programa no compila: usa <code>n</code> fuera de su ámbito. Corrígelo para que imprima 8.</p>",
        pista: "<p>Declara <code>n</code> en main, o pasa <code>n</code> como parámetro. No intentes leer una variable local de otro método.</p>",
        codigoInicial: String.raw`public class Main {
    static int doble() {
        return n * 2;
    }
    public static void main(String[] args) {
        int n = 4;
        System.out.println(doble());
    }
}`,
        solucion: String.raw`public class Main {
    static int doble(int n) {
        return n * 2;
    }
    public static void main(String[] args) {
        int n = 4;
        System.out.println(doble(n));
    }
}`,
      },
      quiz: [
        { pregunta: "Una variable declarada dentro de main…", opciones: ["Se ve en todos los métodos de la clase", "Solo se ve dentro de main", "Se convierte en atributo", "Es automáticamente final"], correcta: 1, explicacion: "El ámbito de una variable local es el bloque donde nació." },
        { pregunta: "¿Qué es sobrecargar un método?", opciones: ["Borrar el método", "Declarar otro con el mismo nombre y parámetros distintos", "Cambiar el método del padre en una subclase", "Llamarlo demasiadas veces"], correcta: 1, explicacion: "Overload: mismo nombre, distinta lista de parámetros. Override es otra cosa y llega con la herencia." },
        { pregunta: "¿Qué nombre sigue la convención de una clase?", opciones: ["cuentaBancaria", "cuenta_bancaria", "CuentaBancaria", "CUENTABANCARIA"], correcta: 2, explicacion: "PascalCase para clases. camelCase para métodos y variables." },
      ],
    },
    {
      id: "arreglos",
      titulo: "Arreglos",
      minutos: 10,
      resumen: "Varios valores del mismo tipo, en fila, numerados desde cero.",
      bloques: [
        { tipo: "html", html: "<p>Un arreglo guarda una cantidad fija de elementos del mismo tipo. El índice del primero es <strong>0</strong>. Si el largo es <code>n</code>, el último índice es <code>n - 1</code>. Pasarte de ese rango lanza <code>ArrayIndexOutOfBoundsException</code> cuando el programa ya está corriendo.</p><p><code>length</code> es el largo. No lleva paréntesis: es un atributo, no un método. <code>new int[3]</code> crea tres ceros. Un arreglo de <code>boolean</code> parte en <code>false</code> y uno de objetos parte en <code>null</code>.</p><p>Puedes crearlo con valores: <code>int[] notas = {55, 70, 42, 68};</code>. Para recorrerlo, un for hasta <code>notas.length</code> o un for-each si no necesitas el índice.</p>" },
        { tipo: "codigo", titulo: "Índices", codigo: String.raw`int[] notas = {55, 70, 42, 68};
System.out.println(notas.length);          // 4
System.out.println(notas[0]);              // 55
System.out.println(notas[notas.length - 1]); // 68, el último
int[] v = new int[3];                      // [0, 0, 0]` },
      ],
      probar: {
        titulo: "Primero, último y largo",
        ayuda: "Salida: 4, 55 y 68, cada uno en su línea.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        int[] notas = {55, 70, 42, 68};
        System.out.println(notas.length);
        System.out.println(notas[0]);
        System.out.println(notas[notas.length - 1]);
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Escribe <code>static int contarPares(int[] a)</code> que retorne cuántos números pares hay. Prueba con <code>{1, 2, 3, 4, 6}</code>. El resultado es 3.</p>",
        pista: "<p>Un número es par si <code>x % 2 == 0</code>. Suma 1 a un contador.</p>",
        codigoInicial: String.raw`public class Main {
    static int contarPares(int[] a) {
        return 0;
    }
    public static void main(String[] args) {
        System.out.println(contarPares(new int[] {1, 2, 3, 4, 6}));
    }
}`,
        solucion: String.raw`public class Main {
    static int contarPares(int[] a) {
        int n = 0;
        for (int x : a) {
            if (x % 2 == 0) n++;
        }
        return n;
    }
    public static void main(String[] args) {
        System.out.println(contarPares(new int[] {1, 2, 3, 4, 6}));
    }
}`,
      },
      quiz: [
        { pregunta: "En un arreglo de largo n, ¿cuál es el índice del último elemento?", opciones: ["n", "n - 1", "1", "n + 1"], correcta: 1, explicacion: "Los índices van de 0 a n - 1. notas[notas.length] está fuera." },
        { pregunta: "¿Qué hay dentro de new int[3] recién creado?", opciones: ["null, null, null", "Basura de la memoria", "0, 0, 0", "1, 2, 3"], correcta: 2, explicacion: "Los numéricos primitivos parten en 0. Los boolean en false. Los objetos en null." },
        { pregunta: "¿Cómo se pide el largo?", opciones: ["notas.length()", "notas.length", "notas.size()", "length(notas)"], correcta: 1, explicacion: "En arreglos length no lleva paréntesis. size() es de ArrayList." },
      ],
    },
    {
      id: "matrices",
      titulo: "Matrices",
      minutos: 9,
      resumen: "Un arreglo de arreglos. Primero la fila, después la columna.",
      bloques: [
        { tipo: "html", html: "<p>Una matriz en Java es un arreglo cuyos elementos son arreglos. <code>m[fila][columna]</code>. <code>m.length</code> es la cantidad de filas. <code>m[0].length</code> es la cantidad de columnas de la primera fila. No des por sentado que todas las filas miden lo mismo, aunque en los ejercicios de este curso sí.</p><p>Para sumar todo, un for de filas y, adentro, un for de columnas. La diagonal principal de una matriz cuadrada son las casillas donde fila y columna son el mismo número: <code>m[i][i]</code>.</p>" },
        { tipo: "codigo", titulo: "Filas y columnas", codigo: String.raw`int[][] m = {
    {1, 2, 3},
    {4, 5, 6}
};
// m.length == 2 filas
// m[0].length == 3 columnas
// m[1][2] == 6
int suma = 0;
for (int f = 0; f < m.length; f++) {
    for (int c = 0; c < m[f].length; c++) {
        suma += m[f][c];
    }
}` },
        { tipo: "nota", tono: "ojo", titulo: "El dibujo", html: "<p>Piensa la matriz así: la fila 0 es <code>1 2 3</code>, la fila 1 es <code>4 5 6</code>. Las columnas se numeran 0, 1 y 2. <code>m[1][2]</code> es la fila de abajo, columna de la derecha: 6.</p>" },
      ],
      probar: {
        titulo: "Suma la matriz",
        ayuda: "1+2+3+4+5+6 = 21.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {1, 2, 3},
            {4, 5, 6}
        };
        int suma = 0;
        for (int f = 0; f < m.length; f++) {
            for (int c = 0; c < m[f].length; c++) {
                suma += m[f][c];
            }
        }
        System.out.println(suma);
        System.out.println(m[1][2]);
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Escribe <code>static int sumaDiagonal(int[][] m)</code> para una matriz cuadrada. Con <code>{{1,2,3},{4,5,6},{7,8,9}}</code> el resultado es 15 (1 + 5 + 9).</p>",
        pista: "<p>En la diagonal, fila = columna. Un solo for basta: <code>suma += m[i][i]</code>.</p>",
        codigoInicial: String.raw`public class Main {
    static int sumaDiagonal(int[][] m) {
        return 0;
    }
    public static void main(String[] args) {
        int[][] m = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        System.out.println(sumaDiagonal(m));
    }
}`,
        solucion: String.raw`public class Main {
    static int sumaDiagonal(int[][] m) {
        int suma = 0;
        for (int i = 0; i < m.length; i++) suma += m[i][i];
        return suma;
    }
    public static void main(String[] args) {
        int[][] m = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        System.out.println(sumaDiagonal(m));
    }
}`,
      },
      quiz: [
        { pregunta: "En m[fila][columna], ¿qué es m.length?", opciones: ["Las columnas", "Las filas", "La diagonal", "Siempre 2"], correcta: 1, explicacion: "m es un arreglo de filas. Su length es cuántas filas hay. Las columnas están en m[f].length." },
        { pregunta: "¿Cuánto vale m[1][2] en {{1,2,3},{4,5,6}}?", opciones: ["2", "4", "5", "6"], correcta: 3, explicacion: "Fila 1 es {4, 5, 6}. Columna 2 es el 6." },
        { pregunta: "¿Qué casillas forman la diagonal principal?", opciones: ["Las de la primera fila", "Aquellas en que el índice de fila y el de columna coinciden", "Solo las esquinas de abajo", "Todas"], correcta: 1, explicacion: "m[0][0], m[1][1], m[2][2], y así." },
      ],
    },
    {
      id: "arraylist",
      titulo: "ArrayList",
      minutos: 9,
      resumen: "Como un arreglo que crece, con métodos en vez de corchetes para el largo.",
      bloques: [
        { tipo: "html", html: "<p>El arreglo no cambia de tamaño. Si no sabes cuántos alumnos van a llegar, un <code>ArrayList</code> se estira. Vive en <code>java.util</code> y guarda objetos. Para enteros se usa <code>Integer</code>, que es la caja objeto de <code>int</code>. Java convierte solo en la mayoría de los casos (autoboxing).</p><p><code>add</code> agrega al final. <code>get(i)</code> lee. <code>size()</code> es el largo: aquí sí lleva paréntesis. <code>remove(i)</code> saca y corre los que siguen. El índice sigue partiendo en 0.</p><p>El diamante <code>&lt;&gt;</code> evita repetir el tipo: <code>new ArrayList&lt;&gt;()</code>. Se recorre con for-each. Más adelante un <code>List&lt;Animal&gt;</code> va a poder guardar perros, gatos y vacas, porque todos son animales. Esa es la puerta de entrada al polimorfismo.</p>" },
        { tipo: "codigo", titulo: "Una lista de nombres", codigo: String.raw`import java.util.ArrayList;

ArrayList<String> nombres = new ArrayList<>();
nombres.add("Isi");
nombres.add("Camila");
nombres.add("Vicente");
System.out.println(nombres.size());   // 3
System.out.println(nombres.get(0));   // Isi
for (String nom : nombres) {
    System.out.println(nom);
}` },
      ],
      probar: {
        titulo: "Arma la lista",
        ayuda: "Imprime 3, Isi, y después los tres nombres.",
        codigo: String.raw`import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> nombres = new ArrayList<>();
        nombres.add("Isi");
        nombres.add("Camila");
        nombres.add("Vicente");
        System.out.println(nombres.size());
        System.out.println(nombres.get(0));
        for (String nom : nombres) {
            System.out.println(nom);
        }
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Crea un <code>ArrayList</code> de <code>Double</code> con las notas 6.5, 3.8 y 4.0. Imprime cuántas son mayores o iguales que 4.0.</p>",
        pista: "<p>For-each con <code>double nota : notas</code>. Un contador. El 4.0 cuenta como aprobado.</p>",
        codigoInicial: String.raw`import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
    }
}`,
        solucion: String.raw`import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<Double> notas = new ArrayList<>();
        notas.add(6.5);
        notas.add(3.8);
        notas.add(4.0);
        int aprobados = 0;
        for (double nota : notas) {
            if (nota >= 4.0) aprobados++;
        }
        System.out.println(aprobados);
    }
}`,
      },
      quiz: [
        { pregunta: "¿Qué usa un arreglo y qué usa un ArrayList para el largo?", opciones: ["Los dos usan length()", "arreglo length, ArrayList size()", "Los dos usan size()", "ArrayList length()"], correcta: 1, explicacion: "Es una diferencia que el compilador no te perdona: length sin paréntesis en el arreglo, size() en la lista." },
        { pregunta: "¿Por qué ArrayList<Integer> y no ArrayList<int>?", opciones: ["int no existe", "ArrayList guarda objetos, e Integer es el objeto de int", "Integer es más lento siempre y por eso es obligatorio", "Da lo mismo, los dos compilan"], correcta: 1, explicacion: "Los genéricos de las colecciones piden un tipo objeto. Java mete y saca el int de la caja por ti." },
        { pregunta: "get(0) en una lista de tres nombres devuelve…", opciones: ["El último", "El primero", "El largo", "null siempre"], correcta: 1, explicacion: "El índice 0 sigue siendo el primero, igual que en un arreglo." },
      ],
    },
    {
      id: "repaso-fundamentos",
      titulo: "Repaso: checkpoint de fundamentos",
      minutos: 8,
      resumen: "Las cuatro preguntas del cierre de fundamentos, para decirlas en voz alta antes de seguir.",
      bloques: [
        { tipo: "html", html: "<p>Antes de entrar a objetos, conviene poder responder esto sin mirar el cuaderno. Si alguna se traba, vuelve a la lección y no a la solución.</p><ol><li>¿Qué imprime <code>int x = 7 / 2;</code> y por qué?</li><li>¿Cuál es el índice del último elemento de un arreglo de largo n?</li><li>¿Qué bucle usarías para pedir una clave hasta que sea correcta?</li><li>¿Cómo es la firma de un método que recibe un <code>int[]</code> y retorna su suma?</li></ol>" },
        { tipo: "codigo", titulo: "La firma del punto 4", codigo: String.raw`static int sumar(int[] a) {
    int suma = 0;
    for (int x : a) suma += x;
    return suma;
}` },
      ],
      probar: {
        titulo: "Las cuatro respuestas, impresas",
        ayuda: "Léelas en la salida y compáralas con lo que habrías dicho tú.",
        codigo: String.raw`public class Main {
    static int sumar(int[] a) {
        int suma = 0;
        for (int x : a) suma += x;
        return suma;
    }
    public static void main(String[] args) {
        int x = 7 / 2;
        System.out.println("1) " + x + " porque 7/2 es división entera");
        int n = 4;
        System.out.println("2) último índice = " + (n - 1));
        System.out.println("3) do-while");
        System.out.println("4) sumar dio " + sumar(new int[] {3, 5, 2}));
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Sin mirar la solución, escribe en un comentario de una línea la respuesta a cada una de las cuatro preguntas. Después haz que el programa imprima <code>listo</code>.</p>",
        pista: "<p>3, n-1, do-while, y una firma parecida a <code>static int sumar(int[] a)</code>.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
        // 1)
        // 2)
        // 3)
        // 4)
    }
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        // 1) Imprime 3: división entera de dos int.
        // 2) n - 1
        // 3) do-while (al menos una pregunta).
        // 4) static int sumar(int[] a)
        System.out.println("listo");
    }
}`,
      },
      quiz: [
        { pregunta: "int x = 7 / 2. ¿Qué se imprime?", opciones: ["3.5", "3", "4", "1"], correcta: 1, explicacion: "División entera. El decimal se descarta." },
        { pregunta: "Último índice de un arreglo de largo n.", opciones: ["n", "n - 1", "0", "length()"], correcta: 1, explicacion: "De 0 a n - 1 hay n casillas." },
        { pregunta: "Pedir una clave hasta que sea la correcta.", opciones: ["for con un máximo inventado, solamente", "do-while", "un if sin bucle", "switch"], correcta: 1, explicacion: "Hay que preguntar al menos una vez y no sabemos cuántas vueltas serán." },
        { pregunta: "Firma de un método que suma un int[].", opciones: ["static void sumar(int a)", "static int sumar(int[] a)", "int[] sumar()", "static int[] sumar(int a, int b)"], correcta: 1, explicacion: "Recibe el arreglo, retorna un int. El nombre puede variar; la forma es esa." },
      ],
    },
  ],
});
