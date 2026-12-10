Curso.modulo({
  id: "primeros-pasos",
  titulo: "Primeros pasos",
  descripcion: "Qué es Java, cómo está armado un programa y cómo leer el primer error del compilador.",
  lecciones: [
    {
      id: "que-es-java",
      titulo: "Qué es Java, el JDK y la JVM",
      minutos: 8,
      resumen: "Tres piezas que se confunden seguido: el lenguaje, el kit para programar y la máquina que ejecuta.",
      bloques: [
        { tipo: "html", html: "<p>Java es un lenguaje de programación. Tú escribes instrucciones en un archivo de texto que termina en <code>.java</code>. Ese texto todavía no es lo que el computador ejecuta.</p><p>El <strong>JDK</strong> (Java Development Kit) es el kit de quien programa. Trae el compilador <code>javac</code>, que traduce tu archivo a <em>bytecode</em>, y las herramientas para correr programas. El resultado de compilar es un archivo <code>.class</code>.</p><p>La <strong>JVM</strong> (Java Virtual Machine) es el programa que lee ese bytecode y lo ejecuta en tu computador, en el de un compañero o en un servidor. Por eso el mismo <code>.class</code> puede correr en Windows, macOS o Linux: cada uno tiene su JVM. El <strong>JRE</strong> es solo el entorno para ejecutar, sin el compilador. Para este curso necesitas un JDK, no solo un JRE.</p>" },
        { tipo: "nota", tono: "ojo", titulo: "Ojo con los nombres", html: "<p>Archivo fuente: <code>Main.java</code>. Compilador: <code>javac</code>. Bytecode: <code>Main.class</code>. Quien lo ejecuta: la JVM, con el comando <code>java</code>.</p>" },
        { tipo: "codigo", titulo: "De fuente a bytecode", codigo: String.raw`// Tú escribes esto en Main.java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hola desde la JVM");
    }
}

// En la terminal, con un JDK instalado:
// javac Main.java     crea Main.class
// java Main           la JVM ejecuta Main.class` },
      ],
      probar: {
        titulo: "Tu primera ejecución en el navegador",
        ayuda: "Pulsa Ejecutar. El sitio compila este archivo y muestra lo que imprimiría la terminal.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        System.out.println("Hola desde la JVM");
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Cambia el mensaje para que el programa imprima exactamente <code>Estoy aprendiendo Java</code> y nada más.</p>",
        pista: "<p>Solo cambia el texto entre comillas. Las comillas dobles se quedan: en Java un texto es un <code>String</code>.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
        System.out.println("cambia este texto");
    }
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        System.out.println("Estoy aprendiendo Java");
    }
}`,
      },
      quiz: [
        { pregunta: "¿Qué ejecuta la JVM?", opciones: ["El archivo .java tal como lo escribiste", "El bytecode del archivo .class", "Solo el JDK, que es otro nombre de la JVM", "Un archivo .html"], correcta: 1, explicacion: "javac produce bytecode (.class). La JVM ejecuta ese bytecode." },
        { pregunta: "¿Qué trae el JDK que el JRE no trae?", opciones: ["La pantalla del computador", "El compilador javac y las herramientas para programar", "Internet", "El sistema operativo"], correcta: 1, explicacion: "El JDK sirve para desarrollar. El JRE alcanza para ejecutar, pero aquí vamos a compilar." },
        { pregunta: "¿Por qué el mismo .class puede correr en distintos sistemas?", opciones: ["Porque Java no se compila", "Porque cada sistema tiene una JVM que entiende ese bytecode", "Porque el .class es una foto", "Porque javac solo funciona en Linux"], correcta: 1, explicacion: "La JVM es la capa que adapta el bytecode a cada sistema." },
      ],
    },
    {
      id: "primer-programa",
      titulo: "Anatomía de un programa y el método main",
      minutos: 10,
      resumen: "Todo programa de este curso vive dentro de una clase y parte en main.",
      bloques: [
        { tipo: "html", html: "<p>Un programa mínimo tiene una <strong>clase</strong> y, dentro, el método <code>main</code>. La JVM busca exactamente ese método para saber por dónde empezar. Si no está, o si está mal escrito, el programa no parte.</p><p>Cada palabra de la firma importa:</p><ul><li><code>public</code>: se puede llamar desde fuera de la clase. La JVM está afuera.</li><li><code>static</code>: se puede llamar sin crear un objeto. Todavía no hay objetos cuando el programa parte.</li><li><code>void</code>: no devuelve un valor.</li><li><code>main</code>: el nombre que la JVM busca. No sirve <code>Main</code> ni <code>inicio</code>.</li><li><code>String[] args</code>: los textos que podrías pasar desde la terminal. Puede ir vacío.</li></ul><p><code>System.out.println</code> muestra una línea y baja a la siguiente. <code>System.out.print</code> no baja de línea. Un comentario con <code>//</code> es una nota para humanos: el compilador lo ignora.</p>" },
        { tipo: "codigo", titulo: "Las piezas, con nombre", codigo: String.raw`public class Main {                         // la clase
    public static void main(String[] args) { // el punto de partida
        System.out.print("Hola");            // sin salto
        System.out.println(", mundo");       // con salto
        // esta línea no se ejecuta
    }
}` },
        { tipo: "nota", tono: "ojo", titulo: "Las llaves marcan el territorio", html: "<p>Lo que está entre las llaves de la clase pertenece a la clase. Lo que está entre las llaves de <code>main</code> son las instrucciones que se ejecutan. Si te falta una llave, el compilador se pierde más abajo y el error parece no tener relación.</p>" },
      ],
      probar: {
        titulo: "Hola, mundo",
        ayuda: "Ejecuta y fíjate en el salto de línea: <code>print</code> y <code>println</code> no hacen lo mismo.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        System.out.print("Hola");
        System.out.println(", mundo");
        System.out.println("Segunda línea");
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Escribe un programa que imprima tres líneas: tu nombre, la ciudad donde estudias y la frase <code>Aprendo Java</code>. Usa <code>println</code>.</p>",
        pista: "<p>Tres llamadas a <code>System.out.println</code>, una debajo de la otra, dentro de <code>main</code>.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
        // tu código aquí
    }
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        System.out.println("Isi");
        System.out.println("Valparaíso");
        System.out.println("Aprendo Java");
    }
}`,
      },
      quiz: [
        { pregunta: "¿Dónde tiene que estar el método main?", opciones: ["Fuera de toda clase, al inicio del archivo", "Dentro de una clase", "Dentro de un comentario", "En el nombre del archivo, no en el código"], correcta: 1, explicacion: "En Java las instrucciones viven dentro de una clase. main es un método de esa clase." },
        { pregunta: "¿Cuál firma reconoce la JVM?", opciones: ["public void main()", "static main(args)", "public static void main(String[] args)", "public static String Main()"], correcta: 2, explicacion: "Tiene que ser public, static, void, llamarse main y recibir String[]." },
        { pregunta: "¿Qué hace System.out.println frente a System.out.print?", opciones: ["println es más rápido", "println imprime y baja a la línea siguiente", "print borra la pantalla", "Son exactamente iguales"], correcta: 1, explicacion: "println agrega un salto de línea al final. print no." },
      ],
    },
    {
      id: "compilar-y-ejecutar",
      titulo: "Compilar y ejecutar",
      minutos: 10,
      resumen: "Tres caminos: la terminal, VS Code y un compilador en línea. El de esta página es el cuarto.",
      bloques: [
        { tipo: "html", html: "<p>En la clase puedes ejecutar aquí mismo. En tu computador el flujo es el mismo: guardar, compilar, ejecutar, leer la salida, corregir.</p><p><strong>Terminal, con JDK 17 o superior.</strong> Revisa que esté instalado con <code>java -version</code> y <code>javac -version</code>. Si no aparece, instala un JDK gratuito, por ejemplo Eclipse Temurin desde adoptium.net. Entra a la carpeta del archivo y corre:</p>" },
        { tipo: "codigo", titulo: "Comandos", codigo: String.raw`javac -encoding UTF-8 Main.java
java Main

// Atajo desde Java 11: compila y ejecuta en un solo paso
java Main.java` },
        { tipo: "html", html: "<p><code>javac</code> no imprime nada si todo salió bien: solo crea el <code>.class</code>. <code>java Main</code> va <em>sin</em> <code>.java</code> y sin <code>.class</code>. El <code>-encoding UTF-8</code> importa cuando hay tildes o eñes: si falta, a veces aparece <code>unmappable character for encoding</code>.</p><p><strong>VS Code.</strong> Instala la extensión Extension Pack for Java (Microsoft). Archivo, Abrir carpeta, abre el <code>.java</code> y usa Run sobre <code>main</code>, o F5. Los errores quedan marcados en el código.</p><p><strong>Sin instalar nada: OnlineGDB.</strong> Entra a onlinegdb.com, elige Java, borra el ejemplo y pega tu archivo. OnlineGDB quiere que la clase pública se llame <code>Main</code>. Si tu archivo dice <code>public class Practica1_Fundamentos</code>, cambia solo esa línea a <code>public class Main</code>. Las otras clases del mismo archivo no se tocan.</p>" },
        { tipo: "nota", tono: "chile", titulo: "En este sitio", html: "<p>El botón Ejecutar compila con Java 21 dentro del navegador. Si abriste el HTML con doble clic y el motor no puede partir, copia el código y ábrelo en OnlineGDB o OneCompiler. Los enlaces están debajo del editor.</p>" },
      ],
      probar: {
        titulo: "El atajo, visto desde acá",
        ayuda: "Aquí no escribes los comandos: el sitio hace el papel de <code>javac</code> y de <code>java</code>. Igual conviene reconocerlos.",
        codigo: String.raw`public class Main {
    public static void main(String[] args) {
        System.out.println("Compilé y ejecuté");
        System.out.println("Archivo: Main.java");
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>Un compañero compiló con <code>javac Hola.java</code> y después escribió <code>java Hola.class</code>. El programa no parte. ¿Qué comando debió usar? Escríbelo en un comentario y haz que el programa imprima ese comando.</p>",
        pista: "<p>Después de compilar, <code>java</code> recibe el nombre de la clase, no el del archivo.</p>",
        codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
        // el comando correcto es:
        System.out.println("???");
    }
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        // el comando correcto es: java Hola
        System.out.println("java Hola");
    }
}`,
      },
      quiz: [
        { pregunta: "Compilaste con javac Main.java y no hubo mensajes. ¿Qué sigue?", opciones: ["java Main.class", "java Main.java.class", "java Main", "javac Main otra vez, es obligatorio"], correcta: 2, explicacion: "java Main busca la clase Main. El .class se usa solo, no se escribe." },
        { pregunta: "¿Desde qué versión puedes usar java Archivo.java en un solo paso?", opciones: ["Java 1", "Java 8", "Java 11 o superior", "Solo en OnlineGDB"], correcta: 2, explicacion: "El modo de lanzar un archivo fuente llegó en Java 11. El PDF del curso pide JDK 17 o superior, así que el atajo está disponible." },
        { pregunta: "La clase pública se llama Practica1_Fundamentos. ¿Cómo debe llamarse el archivo?", opciones: ["Main.java", "practica1.java", "Practica1_Fundamentos.java", "Cualquier nombre, Java no mira el archivo"], correcta: 2, explicacion: "Si la clase es public, el archivo tiene que llamarse igual, con .java. Si no: class X is public, should be declared in a file named X.java." },
      ],
    },
    {
      id: "errores-del-compilador",
      titulo: "Errores comunes del compilador",
      minutos: 12,
      resumen: "El compilador no está enojado: te dice la línea y qué no pudo entender. Hay que leer la primera línea del error.",
      bloques: [
        { tipo: "html", html: "<p>Un error de compilación significa que todavía no existe el <code>.class</code>. No llegaste a ejecutar. Lee siempre <strong>la primera línea</strong>: trae el archivo, el número de línea y un mensaje corto. La flecha <code>^</code> marca el lugar.</p><p>El error más típico al empezar: escribir un <code>if</code>, un <code>while</code> o un <code>System.out.println</code> directo en la clase, fuera de <code>main</code>. En la clase solo pueden vivir declaraciones (atributos, métodos, constructores). Las instrucciones van dentro de un método.</p><p>Con JDK 17, 21 y varios entornos cercanos, <code>javac</code> dice:</p><p><code>illegal start of type</code></p><p>En JDK 24 y posteriores el mismo error dice, textual:</p><p><code>statements not expected outside of methods and initializers</code></p><p>Es el mismo problema. La frase nueva es más clara: una sentencia no se espera fuera de un método o de un inicializador. El arreglo es mover el <code>if</code> para adentro de <code>main</code>.</p>" },
        { tipo: "codigo", titulo: "Mal: el if está suelto en la clase", codigo: String.raw`public class Main {
    if (true) {                          // esto NO puede ir aquí
        System.out.println("fuera");
    }
    public static void main(String[] args) {
    }
}` },
        { tipo: "codigo", titulo: "Bien: el if vive dentro de main", codigo: String.raw`public class Main {
    public static void main(String[] args) {
        if (true) {
            System.out.println("dentro");
        }
    }
}` },
        { tipo: "html", html: "<div class=\"tabla-wrap\"><table><thead><tr><th>Mensaje</th><th>Qué suele pasar</th><th>Qué revisar</th></tr></thead><tbody><tr><td><code>illegal start of type</code> o <code>statements not expected outside of methods and initializers</code></td><td>Una instrucción quedó fuera de un método.</td><td>¿El if, el for o el println están dentro de main?</td></tr><tr><td><code>';' expected</code></td><td>Falta un punto y coma al final de una instrucción.</td><td>La línea de arriba del error, no siempre la que marca.</td></tr><tr><td><code>cannot find symbol</code></td><td>Nombre mal escrito, o variable que no declaraste. Java distingue mayúsculas.</td><td><code>system</code> no es <code>System</code>. <code>string</code> no es <code>String</code>.</td></tr><tr><td><code>missing return statement</code></td><td>El método promete devolver un valor y hay un camino que no hace <code>return</code>.</td><td>Todos los if deben retornar, o un return al final.</td></tr><tr><td><code>class X is public, should be declared in a file named X.java</code></td><td>El archivo y la clase pública no coinciden.</td><td>Renombra el archivo, o en OnlineGDB deja la clase como Main.</td></tr><tr><td><code>unmappable character for encoding</code></td><td>Hay una tilde o una eñe y compilaste sin UTF-8.</td><td><code>javac -encoding UTF-8 Archivo.java</code></td></tr><tr><td><code>reached end of file while parsing</code></td><td>Falta cerrar una llave.</td><td>Cuenta las <code>{</code> y las <code>}</code>.</td></tr><tr><td><code>variable might not have been initialized</code></td><td>Usas una variable local que a lo mejor nunca recibió valor.</td><td>Asígnale un valor antes de leerla.</td></tr></tbody></table></div>" },
        { tipo: "nota", tono: "ojo", titulo: "El número de línea manda", html: "<p>Si el error dice <code>Main.java:4</code>, mira la línea 4 del editor. Arregla ese error primero: los siguientes a menudo son consecuencia.</p>" },
      ],
      probar: {
        titulo: "Provoca el error a propósito",
        ayuda: "Ejecuta sin corregir. Deberías ver <code>illegal start of type</code> en la línea del <code>if</code>. En un JDK 24 o más nuevo verías <code>statements not expected outside of methods and initializers</code>.",
        codigo: String.raw`public class Main {
    if (true) {
        System.out.println("fuera de main");
    }
    public static void main(String[] args) {
    }
}`,
      },
      ejercicio: {
        enunciado: "<p>El programa de abajo no compila. Mueve el <code>if</code> para que quede dentro de <code>main</code> y la salida sea <code>Nota suficiente</code>.</p>",
        pista: "<p>Corta el if completo, incluidas sus llaves, y pégalo entre las llaves de main. Borra el if que quedó afuera.</p>",
        codigoInicial: String.raw`public class Main {
    if (true) {
        System.out.println("Nota suficiente");
    }
    public static void main(String[] args) {
    }
}`,
        solucion: String.raw`public class Main {
    public static void main(String[] args) {
        if (true) {
            System.out.println("Nota suficiente");
        }
    }
}`,
      },
      quiz: [
        { pregunta: "Ves «statements not expected outside of methods and initializers» o «illegal start of type» en un if. ¿Qué ocurrió?", opciones: ["Falta el JDK", "El if está escrito en la clase, fuera de un método", "La JVM se quedó sin memoria", "Usaste demasiadas variables"], correcta: 1, explicacion: "Una sentencia (if, while, println, return) tiene que vivir dentro de un método o de un bloque inicializador." },
        { pregunta: "El mensaje es «';' expected». ¿Qué falta, casi siempre?", opciones: ["Un punto y coma", "La palabra class", "Un import de Scanner", "Cerrar el computador"], correcta: 0, explicacion: "Cada instrucción termina en punto y coma. El compilador lo echa de menos." },
        { pregunta: "«cannot find symbol» en la palabra string. ¿Qué está mal?", opciones: ["String no existe en Java", "Hay que escribir String con mayúscula", "Falta un ciclo for", "El archivo está vacío"], correcta: 1, explicacion: "Java distingue mayúsculas. El tipo es String, la clase es System, el método es println." },
      ],
    },
  ],
});
