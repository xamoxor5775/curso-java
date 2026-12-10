# Java desde cero

Curso estático para enseñar Java en español de Chile, desde el primer `main` hasta ordenamiento y estructuras de datos. Sebastián lo puede abrir en clase, compartir pantalla y dejar que cada aprendiz ejecute los ejemplos en el mismo navegador.

No hay que instalar Node ni compilar el sitio. Es HTML, CSS y JavaScript.

## Abrir el curso

**Para leer, seguir las lecciones y contestar los quizzes** basta con hacer doble clic en `index.html`.

**Para compilar y ejecutar Java dentro de la página** sirve la carpeta con el servidor incluido. El motor integrado necesita HTTP con peticiones *Range*, y el servidor simple de Python no las trae:

```bash
python3 servir.py
```

Después abre [http://127.0.0.1:8080](http://127.0.0.1:8080).

Si el motor no puede cargar (archivo abierto con doble clic, red del colegio que bloquea el CDN, u otro fallo), la página intenta un compilador de respaldo. Si eso también falla, usa **Copiar** y ábrelo en [OnlineGDB](https://www.onlinegdb.com/online_java_compiler) o [OneCompiler](https://onecompiler.com/java). En OnlineGDB la clase pública tiene que llamarse `Main`.

## Cómo ejecuta Java

1. **Motor principal: [CheerpJ 5](https://cheerpj.com/)**, cargado desde el CDN de Leaning Technologies. Trae un OpenJDK 21 dentro del navegador. El código del aprendiz se compila y corre en su computador: no se envía a un servidor. La primera ejecución descarga el runtime y puede tardar un poco; las siguientes, en la misma visita, son más rápidas.
2. **Respaldo: [Wandbox](https://wandbox.org/)** (OpenJDK 21). Se usa si CheerpJ no parte. En ese caso el código sí sale del computador, hacia wandbox.org. La página lo dice junto a la salida.
3. **Último recurso:** copiar el código y pegarlo en un compilador en línea.

`Scanner` no lee el teclado en vivo. La entrada se escribe antes, en «Entrada del programa», una línea por dato. Un programa que se queda en un bucle infinito se detiene recargando la página.

CheerpJ se distribuye con su propia licencia. El CDN público está pensado para pruebas y uso no comercial. Si el curso se vende como producto, revisa la licencia en [cheerpj.com](https://cheerpj.com/) antes de publicarlo.

## Qué hay en el sitio

- Módulos y lecciones en orden, con índice, anterior / siguiente y barra de progreso.
- En cada lección: explicación, ejemplos, un programa para ejecutar, un ejercicio con pista y solución, y un quiz que se corrige en el navegador.
- **Modo clase:** letra más grande para compartir pantalla. El botón Índice la oculta cuando estorba.
- **Tema claro / oscuro.**
- **Guía docente** (`docente.html`): todos los ejercicios con pista, solución y respuestas del quiz. No la proyectes.
- Glosario y referencia rápida.
- Cuatro prácticas con huecos `TODO` (`practicas/`) y sus soluciones (`practicas/soluciones/`).
- La hoja de ejercicios resuelta en `ejercicios/Ejercicios.java`.

El progreso, el tema, el modo clase y los borradores de código quedan en `localStorage` de ese navegador (clave `java-desde-cero-v1`). No hay cuentas ni servidor propio. «Reiniciar progreso» está en la portada.

Las notas de los ejemplos usan la escala chilena: se aprueba con 4,0. En el código el decimal se escribe con punto (`4.0`).

## Cómo está armado

```
index.html              portada
leccion.html            una lección (?id=scanner)
glosario.html
referencia.html
docente.html            soluciones para quien facilita
css/estilos.css
js/curso.js             registro de módulos
js/datos/m01.js … m09.js   el contenido
js/datos/glosario.js
js/datos/referencia.js
js/ui.js                índice, editores, quizzes
js/app.js               las páginas
js/runner.js            CheerpJ y el respaldo
js/progreso.js
js/resaltar.js
servir.py               servidor local con Range
practicas/              prácticas para compilar con javac
practicas/soluciones/
ejercicios/Ejercicios.java
```

Las cinco páginas HTML cargan los mismos scripts. Si agregas un archivo nuevo en `js/datos/`, tienes que sumar su `<script>` en las cinco, antes de `js/app.js`.

## Agregar o editar una lección

Abre el módulo que corresponda, por ejemplo `js/datos/m02.js`, y agrega un objeto al arreglo `lecciones`. El `id` no se repite en todo el curso. Recarga el navegador: no hay build.

```javascript
{
  id: "mi-leccion",
  titulo: "Título en español",
  minutos: 8,
  resumen: "Una frase que se ve bajo el título.",
  bloques: [
    { tipo: "html", html: "<p>La explicación. Si escribes un genérico, escapa el menor: <code>List&lt;String&gt;</code>.</p>" },
    { tipo: "nota", tono: "ojo", titulo: "Ojo", html: "<p>Un aviso.</p>" },
    { tipo: "codigo", titulo: "Ejemplo", codigo: String.raw`int x = 7 / 2;` },
  ],
  probar: {
    titulo: "Pruébalo",
    ayuda: "Qué debería verse en la salida.",
    codigo: String.raw`public class Main {
    public static void main(String[] args) {
        System.out.println("Hola");
    }
}`,
    entrada: null,
  },
  ejercicio: {
    enunciado: "<p>Qué tiene que lograr.</p>",
    pista: "<p>Una ayuda, sin regalar el resultado.</p>",
    codigoInicial: String.raw`public class Main {
    public static void main(String[] args) {
    }
}`,
    solucion: String.raw`public class Main {
    public static void main(String[] args) {
        System.out.println("listo");
    }
}`,
  },
  quiz: [
    {
      pregunta: "¿Cuánto es 7 / 2 entre enteros?",
      opciones: ["3.5", "3", "4", "1"],
      correcta: 1,
      explicacion: "División entera: el decimal se bota.",
    },
  ],
}
```

`codigo`, `codigoInicial` y `solucion` van en `String.raw` para que un `\n` de Java no se convierta en un salto de línea. `entrada`, si el programa usa `Scanner`, es un string normal con saltos de verdad: `"Isi\n20\n"`. `correcta` es el índice de la opción, partiendo en 0.

`tono` de una nota puede ser `ojo` o `chile`. Si omites `entrada`, el cuadro de entrada queda oculto hasta que alguien pulse «Agregar entrada (Scanner)».

Para un módulo nuevo, crea `js/datos/m10.js` con `Curso.modulo({ id, titulo, descripcion, lecciones: [ ... ] })` y agrega el script en las cinco HTML.

## Sitio en línea

El curso publicado está en [https://xamoxor5775.github.io/curso-java/](https://xamoxor5775.github.io/curso-java/).

El repositorio es [https://github.com/xamoxor5775/curso-java](https://github.com/xamoxor5775/curso-java). El mismo contenido está en `main` y en `gh-pages`. GitHub Pages sirve la rama `gh-pages`, carpeta `/` (raíz). Las rutas del sitio son relativas (`css/estilos.css`, `leccion.html`, `js/app.js`), así que funcionan bajo el subpath `/curso-java/`.

## Volver a publicar

Desde un clon de ese repositorio, con `index.html` en la raíz:

```bash
git add -A
git commit -m "Actualiza el curso"
git push origin main
git push origin main:gh-pages
```

El archivo `.nojekyll` tiene que seguir en la raíz para que Pages entregue carpetas y archivos tal cual, sin pasarlos por Jekyll.

Si el sitio no aparece, en el repositorio abre Settings, Pages, y elige la rama `gh-pages` (o `main`) y la carpeta `/` (root). Guarda. También puedes dejar que lo publique la acción `.github/workflows/pages.yml` (Settings, Pages, source: GitHub Actions). La primera vez puede tardar un minuto.

Cualquier otro hosting de archivos estáticos también sirve (Netlify, Cloudflare Pages). No hay build. Quien entra necesita poder descargar CheerpJ la primera vez (red hacia `cjrtnc.leaningtech.com`). El servidor tiene que responder peticiones HTTP Range; GitHub Pages y Netlify lo hacen.

## Compilar las prácticas en la terminal

Con un JDK 17 o superior:

```bash
cd practicas
javac -encoding UTF-8 Practica1_Fundamentos.java
java Practica1_Fundamentos
```

Sin los TODO resueltos, la salida marca `FALTA`. La solución está en `practicas/soluciones/`. Lo mismo para las prácticas 2, 3 y 4, y para `ejercicios/Ejercicios.java`.
