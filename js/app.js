/* Páginas del curso. */
(function () {
  "use strict";

  function hoja(html) {
    UI.main().innerHTML = '<article class="hoja">' + html + "</article>";
    return UI.main().querySelector(".hoja");
  }

  var ICONOS_MODULO = [
    '<svg viewBox="0 0 24 24"><path d="M12 3 4 7v10l8 4 8-4V7z"/><path d="m4 7 8 4 8-4M12 11v10"/></svg>',
    '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><path d="M14 17h6"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M5 6h8M5 12h14M5 18h10"/><path d="m15 4 4 2-4 2M19 16l-4 2 4 2"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M8 7h11M8 12h11M8 17h7"/><path d="M4 7h.01M4 12h.01M4 17h.01"/></svg>',
    '<svg viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="11" rx="2"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M4 18 9 8l4 6 3-4 4 8z"/></svg>',
    '<svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="2"/><circle cx="12" cy="7" r="2"/><circle cx="18" cy="12" r="2"/><path d="M8 12h2M14 9l2 2"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M8 6h8v4H8zM8 14h8v4H8z"/><path d="M12 10v4"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M4 19V5M4 19h16"/><path d="m7 14 3-4 3 2 4-6"/></svg>',
  ];

  function anillo() {
    return '<svg class="anillo" viewBox="0 0 44 44" aria-hidden="true"><circle class="fondo" cx="22" cy="22" r="16"/><circle class="valor" data-anillo cx="22" cy="22" r="16"/></svg>';
  }

  function inicio() {
    var n = UI.hechas();
    var total = Curso.total();
    var html =
      '<section class="hero-escenario">' +
      '<div><p class="kicker">Tutorías en vivo · español de Chile</p>' +
      "<h1>Java desde cero, hasta donde ya puedes construir.</h1>" +
      '<p class="resumen">Un recorrido para aprender con Sebastián: del método <code>main</code> a clases, ordenamiento y estructuras de datos. Cada lección tiene explicación, un diagrama, código para ejecutar, un ejercicio y un quiz corto.</p>' +
      '<div class="hero-acciones"><a class="btn primario" href="leccion.html?id=' +
      encodeURIComponent(Curso.planas()[0].leccion.id) +
      '"><span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span><span>Empezar</span></a>' +
      '<a class="btn secundario" href="referencia.html">Referencia rápida</a>' +
      '<button type="button" class="btn fantasma" id="reiniciar">Reiniciar progreso</button></div></div>' +
      '<div class="hero-lado"><div class="panel progreso-hero" data-progreso role="progressbar" aria-valuemin="0" aria-valuenow="' +
      n +
      '" aria-valuemax="' +
      total +
      '" aria-label="Progreso del curso">' +
      anillo() +
      '<div><strong>Tu progreso</strong><p class="progreso-texto"><span>' +
      n +
      " de " +
      total +
      " lecciones</span></p>" +
      '<div class="barra-progreso"><i></i></div><p class="ayuda-progreso">' +
      (n === total && total > 0 ? "Recorriste todas las lecciones." : "El avance queda guardado en este navegador.") +
      "</p></div></div>" +
      '<div class="ventana" aria-hidden="true"><div class="tope"><i></i><i></i><i></i></div><pre><code class="java">public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hola, mundo");\n    }\n}</code></pre></div></div></section>' +
      "<h2>Módulos</h2><div class=\"grilla\">";
    Curso.modulos.forEach(function (modulo, i) {
      var primera = modulo.lecciones[0];
      html +=
        '<a class="tarjeta-modulo" data-modulo-id="' +
        UI.texto(modulo.id) +
        '" href="leccion.html?id=' +
        encodeURIComponent(primera.id) +
        '"><div class="mod-top"><span class="icono-mod">' +
        ICONOS_MODULO[i % ICONOS_MODULO.length] +
        "</span>" +
        anillo() +
        '</div><span class="num">Módulo ' +
        (i + 1) +
        ' · <span class="mod-cuenta">0/' +
        modulo.lecciones.length +
        "</span></span><h3>" +
        UI.texto(modulo.titulo) +
        "</h3><p>" +
        UI.texto(modulo.descripcion) +
        "</p></a>";
    });
    html +=
      "</div><h2>Cómo se usa en clase</h2><div class=\"prosa\"><ul>" +
      "<li>Abre la lección y, si estás compartiendo pantalla, activa <strong>Modo clase</strong>: la letra crece y puedes ocultar el índice.</li>" +
      "<li>Pulsa <strong>Ejecutar</strong> en los ejemplos. La primera vez el navegador prepara Java 21; después es más rápido.</li>" +
      "<li>Si abriste <code>index.html</code> con doble clic y el motor no carga, la página usa un respaldo o te deja copiar el código a OnlineGDB.</li>" +
      "<li>Las notas de los ejemplos usan la escala chilena: se aprueba con 4,0.</li>" +
      "<li>La <a href=\"docente.html\">guía docente</a> junta los ejercicios con su solución. Mejor no la proyectes.</li>" +
      "</ul></div>";
    var root = hoja(html);
    var code = root.querySelector(".ventana code");
    code.innerHTML = Resaltar.java(code.textContent);
    UI.pintarProgreso();
    root.querySelector("#reiniciar").addEventListener("click", function () {
      if (confirm("¿Borrar el progreso y los resultados de los quizzes en este navegador?")) {
        Progreso.reiniciar();
        inicio();
      }
    });
  }

  function leccion() {
    var id = new URLSearchParams(location.search).get("id");
    var hallado = id ? Curso.porId(id) : null;
    if (!hallado) {
      hoja("<h1>No encontré esa lección</h1><p><a href=\"index.html\">Volver al inicio</a></p>");
      return;
    }
    var item = hallado.entrada;
    var l = item.leccion;
    var i = hallado.indice;
    var lista = hallado.lista;
    var prev = i > 0 ? lista[i - 1] : null;
    var next = i < lista.length - 1 ? lista[i + 1] : null;
    var root = hoja(
      '<p class="kicker">Módulo · ' +
        UI.texto(item.modulo.titulo) +
        " · lección " +
        (i + 1) +
        " de " +
        lista.length +
        (l.minutos ? " · " + l.minutos + " min" : "") +
        "</p><h1>" +
        UI.texto(l.titulo) +
        "</h1><p class=\"resumen\">" +
        UI.texto(l.resumen) +
        "</p>"
    );
    UI.bloques(root, l);
    if (l.descarga) {
      root.insertAdjacentHTML(
        "beforeend",
        '<p><a class="btn" href="' +
          UI.texto(l.descarga) +
          '" download>Descargar ' +
          UI.texto(l.descarga.split("/").pop()) +
          "</a>" +
          (l.descargaSolucion
            ? ' <a class="btn" href="' + UI.texto(l.descargaSolucion) + '" download>Descargar solución</a>'
            : "") +
          "</p>"
      );
    }
    if (l.probar) {
      var panel = document.createElement("section");
      panel.className = "panel";
      panel.innerHTML = "<h2>" + UI.texto(l.probar.titulo || "Pruébalo") + "</h2>";
      if (l.probar.ayuda) {
        var p = document.createElement("p");
        p.innerHTML = l.probar.ayuda;
        panel.appendChild(p);
      }
      var holder = document.createElement("div");
      panel.appendChild(holder);
      root.appendChild(panel);
      UI.editor(holder, {
        id: "probar-" + l.id,
        codigo: l.probar.codigo,
        entrada: l.probar.entrada == null ? null : l.probar.entrada,
        archivo: l.probar.archivo || "Main.java",
      });
    }
    UI.ejercicio(root, l);
    UI.quiz(root, l);
    var nav = document.createElement("nav");
    nav.className = "pasos";
    nav.innerHTML =
      (prev
        ? '<a class="btn" href="leccion.html?id=' + encodeURIComponent(prev.leccion.id) + '">← ' + UI.texto(prev.leccion.titulo) + "</a>"
        : '<a class="btn" href="index.html">← Inicio</a>') +
      '<button type="button" class="btn" id="marcar"></button>' +
      (next
        ? '<a class="btn primario" href="leccion.html?id=' + encodeURIComponent(next.leccion.id) + '">' + UI.texto(next.leccion.titulo) + " →</a>"
        : '<a class="btn primario" href="referencia.html">Referencia rápida →</a>');
    root.appendChild(nav);
    var boton = nav.querySelector("#marcar");
    function sync() {
      var hecha = Progreso.hecha(l.id);
      boton.textContent = hecha ? "Marcada como hecha" : "Marcar como hecha";
      boton.setAttribute("aria-pressed", hecha ? "true" : "false");
    }
    sync();
    boton.addEventListener("click", function () {
      Progreso.marcar(l.id, !Progreso.hecha(l.id));
      sync();
      UI.pintarProgreso();
    });
    document.title = l.titulo + " · Java desde cero";
  }

  function glosario() {
    var terminos = Curso.glosario.slice().sort(function (a, b) {
      return a.termino.localeCompare(b.termino, "es");
    });
    var html = '<p class="kicker">Para consultar en clase</p><h1>Glosario</h1><p class="resumen">Las palabras que vamos a usar, en castellano claro.</p><dl class="glosario">';
    terminos.forEach(function (t) {
      html += "<dt>" + UI.texto(t.termino) + "</dt><dd>" + t.definicion + "</dd>";
    });
    html += "</dl>";
    hoja(html);
    document.title = "Glosario · Java desde cero";
  }

  function referencia() {
    hoja(
      '<p class="kicker">Para tener al lado mientras programas</p><h1>Referencia rápida</h1><p class="resumen">Sintaxis de todo el curso, en una página.</p>' +
        Curso.referenciaHTML
    );
    UI.main().querySelectorAll("code.java").forEach(function (code) {
      code.innerHTML = Resaltar.java(code.textContent);
    });
    document.title = "Referencia rápida · Java desde cero";
  }

  function docente() {
    var html =
      '<p class="kicker">Solo para quien facilita</p><h1>Guía docente</h1>' +
      '<div class="aviso"><p>Esta página muestra <strong>pistas y soluciones</strong> de todas las lecciones, más la hoja de ejercicios. Si la proyectas, el curso deja de ser un problema para resolver.</p>' +
      "<p>Para la clase en vivo usa <strong>Modo clase</strong> en la lección: letra más grande, sin revelar la solución hasta que pulses el botón.</p></div>";
    Curso.planas().forEach(function (item, i) {
      var l = item.leccion;
      html +=
        '<section class="panel"><p class="kicker">' +
        UI.texto(item.modulo.titulo) +
        " · " +
        (i + 1) +
        "</p><h2>" +
        UI.texto(l.titulo) +
        "</h2>";
      if (l.ejercicio) {
        html += '<div class="prosa">' + l.ejercicio.enunciado + "</div>";
        if (l.ejercicio.pista) html += "<p><strong>Pista.</strong></p><div class=\"prosa\">" + l.ejercicio.pista + "</div>";
        if (l.ejercicio.solucionHtml) html += '<div class="prosa">' + l.ejercicio.solucionHtml + "</div>";
        if (l.ejercicio.solucion) html += "<pre><code class=\"java\"></code></pre>";
      }
      if (l.quiz && l.quiz.length) {
        html += "<h3>Quiz</h3><ol>";
        l.quiz.forEach(function (q) {
          html += "<li><strong>" + UI.texto(q.pregunta) + "</strong><br>Respuesta: " + UI.texto(q.opciones[q.correcta]);
          if (q.explicacion) html += "<br><span>" + UI.texto(q.explicacion) + "</span>";
          html += "</li>";
        });
        html += "</ol>";
      }
      html += "</section>";
    });
    var root = hoja(html);
    var planos = Curso.planas();
    var pres = root.querySelectorAll("pre code.java");
    var k = 0;
    planos.forEach(function (item) {
      if (item.leccion.ejercicio && item.leccion.ejercicio.solucion) {
        pres[k].textContent = item.leccion.ejercicio.solucion;
        pres[k].innerHTML = Resaltar.java(item.leccion.ejercicio.solucion);
        k++;
      }
    });
    document.title = "Guía docente · Java desde cero";
  }

  document.addEventListener("DOMContentLoaded", function () {
    UI.iniciar();
    var pagina = document.body.dataset.pagina;
    if (pagina === "leccion") leccion();
    else if (pagina === "glosario") glosario();
    else if (pagina === "referencia") referencia();
    else if (pagina === "docente") docente();
    else inicio();
  });
})();
