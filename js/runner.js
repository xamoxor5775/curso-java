/* Motor para compilar y ejecutar Java en el navegador.
   Principal: CheerpJ 5 (OpenJDK 21 dentro de la página, el código no sale del computador).
   Respaldo: API de Wandbox (OpenJDK 21) si CheerpJ no puede cargar, por ejemplo al abrir
   index.html con doble clic (file://) o si el CDN está bloqueado.
   Último recurso: copiar el código y abrirlo en un compilador en línea. */
(function () {
  "use strict";

  var FUENTE_RUNNER = [
    "import java.io.ByteArrayOutputStream;",
    "import java.io.File;",
    "import java.io.FileInputStream;",
    "import java.io.FileOutputStream;",
    "import java.io.PrintStream;",
    "import java.lang.reflect.InvocationTargetException;",
    "import java.lang.reflect.Method;",
    "import java.net.URL;",
    "import java.net.URLClassLoader;",
    "import javax.tools.JavaCompiler;",
    "import javax.tools.ToolProvider;",
    "",
    "public class CursoRunner {",
    "    public static void main(String[] args) throws Exception {",
    "        String src = args[0];",
    "        String dest = args[1];",
    "        String mainClass = args[2];",
    "        String outPath = args[3];",
    "        new File(dest).mkdirs();",
    "        PrintStream out = new PrintStream(new FileOutputStream(outPath), true, \"UTF-8\");",
    "        try {",
    "            JavaCompiler compiler = ToolProvider.getSystemJavaCompiler();",
    "            if (compiler == null) {",
    "                out.println(\"COMPILER_NULL\");",
    "                out.flush();",
    "                return;",
    "            }",
    "            ByteArrayOutputStream err = new ByteArrayOutputStream();",
    "            int rc = compiler.run(null, err, err, \"-encoding\", \"UTF-8\", \"-d\", dest, \"-Xlint:none\", src);",
    "            String diag = err.toString(\"UTF-8\");",
    "            if (rc != 0) {",
    "                out.println(\"__FALLO_COMPILACION__\");",
    "                out.print(diag);",
    "                out.flush();",
    "                return;",
    "            }",
    "            System.setIn(new FileInputStream(\"/str/stdin.txt\"));",
    "            System.setOut(out);",
    "            System.setErr(out);",
    "            File dir = new File(dest);",
    "            String urlTxt = dir.toURI().toURL().toString();",
    "            if (!urlTxt.endsWith(\"/\")) urlTxt = urlTxt + \"/\";",
    "            URLClassLoader cl = new URLClassLoader(",
    "                    new URL[] { new URL(urlTxt) },",
    "                    CursoRunner.class.getClassLoader());",
    "            Class<?> c = cl.loadClass(mainClass);",
    "            Method m = c.getMethod(\"main\", String[].class);",
    "            try {",
    "                m.invoke(null, (Object) new String[0]);",
    "            } catch (InvocationTargetException ex) {",
    "                Throwable causa = ex.getCause() == null ? ex : ex.getCause();",
    "                out.println(\"__FALLO_EJECUCION__\");",
    "                causa.printStackTrace(out);",
    "            }",
    "            out.flush();",
    "        } catch (Throwable t) {",
    "            t.printStackTrace(out);",
    "            out.flush();",
    "        }",
    "    }",
    "}",
  ].join("\n");

  var preparacion = null;
  var secuencia = 0;
  var enCurso = false;

  function clasePrincipal(codigo) {
    var pub = codigo.match(/public\s+class\s+([A-Za-z_$][\w$]*)/);
    if (pub) return pub[1];
    var cualquiera = codigo.match(/\bclass\s+([A-Za-z_$][\w$]*)/);
    return cualquiera ? cualquiera[1] : "Main";
  }

  function limpiarSalida(texto, nombre) {
    return String(texto || "")
      .replace(/\/str\/(?:run\d+\/)?/g, "")
      .replace(/\/files\/clases-\d+\//g, "")
      .replace(/\r\n/g, "\n");
  }

  function cheerpjDisponible() {
    return typeof cheerpjInit === "function" && location.protocol !== "file:";
  }

  function prepararCheerpj(alEstado) {
    if (preparacion) return preparacion;
    preparacion = (async function () {
      if (alEstado) alEstado("Preparando Java en tu navegador. La primera vez puede tardar un poco…");
      await cheerpjInit({ version: 21, status: "none" });
      if (alEstado) alEstado("Preparando el compilador…");
      cheerpOSAddStringFile("/str/CursoRunner.java", FUENTE_RUNNER);
      var rc = await cheerpjRunMain(
        "com.sun.tools.javac.Main",
        "",
        "-encoding",
        "UTF-8",
        "-nowarn",
        "-d",
        "/files/runner",
        "/str/CursoRunner.java"
      );
      if (rc !== 0) {
        throw new Error("No se pudo preparar el compilador interno (código " + rc + ").");
      }
    })().catch(function (err) {
      preparacion = null;
      throw err;
    });
    return preparacion;
  }

  async function ejecutarCheerpj(codigo, entrada, alEstado) {
    if (enCurso) {
      return {
        ok: false,
        motor: "cheerpj",
        salida:
          "Ya hay un programa en ejecución. Si se quedó pegado (por ejemplo un bucle infinito), recarga la página.",
      };
    }
    enCurso = true;
    try {
      await prepararCheerpj(alEstado);
      if (alEstado) alEstado("Compilando y ejecutando…");
      secuencia += 1;
      var n = secuencia;
      var nombre = clasePrincipal(codigo);
      /* /str no acepta carpetas: el archivo va directo en la raíz virtual. */
      var src = "/str/" + nombre + ".java";
      var dest = "/files/clases-" + n;
      var salida = "/files/salida-" + n + ".txt";
      cheerpOSAddStringFile(src, codigo);
      cheerpOSAddStringFile("/str/stdin.txt", entrada == null ? "" : String(entrada));
      var aviso = setTimeout(function () {
        if (alEstado) {
          alEstado("Sigue en ejecución… Si es un bucle infinito, recarga la página para detenerlo.");
        }
      }, 12000);
      try {
        await cheerpjRunMain("CursoRunner", "/files/runner", src, dest, nombre, salida);
      } finally {
        clearTimeout(aviso);
      }
      var blob = await cjFileBlob(salida);
      var texto = limpiarSalida(await blob.text(), nombre);
      if (texto.indexOf("COMPILER_NULL") !== -1) {
        throw new Error("Este navegador cargó Java, pero no el compilador.");
      }
      var ok = true;
      if (texto.indexOf("__FALLO_COMPILACION__") !== -1) {
        ok = false;
        texto = texto.replace("__FALLO_COMPILACION__\n", "").replace("__FALLO_COMPILACION__", "");
      } else if (texto.indexOf("__FALLO_EJECUCION__") !== -1) {
        ok = false;
        texto = texto.replace("__FALLO_EJECUCION__\n", "").replace("__FALLO_EJECUCION__", "");
      }
      return { ok: ok, motor: "cheerpj", salida: texto.replace(/^\n+|\n+$/g, "") };
    } finally {
      enCurso = false;
    }
  }

  function codigoParaWandbox(codigo) {
    if (/public\s+class\s+/.test(codigo)) {
      return codigo.replace(/public\s+class\s+[A-Za-z_$][\w$]*/, "public class prog");
    }
    return codigo.replace(/\bclass\s+[A-Za-z_$][\w$]*/, "class prog");
  }

  async function ejecutarWandbox(codigo, entrada, alEstado) {
    if (alEstado) alEstado("Ejecutando en el compilador de respaldo (Wandbox, OpenJDK 21)…");
    var respuesta = await fetch("https://wandbox.org/api/compile.json", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        compiler: "openjdk-jdk-21+35",
        code: codigoParaWandbox(codigo),
        stdin: entrada == null ? "" : String(entrada),
      }),
      signal: AbortSignal.timeout(20000),
    });
    if (!respuesta.ok) throw new Error("Wandbox respondió " + respuesta.status);
    var data = await respuesta.json();
    var errorComp = data.compiler_error || data.compiler_message || "";
    if (errorComp && String(data.status) !== "0") {
      var limpio = String(errorComp).replace(/prog\.java/g, clasePrincipal(codigo) + ".java");
      return { ok: false, motor: "wandbox", salida: limpio.trim() };
    }
    var salida = (data.program_output || "") + (data.program_error || "");
    var ok = String(data.status) === "0";
    return { ok: ok, motor: "wandbox", salida: String(salida).replace(/\s+$/g, "") };
  }

  function instruccionesManuales() {
    return [
      "No se pudo ejecutar Java desde esta página.",
      "",
      "Qué puedes hacer:",
      "1. Copia el código con el botón Copiar.",
      "2. Ábrelo en un compilador en línea (el enlace está debajo del editor).",
      "3. Si la clase pública no se llama Main y el sitio lo exige, cámbiale el nombre a Main.",
      "4. Pega la entrada del programa en la casilla de stdin, si es que lee con Scanner.",
      "",
      "Para usar el motor integrado, abre el sitio con un servidor:",
      "    python3 servir.py",
      "y entra a http://127.0.0.1:8080",
    ].join("\n");
  }

  async function ejecutar(opciones) {
    var codigo = (opciones && opciones.codigo) || "";
    var entrada = opciones && opciones.entrada;
    var alEstado = opciones && opciones.alEstado;
    var errores = [];
    if (location.protocol !== "file:") {
      for (var i = 0; i < 40 && typeof cheerpjInit !== "function"; i++) {
        if (alEstado && i === 0) alEstado("Cargando el motor de Java…");
        await new Promise(function (resolver) { setTimeout(resolver, 250); });
      }
    }
    if (cheerpjDisponible()) {
      try {
        return await ejecutarCheerpj(codigo, entrada, alEstado);
      } catch (err) {
        errores.push(err && err.message ? err.message : String(err));
      }
    } else if (location.protocol === "file:") {
      errores.push("CheerpJ no funciona al abrir el archivo directamente (file://).");
    } else {
      errores.push("No se cargó el motor CheerpJ.");
    }
    try {
      return await ejecutarWandbox(codigo, entrada, alEstado);
    } catch (err) {
      errores.push(err && err.message ? err.message : String(err));
    }
    return {
      ok: false,
      motor: "manual",
      salida: instruccionesManuales() + "\n\nDetalle:\n- " + errores.join("\n- "),
    };
  }

  window.JavaRunner = {
    ejecutar: ejecutar,
    clasePrincipal: clasePrincipal,
  };
})();
