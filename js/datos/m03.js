Curso.modulo({
  id: "control",
  titulo: "Decisiones y bucles",
  descripcion: "if, switch, for, while y las dos palabras que cortan un ciclo: break y continue.",
  lecciones: [
    {
      id: "if-else",
      titulo: "if, else y el ternario",
      minutos: 9,
      resumen: "El programa elige un camino según una condición verdadera o falsa.",
      bloques: [
        { tipo: "html", html: "<p><code>if</code> ejecuta un bloque solo si la condición es <code>true</code>. <code>else if</code> prueba otra condición si las anteriores fallaron. <code>else</code> es el camino que queda. Las condiciones van entre paréntesis y el bloque entre llaves. Aunque quepa en una línea, en este curso usamos llaves: se lee mejor y no se te pega una instrucción de más.</p><p>Con notas chilenas, un corte habitual: desde 6,0 excelente, desde 4,0 aprobado, bajo eso reprobado. El orden importa. Si preguntas primero <code>nota &gt;= 4.0</code>, un 6,5 entra ahí y nunca llega a «excelente».</p><p>El ternario es un if que produce un valor: <code>String e = (edad &gt;= 18) ? \"mayor\" : \"menor\";</code>. Sirve para elegir entre dos textos. Si hay tres caminos, un if se entiende mejor.</p>" },
        { tipo: "codigo", titulo: "Cortes de nota", codigo: String.raw`double nota = 5.8;
if (nota >= 6.0) {
    System.out.println("Excelente");
} else if (nota >= 4.0) {
    System.out.println("Aprobado");
} else {
    System.out.println("Reprobado");
}
int edad = 20;
String e = (edad >= 18) ? "mayor" : "menor";` },
      ],
      probar: {
        titulo: "Cambia la nota y vuelve a ejecutar",
        ayuda: "Con 5.8 imprime Aprobado. Prueba 6.5 y 3.9 editando el número.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        double nota = 5.8;
        if (nota >= 6.0) {
            System.out.println("Excelente");
        } else if (nota >= 4.0) {
            System.out.println("Aprobado");
        } else {
            System.out.println("Reprobado");
        }
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Una persona entra al metro con tarifa rebajada si es estudiante <strong>o</strong> si tiene 65 años o más. Con <code>boolean estudiante</code> y <code>int edad</code>, imprime <code>rebajada</code> o <code>normal</code>.</p>",
        pista: "<p>El «o» es <code>||</code>. No hace falta que se cumplan las dos cosas.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
        boolean estudiante = false;
        int edad = 70;
    }
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        boolean estudiante = false;
        int edad = 70;
        if (estudiante || edad >= 65) {
            System.out.println("rebajada");
        } else {
            System.out.println("normal");
        }
    }
}`,
      },
      quiz: [
        { pregunta: "nota = 6.5 y el primer if pregunta nota >= 4.0 antes que nota >= 6.0. ¿Qué se imprime si ambos dicen cosas distintas?", opciones: ["Lo del primer if que resulte verdadero", "Siempre el else", "Las dos frases", "Nada, es un error"], correcta: 0, explicacion: "Se entra al primer bloque verdadero y se saltan los else if que siguen. El orden de las preguntas cambia el resultado." },
        { pregunta: "¿Qué tipo tiene la condición de un if?", opciones: ["int", "String", "boolean", "double"], correcta: 2, explicacion: "Tiene que ser verdadera o falsa. Un número suelto no sirve como condición en Java." },
        { pregunta: "¿Cuándo conviene un ternario en vez de un if?", opciones: ["Cuando hay cinco caminos distintos", "Cuando eliges entre dos valores y cabe en una línea clara", "Cuando quieres leer con Scanner", "Nunca: el ternario no existe en Java"], correcta: 1, explicacion: "Es un if que devuelve un valor. Con más de dos caminos se vuelve ilegible." },
      ],
    },
    {
      id: "switch",
      titulo: "switch y el salto sin break",
      minutos: 8,
      resumen: "Varios casos sobre un mismo valor. Si olvidas break, la ejecución cae al caso siguiente.",
      bloques: [
        { tipo: "html", html: "<p><code>switch</code> compara un valor con varias etiquetas <code>case</code>. Sirve cuando tienes un menú, un día de la semana o un código, y cada uno hace algo distinto. <code>default</code> es el «ninguno de los anteriores».</p><p>En el switch clásico, al terminar un caso la ejecución <strong>sigue</strong> hacia el siguiente si no hay <code>break</code>. A eso se le llama caer (fall-through). A veces se usa a propósito, para que dos casos compartan el mismo código. Casi siempre es un olvido y el programa hace de más.</p><p>Desde Java 14 existe un switch con flechas (<code>case 1 -&gt;</code>) que no cae al siguiente. En este curso mostramos el clásico, porque es el que aparece en las pruebas y el que hay que saber leer.</p>" },
        { tipo: "codigo", titulo: "Sin break, cae", codigo: String.raw`int dia = 2;
switch (dia) {
    case 1:
        System.out.println("lunes");
        break;
    case 2:
        System.out.println("martes");
        // sin break: sigue hacia abajo
    case 3:
        System.out.println("miércoles");
        break;
    default:
        System.out.println("otro día");
}` },
        { tipo: "nota", tono: "ojo", titulo: "Qué imprime si dia es 2", html: "<p>Imprime martes <strong>y</strong> miércoles. El <code>break</code> del caso 3 recién corta. Si solo querías martes, el break tiene que estar antes del case 3.</p>" },
      ],
      probar: {
        titulo: "Observa la caída",
        ayuda: "Con día 2 verás dos líneas. Pon el break que falta y debería quedar una sola.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        int dia = 2;
        switch (dia) {
            case 1:
                System.out.println("lunes");
                break;
            case 2:
                System.out.println("martes");
            case 3:
                System.out.println("miércoles");
                break;
            default:
                System.out.println("otro día");
        }
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Un menú: 1 muestra <code>Ver notas</code>, 2 muestra <code>Salir</code>, cualquier otro número muestra <code>Opción no válida</code>. Que no se caiga de un caso a otro.</p>",
        pista: "<p>Cada case termina con <code>break</code>, y <code>default</code> cubre el resto.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
        int opcion = 1;
    }
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        int opcion = 1;
        switch (opcion) {
            case 1:
                System.out.println("Ver notas");
                break;
            case 2:
                System.out.println("Salir");
                break;
            default:
                System.out.println("Opción no válida");
        }
    }
}`,
      },
      quiz: [
        { pregunta: "En un switch clásico, ¿qué pasa si un case no tiene break?", opciones: ["El programa no compila", "La ejecución sigue en el case de abajo", "Vuelve al main y termina", "Solo corre default"], correcta: 1, explicacion: "Sin break «cae» al siguiente case. Hay que cortar cuando el caso ya hizo su trabajo." },
        { pregunta: "¿Para qué está default?", opciones: ["Para el primer caso", "Para cuando ningún case coincidió", "Para declarar variables", "Es obligatorio siempre, si no no compila"], correcta: 1, explicacion: "default es el camino restante. No es obligatorio, pero evita silencios raros." },
        { pregunta: "dia = 1 en el ejemplo de la lección, con break en el case 1. ¿Qué se imprime?", opciones: ["lunes", "lunes y martes", "miércoles", "otro día"], correcta: 0, explicacion: "Entra al case 1, imprime lunes y el break sale del switch." },
      ],
    },
    {
      id: "bucles",
      titulo: "for, while y do-while",
      minutos: 11,
      resumen: "Repetir: cuando sabes cuántas veces, cuando dependes de una condición, y cuando al menos una vuelta es segura.",
      bloques: [
        { tipo: "html", html: "<p><code>for</code> cuando sabes cuántas vueltas, o cuando recorres de un índice a otro. Lleva inicio, condición y paso: <code>for (int i = 1; i &lt;= 5; i++)</code>. <code>i++</code> es lo mismo que <code>i = i + 1</code>.</p><p><code>while</code> repite mientras la condición sea verdadera. Puede no entrar nunca, si parte falsa. Sirve para «mientras la clave no sea la correcta» cuando a lo mejor ya lo es antes de preguntar… aunque lo usual es preguntar al menos una vez.</p><p><code>do-while</code> ejecuta el cuerpo y <strong>después</strong> mira la condición. Entra sí o sí una vez. Es el bucle para pedir una clave hasta que sea correcta: muestras la pregunta, lees, y repites si falló.</p>" },
        { tipo: "codigo", titulo: "Los tres", codigo: String.raw`for (int i = 1; i <= 5; i++) {
    System.out.print(i + " ");
}
int n = 3;
while (n > 0) {
    n--;
}
int intentos = 0;
do {
    intentos++;
} while (intentos < 3);` },
        { tipo: "nota", tono: "ojo", titulo: "Un while sin avance no termina", html: "<p>Si la condición sigue verdadera y nada cambia dentro del bloque, el programa se queda dando vueltas. En esta página, recarga si eso pasa.</p>" },
      ],
      probar: {
        titulo: "Cuenta hasta 5",
        ayuda: "Deberías ver <code>1 2 3 4 5</code> en una sola línea, con espacios.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            System.out.print(i + " ");
        }
        System.out.println();
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Pide una clave con Scanner hasta que sea <code>java</code>. Cuenta los intentos e imprime <code>Entrabas en N</code>. Usa do-while. La entrada de prueba puede ser <code>no</code>, luego <code>java</code>.</p>",
        pista: "<p>Lees dentro del do. La condición del while es «la clave todavía no es java», con <code>!clave.equals(\"java\")</code>.</p>",
        entrada: "no\njava\n",
        codigoInicial: String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int intentos = 0;
        String clave;
    }
}`,
        solucion: String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int intentos = 0;
        String clave;
        do {
            clave = sc.nextLine();
            intentos++;
        } while (!clave.equals("java"));
        System.out.println("Entrabas en " + intentos);
    }
}`,
      },
      quiz: [
        { pregunta: "¿Qué bucle usarías para pedir una clave hasta que sea correcta?", opciones: ["for de 0 a 100 fijo", "do-while, porque hay que preguntar al menos una vez", "Ninguno: se escribe la pregunta 30 veces", "switch"], correcta: 1, explicacion: "No sabes cuántos intentos habrá, y el cuerpo debe correr antes de poder mirar la respuesta." },
        { pregunta: "for (int i = 1; i <= 5; i++) ¿cuántas veces entra al cuerpo?", opciones: ["4", "5", "6", "Infinitas"], correcta: 1, explicacion: "i toma 1, 2, 3, 4 y 5. Cuando i pasa a 6 la condición falla." },
        { pregunta: "Un while cuya condición ya es falsa al llegar…", opciones: ["Entra una vez igual", "No entra", "No compila", "Entra cinco veces"], correcta: 1, explicacion: "while revisa antes. do-while revisa después, por eso ese sí entra una vez." },
      ],
    },
    {
      id: "break-continue",
      titulo: "break, continue y el for-each",
      minutos: 8,
      resumen: "break corta el bucle. continue salta a la vuelta siguiente. El for-each recorre sin índice.",
      bloques: [
        { tipo: "html", html: "<p><code>break</code> sale del bucle ahora. No sale del método: solo del <code>for</code>, <code>while</code> o <code>switch</code> más cercano. <code>continue</code> abandona el resto de esta vuelta y pasa a la siguiente. Sirve para ignorar un caso, por ejemplo un número negativo, sin anidar un if enorme.</p><p>El <code>for-each</code> recorre un arreglo o una lista sin que tú manejes el índice:</p><p><code>for (int x : notas) { suma += x; }</code></p><p>Léelo como «para cada x en notas». No te dice la posición. Si necesitas el índice, vuelve al <code>for</code> clásico. No sirve para recorrer al revés ni para escribir en otra posición mientras avanzas, salvo que sepas bien qué estás haciendo.</p>" },
        { tipo: "codigo", titulo: "Saltar los negativos y cortar en el cero", codigo: String.raw`int[] datos = {4, -1, 8, 0, 5};
for (int x : datos) {
    if (x < 0) continue;
    if (x == 0) break;
    System.out.println(x);
}` },
      ],
      probar: {
        titulo: "¿Qué números alcanzan a imprimirse?",
        ayuda: "4 y 8. El -1 se salta. El 0 corta, así que el 5 no sale.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        int[] datos = {4, -1, 8, 0, 5};
        for (int x : datos) {
            if (x < 0) continue;
            if (x == 0) break;
            System.out.println(x);
        }
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Recorre <code>{3, 5, 2, 9, 1}</code> con for-each e imprime solo los mayores que 4, uno por línea.</p>",
        pista: "<p><code>if (x &lt;= 4) continue;</code> y después el println. O un if al revés. Las dos sirven.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
        int[] datos = {3, 5, 2, 9, 1};
    }
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        int[] datos = {3, 5, 2, 9, 1};
        for (int x : datos) {
            if (x <= 4) continue;
            System.out.println(x);
        }
    }
}`,
      },
      quiz: [
        { pregunta: "¿Qué hace continue?", opciones: ["Termina el programa", "Salta a la siguiente vuelta del bucle", "Borra el arreglo", "Equivale a un return"], correcta: 1, explicacion: "Deja el resto de esta iteración sin ejecutar y sigue con el próximo elemento." },
        { pregunta: "¿Qué hace break dentro de un for?", opciones: ["Sale de ese for", "Sale de todos los métodos", "Reinicia i en 0", "Es un sinónimo de continue"], correcta: 0, explicacion: "Corta el bucle (o el switch) más interno donde está escrito." },
        { pregunta: "¿Cuándo el for-each no te alcanza?", opciones: ["Cuando solo quieres leer cada elemento", "Cuando necesitas el índice para saber la posición", "Cuando el arreglo es de int", "Cuando hay menos de diez elementos"], correcta: 1, explicacion: "for (int x : a) no te entrega i. Si vas a usar a[i], escribe el for clásico." },
      ],
    },
  ],
});
