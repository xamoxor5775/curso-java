Curso.modulo({
  id: "excepciones-orden",
  titulo: "Excepciones y ordenamiento",
  descripcion: "Qué hacer cuando el programa revienta, y tres formas de ordenar que se piden para entender la lógica.",
  lecciones: [
    {
      id: "excepciones",
      titulo: "Excepciones: try, catch y throw",
      minutos: 10,
      resumen: "Un error en ejecución no tiene que tumbar todo el programa. Se atrapa, o se avisa.",
      bloques: [
        { tipo: "html", html: "<p>Compilar es una cosa. Ejecutar es otra. <code>ArrayIndexOutOfBoundsException</code>, <code>NullPointerException</code> y <code>InputMismatchException</code> aparecen cuando el programa ya está corriendo: un índice ilegal, un método llamado sobre <code>null</code>, o un texto donde <code>nextInt</code> esperaba un número.</p><p><code>try</code> envuelve el código que puede fallar. <code>catch</code> recibe la excepción y decide qué mostrar. <code>finally</code> corre sí o sí, haya habido error o no. Sirve para cerrar un archivo o un Scanner cuando ya no lo usas.</p><p><code>throw new RuntimeException(\"vacía\")</code> lanza tú mismo un error. Una pila sin elementos no puede hacer <code>pop</code>: es mejor avisar que devolver un dato inventado. <code>RuntimeException</code> no obliga a declararla en la firma. Las excepciones chequeadas (como el manejo de archivos) sí piden <code>throws</code> o un try. En este curso alcanza con las no chequeadas y con try/catch.</p>" },
        { tipo: "codigo", titulo: "Atrapar un índice malo", codigo: String.raw`int[] notas = {55, 70};
try {
    System.out.println(notas[5]);
} catch (ArrayIndexOutOfBoundsException ex) {
    System.out.println("Ese índice no existe");
} finally {
    System.out.println("listo");
}` },
        { tipo: "nota", tono: "ojo", titulo: "No tapes el error en silencio", html: "<p>Un <code>catch</code> vacío esconde el problema. Imprime un mensaje que un compañero entienda, o deja subir la excepción si no sabes repararla.</p>" },
      ],
      probar: {
        titulo: "El índice 5 no existe",
        ayuda: "Verás el mensaje del catch y después «listo», porque finally corre igual.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        int[] notas = {55, 70};
        try {
            System.out.println(notas[5]);
        } catch (ArrayIndexOutOfBoundsException ex) {
            System.out.println("Ese índice no existe");
        } finally {
            System.out.println("listo");
        }
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Escribe <code>static int primero(int[] a)</code> que retorne <code>a[0]</code>. Si el arreglo está vacío o es null, lanza <code>IllegalArgumentException</code> con un mensaje. En main, atrapa esa excepción de un arreglo vacío e imprime <code>no hay datos</code>.</p>",
        pista: "<p><code>if (a == null || a.length == 0) throw new IllegalArgumentException(\"vacío\");</code></p>",
        codigoInicial: String.raw`public class Main {
    static int primero(int[] a) {
        return a[0];
    }
    public static void main(String[] args) {
        int[] vacio = {};
    }
}`,
        solucion: String.raw`public class Main {
    static int primero(int[] a) {
        if (a == null || a.length == 0) {
            throw new IllegalArgumentException("vacío");
        }
        return a[0];
    }
    public static void main(String[] args) {
        int[] vacio = {};
        try {
            System.out.println(primero(vacio));
        } catch (IllegalArgumentException ex) {
            System.out.println("no hay datos");
        }
    }
}`,
      },
      quiz: [
        { pregunta: "¿Cuándo ocurre ArrayIndexOutOfBoundsException?", opciones: ["Al compilar un if fuera de main", "Al ejecutar, si el índice no está en el arreglo", "Cuando falta un punto y coma", "Cuando el archivo no se llama Main.java"], correcta: 1, explicacion: "Es un error de ejecución. El compilador no siempre puede saber qué índice vas a usar." },
        { pregunta: "¿Qué bloque corre haya o no haya excepción?", opciones: ["solo try", "solo catch", "finally", "throws"], correcta: 2, explicacion: "finally es el «pase lo que pase». catch solo entra si hubo una excepción del tipo que atrapas." },
        { pregunta: "¿Para qué sirve throw?", opciones: ["Para lanzar una excepción y avisar que la operación no se puede hacer", "Para cerrar el Scanner", "Para ordenar un arreglo", "Para heredar"], correcta: 0, explicacion: "Por ejemplo, pop en una pila vacía: throw new RuntimeException(\"vacía\")." },
      ],
    },
    {
      id: "bubble-sort",
      titulo: "Bubble sort",
      minutos: 9,
      resumen: "Compara vecinos e intercambia. El mayor burbujea hacia el final.",
      bloques: [
        { tipo: "html", html: "<p>Bubble sort recorre el arreglo comparando pares vecinos. Si están al revés, los intercambia. Al terminar una pasada, el mayor de lo que quedaba sin ordenar está al final. La pasada siguiente puede ser un poco más corta.</p><p>Una bandera <code>cambio</code> corta antes si una pasada no movió nada: el arreglo ya estaba ordenado. Con esa bandera, el mejor caso es O(n). Sin ella, siempre es O(n²). Es estable: dos elementos iguales no se cruzan.</p>" },
        { tipo: "codigo", titulo: "Con corte temprano", codigo: String.raw`for (int i = 0; i < n - 1; i++) {
    boolean cambio = false;
    for (int j = 0; j < n - 1 - i; j++) {
        if (a[j] > a[j + 1]) {
            int tmp = a[j];
            a[j] = a[j + 1];
            a[j + 1] = tmp;
            cambio = true;
        }
    }
    if (!cambio) break;
}` },
        { tipo: "html", html: "<p>Traza con <code>[5, 2, 9, 1, 6]</code>:</p><ul><li>inicio: 5 2 9 1 6</li><li>pasada 1: 2 5 1 6 9</li><li>pasada 2: 2 1 5 6 9</li><li>pasada 3: 1 2 5 6 9</li><li>pasada 4: sin cambios, fin</li></ul>" },
      ],
      probar: {
        titulo: "Ordena y muestra",
        ayuda: "La línea final es [1, 2, 5, 6, 9].",
        codigo: String.raw`import java.util.Arrays;

public class Main {
    static void bubble(int[] a) {
        int n = a.length;
        for (int i = 0; i < n - 1; i++) {
            boolean cambio = false;
            for (int j = 0; j < n - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int tmp = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = tmp;
                    cambio = true;
                }
            }
            if (!cambio) break;
        }
    }
    public static void main(String[] args) {
        int[] a = {5, 2, 9, 1, 6};
        bubble(a);
        System.out.println(Arrays.toString(a));
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Haz la traza de bubble sobre <code>[4, 3, 8, 1]</code> en comentarios. Después cambia la comparación para ordenar de mayor a menor. ¿Qué único carácter cambiaste?</p>",
        pista: "<p>El <code>&gt;</code> de <code>a[j] &gt; a[j + 1]</code> pasa a <code>&lt;</code>. Solo ese signo.</p>",
        codigoInicial: String.raw`import java.util.Arrays;

public class Main {
    static void bubbleDesc(int[] a) {
        int n = a.length;
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int tmp = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = tmp;
                }
            }
        }
    }
    public static void main(String[] args) {
        int[] a = {4, 3, 8, 1};
        bubbleDesc(a);
        System.out.println(Arrays.toString(a));
    }
}`,
        solucion: String.raw`import java.util.Arrays;

public class Main {
    static void bubbleDesc(int[] a) {
        int n = a.length;
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - 1 - i; j++) {
                if (a[j] < a[j + 1]) {
                    int tmp = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = tmp;
                }
            }
        }
    }
    public static void main(String[] args) {
        int[] a = {4, 3, 8, 1};
        bubbleDesc(a);
        System.out.println(Arrays.toString(a));
    }
}`,
        solucionHtml: "<p>Traza ascendente de [4, 3, 8, 1]: pasada 1 → 3 4 1 8; pasada 2 → 3 1 4 8; pasada 3 → 1 3 4 8. Para ordenar al revés se cambia un solo carácter: <code>&gt;</code> por <code>&lt;</code>. La salida del programa queda [8, 4, 3, 1].</p>",
      },
      quiz: [
        { pregunta: "¿Qué hace una pasada de bubble?", opciones: ["Busca el mínimo y lo pone al inicio con un solo intercambio", "Compara vecinos y el mayor de esa zona termina al final", "Inserta cada elemento como una carta", "Parte el arreglo a la mitad"], correcta: 1, explicacion: "El mayor «burbujea» hacia el final intercambiando con su vecino." },
        { pregunta: "¿Para qué está la bandera cambio?", opciones: ["Para hacerlo inestable", "Para cortar si el arreglo ya quedó ordenado. Mejor caso O(n)", "Para usar más memoria", "Es obligatoria o no compila"], correcta: 1, explicacion: "Si una pasada no intercambia, no queda nada por mover. Sin la bandera el mejor caso también es O(n²)." },
        { pregunta: "¿Bubble es estable?", opciones: ["Sí", "No", "Solo con números negativos", "Solo si quitas el break"], correcta: 0, explicacion: "Los iguales no se intercambian, porque la condición es estricta (>). Conservan su orden relativo." },
      ],
    },
    {
      id: "selection-sort",
      titulo: "Selection sort",
      minutos: 8,
      resumen: "Busca el mínimo de lo que queda y lo deja en la posición i. Un intercambio por pasada.",
      bloques: [
        { tipo: "html", html: "<p>Selection sort no intercambia vecinos. En la pasada <code>i</code> busca el menor elemento desde <code>i</code> hasta el final y lo cambia con <code>a[i]</code>. Como mucho hace n − 1 intercambios. Por eso se menciona cuando intercambiar es caro.</p><p>Siempre mira todo lo que falta, así que es O(n²) en el mejor, el promedio y el peor caso. No es estable: al traer el mínimo desde el fondo puede cruzar dos valores iguales.</p>" },
        { tipo: "codigo", titulo: "El mínimo de lo que queda", codigo: String.raw`for (int i = 0; i < n - 1; i++) {
    int iMin = i;
    for (int j = i + 1; j < n; j++) {
        if (a[j] < a[iMin]) iMin = j;
    }
    int tmp = a[i];
    a[i] = a[iMin];
    a[iMin] = tmp;
}` },
        { tipo: "html", html: "<p>Traza con <code>[5, 2, 9, 1, 6]</code>:</p><ul><li>inicio: 5 2 9 1 6</li><li>pasada 1: 1 2 9 5 6</li><li>pasada 2: 1 2 9 5 6 (el 2 ya estaba)</li><li>pasada 3: 1 2 5 9 6</li><li>pasada 4: 1 2 5 6 9</li></ul>" },
      ],
      probar: {
        titulo: "Selection sobre el ejemplo",
        ayuda: "[1, 2, 5, 6, 9].",
        codigo: String.raw`import java.util.Arrays;

public class Main {
    static void selection(int[] a) {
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
    public static void main(String[] args) {
        int[] a = {5, 2, 9, 1, 6};
        selection(a);
        System.out.println(Arrays.toString(a));
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>En la traza, la pasada 2 no cambia el arreglo. Explica en un comentario por qué, y deja el programa imprimiendo el arreglo ordenado.</p>",
        pista: "<p>Después de la pasada 1 el mínimo global ya está en la posición 0. El mínimo desde la posición 1 es el propio 2, así que iMin no se mueve.</p>",
        codigoInicial: String.raw`import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {5, 2, 9, 1, 6};
        // ¿por qué la pasada 2 no cambia nada?
        System.out.println(Arrays.toString(a));
    }
}`,
        solucionHtml: "<p>Pasada 1 deja <code>1 2 9 5 6</code>. En la pasada 2, i parte en 1 y el menor desde ahí es el 2, que ya está en i. El intercambio es consigo mismo. Por eso la fila no cambia. No significa que el algoritmo se detuvo: las pasadas 3 y 4 todavía mueven el 5 y el 6.</p>",
        solucion: String.raw`import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 5, 6, 9};
        // Pasada 2: el mínimo del resto ya está en la posición 1.
        System.out.println(Arrays.toString(a));
    }
}`,
      },
      quiz: [
        { pregunta: "¿Cuántos intercambios hace selection en cada pasada?", opciones: ["Uno, al final de la pasada", "Tantos como vecinos desordenados", "Ninguno", "n al cuadrado siempre, de intercambios"], correcta: 0, explicacion: "Busca el índice del mínimo y hace un solo swap con la posición i." },
        { pregunta: "¿Su complejidad en el mejor caso?", opciones: ["O(n)", "O(n²)", "O(1)", "O(log n)"], correcta: 1, explicacion: "Igual recorre el resto del arreglo para confirmar el mínimo. No tiene corte temprano como el bubble con bandera." },
        { pregunta: "¿Es estable?", opciones: ["Sí", "No", "Solo con la bandera cambio", "Solo si el arreglo ya venía ordenado"], correcta: 1, explicacion: "El intercambio puede pasar un igual por encima de otro. Selection no promete conservar el orden de los empates." },
      ],
    },
    {
      id: "insertion-sort",
      titulo: "Insertion sort",
      minutos: 9,
      resumen: "Como ordenar cartas en la mano: tomas la siguiente y la insertas donde corresponde.",
      bloques: [
        { tipo: "html", html: "<p>La parte izquierda del arreglo va quedando ordenada. Tomas <code>a[i]</code> (la clave) y desplazas a la derecha los de la izquierda que sean mayores, hasta abrir el hueco donde la clave cabe.</p><p>Si el arreglo ya está casi ordenado, cada elemento se mueve poco y el costo se acerca a O(n). En el peor caso, al revés, es O(n²). Es estable y usa memoria extra constante. Por eso brilla con datos pequeños o casi ordenados.</p>" },
        { tipo: "codigo", titulo: "Insertar la clave", codigo: String.raw`for (int i = 1; i < a.length; i++) {
    int clave = a[i];
    int j = i - 1;
    while (j >= 0 && a[j] > clave) {
        a[j + 1] = a[j];   // desplaza
        j--;
    }
    a[j + 1] = clave;
}` },
        { tipo: "html", html: "<p>Traza con <code>[5, 2, 9, 1, 6]</code>:</p><ul><li>inicio: 5 2 9 1 6</li><li>i = 1: 2 5 9 1 6</li><li>i = 2: 2 5 9 1 6 (el 9 ya estaba en su sitio)</li><li>i = 3: 1 2 5 9 6</li><li>i = 4: 1 2 5 6 9</li></ul>" },
        { tipo: "nota", tono: "ojo", titulo: "j >= 0", html: "<p>Si el while solo mira <code>a[j] &gt; clave</code> y olvida <code>j &gt;= 0</code>, al insertar un mínimo nuevo te sales del arreglo.</p>" },
      ],
      probar: {
        titulo: "La traza, en código",
        ayuda: "Tiene que terminar en [1, 2, 5, 6, 9].",
        codigo: String.raw`import java.util.Arrays;

public class Main {
    static void insertion(int[] a) {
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
    public static void main(String[] args) {
        int[] a = {5, 2, 9, 1, 6};
        insertion(a);
        System.out.println(Arrays.toString(a));
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Haz a mano la traza de insertion sort sobre <code>[4, 3, 8, 1]</code>, mostrando el arreglo después de cada i. Después comprueba con el programa.</p>",
        pista: "<p>i parte en 1. Después de tomar el 1, todo el resto se desplaza a la derecha.</p>",
        codigoInicial: String.raw`import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {4, 3, 8, 1};
        System.out.println(Arrays.toString(a));
    }
}`,
        solucionHtml: "<p>inicio: 4 3 8 1. i = 1 (clave 3): 3 4 8 1. i = 2 (clave 8): 3 4 8 1. i = 3 (clave 1): 1 3 4 8.</p>",
        solucion: String.raw`import java.util.Arrays;

public class Main {
    static void insertion(int[] a) {
        for (int i = 1; i < a.length; i++) {
            int clave = a[i];
            int j = i - 1;
            while (j >= 0 && a[j] > clave) {
                a[j + 1] = a[j];
                j--;
            }
            a[j + 1] = clave;
            System.out.println("i=" + i + " " + Arrays.toString(a));
        }
    }
    public static void main(String[] args) {
        int[] a = {4, 3, 8, 1};
        insertion(a);
    }
}`,
      },
      quiz: [
        { pregunta: "¿Con qué datos insertion se acerca a O(n)?", opciones: ["Con el arreglo al revés", "Con datos casi ordenados o pocos elementos", "Con millones de datos al azar", "Nunca: siempre es O(n²) incluso en el mejor caso"], correcta: 1, explicacion: "Si cada clave ya está casi en su sitio, el while casi no se mueve. Mejor caso O(n)." },
        { pregunta: "¿Qué guarda la variable clave?", opciones: ["El índice del mínimo", "El valor a[i] que estamos insertando en la parte ordenada", "La cantidad de intercambios", "El largo del arreglo"], correcta: 1, explicacion: "Se saca a[i] antes de desplazar, si no lo pisas al correr los mayores." },
        { pregunta: "¿Insertion es estable?", opciones: ["Sí", "No", "Solo si agregas una bandera", "Solo para Strings"], correcta: 0, explicacion: "El while desplaza mientras el vecino es estrictamente mayor. Un igual no se pasa por encima." },
      ],
    },
    {
      id: "comparar-ordenamientos",
      titulo: "Los tres algoritmos y Arrays.sort",
      minutos: 8,
      resumen: "Los tres son O(n²) en el caso típico. En la práctica se usa Arrays.sort.",
      bloques: [
        { tipo: "html", html: "<p>Estos tres se piden para entender la lógica, no porque sean los que usa una aplicación real. <code>Arrays.sort</code> ordena en O(n log n).</p><div class=\"tabla-wrap\"><table><thead><tr><th>Algoritmo</th><th>Mejor</th><th>Promedio</th><th>Peor</th><th>Memoria</th><th>Estable</th><th>Cuándo</th></tr></thead><tbody><tr><td>Bubble</td><td>O(n) con la bandera</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>Sí</td><td>Enseñar; detectar si ya está ordenado</td></tr><tr><td>Selection</td><td>O(n²)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>No</td><td>Cuando intercambiar es caro (a lo más n−1 swaps)</td></tr><tr><td>Insertion</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>Sí</td><td>Datos pequeños o casi ordenados</td></tr></tbody></table></div><p>Estable significa que dos elementos iguales conservan el orden en que venían. Si ordenas personas solo por nota y Ana y Beto tienen un 5, un algoritmo estable deja a Ana antes que Beto si Ana ya iba primero.</p>" },
        { tipo: "codigo", titulo: "La herramienta de verdad", codigo: String.raw`import java.util.Arrays;

int[] a = {5, 2, 9, 1, 6};
Arrays.sort(a);
System.out.println(Arrays.toString(a));` },
      ],
      probar: {
        titulo: "Arrays.sort",
        ayuda: "[1, 2, 5, 6, 9] sin escribir un solo intercambio.",
        codigo: String.raw`import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {5, 2, 9, 1, 6};
        Arrays.sort(a);
        System.out.println(Arrays.toString(a));
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Tienes que ordenar las notas de un curso de 30 personas que ya vienen casi ordenadas, y dos personas con la misma nota deben conservar su orden. ¿Qué algoritmo de los tres elegirías y por qué? Responde en un comentario e imprime el nombre.</p>",
        pista: "<p>Casi ordenado y estable: insertion. Selection no es estable. Bubble también es estable, pero insertion es el que brilla en ese caso.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
        // 
        System.out.println("?");
    }
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        // Insertion: O(n) si está casi ordenado, y es estable.
        System.out.println("insertion");
    }
}`,
      },
      quiz: [
        { pregunta: "¿Cuál no es estable?", opciones: ["Bubble", "Insertion", "Selection", "Los tres lo son"], correcta: 2, explicacion: "Selection puede cruzar iguales al traer el mínimo desde más adelante." },
        { pregunta: "¿Cuál tiene mejor caso O(n) gracias a una bandera?", opciones: ["Selection", "Bubble", "Los tres", "Ninguno"], correcta: 1, explicacion: "La bandera cambio deja a bubble en O(n) si ya está ordenado. Insertion también tiene mejor caso O(n), por otro motivo." },
        { pregunta: "En un programa real, para ordenar un arreglo de int, ¿qué usarías?", opciones: ["Siempre bubble, es el más corto", "Arrays.sort", "Selection, porque hace pocos swaps y da igual la estabilidad en int", "Un while infinito"], correcta: 1, explicacion: "Arrays.sort es O(n log n). Los tres de la clase son para entender. En int la estabilidad no se nota, pero igual no reimplementes bubble en producción." },
      ],
    },
  ],
});
