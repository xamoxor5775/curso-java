/* Interfaz compartida: cabecera, índice, editores, quizzes. */
var UI = (function () {
  "use strict";

  function el(html) {
    var n = document.createElement("div");
    n.innerHTML = html.trim();
    return n.firstChild;
  }

  function texto(s) {
    return Resaltar.escapar(s == null ? "" : String(s));
  }

  function ico(nombre) {
    var d = {
      play: '<path d="M8 5.5v13l11-6.5z"/>',
      copy: '<rect x="8" y="8" width="11" height="12" rx="2"/><path d="M6 16V5.5A1.5 1.5 0 0 1 7.5 4H15"/>',
      refresh: '<path d="M20 12a8 8 0 1 1-2.2-5.5"/><path d="M20 4v5h-5"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>',
      moon: '<path d="M20 14.5A7.5 7.5 0 0 1 9.5 4 7 7 0 1 0 20 14.5z"/>',
      present: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
      list: '<path d="M8 7h11M8 12h11M8 17h11"/><path d="M4 7h.01M4 12h.01M4 17h.01"/>',
      menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
      key: '<circle cx="8" cy="14" r="3"/><path d="M11 14h9l-2 2 2 2"/>',
      eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/>',
      check: '<path d="M5 12.5 9.2 17 19 7"/>',
      external: '<path d="M14 5h5v5"/><path d="M19 5 10 14"/><path d="M16 13.5V18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h4.5"/>',
    };
    return '<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24">' + (d[nombre] || "") + "</svg></span>";
  }

  function botonHtml(clases, icono, etiqueta) {
    return ico(icono) + "<span>" + etiqueta + "</span>";
  }

  function hechas() {
    var n = 0;
    Curso.planas().forEach(function (item) {
      if (Progreso.hecha(item.leccion.id)) n++;
    });
    return n;
  }

  function pintarProgreso() {
    var total = Curso.total() || 1;
    var n = hechas();
    var pct = Math.round((n / total) * 100);
    document.querySelectorAll("[data-progreso]").forEach(function (nodo) {
      var barra = nodo.querySelector("i");
      var etiqueta = nodo.querySelector("span");
      if (barra) barra.style.width = pct + "%";
      if (etiqueta) etiqueta.textContent = n + " de " + Curso.total() + " lecciones";
      nodo.setAttribute("aria-valuenow", String(n));
      nodo.setAttribute("aria-valuemax", String(Curso.total()));
    });
    document.querySelectorAll("[data-leccion-id]").forEach(function (a) {
      var id = a.getAttribute("data-leccion-id");
      var tick = a.querySelector(".tick");
      if (tick) tick.textContent = Progreso.hecha(id) ? "✓" : "";
    });
    document.querySelectorAll("[data-anillo]").forEach(function (circulo) {
      var pct = total ? Math.round((n / total) * 100) : 0;
      var card = circulo.closest("[data-modulo-id]");
      if (card) {
        var mod = null;
        Curso.modulos.forEach(function (m) {
          if (m.id === card.getAttribute("data-modulo-id")) mod = m;
        });
        if (mod) {
          var hechasMod = 0;
          mod.lecciones.forEach(function (l) {
            if (Progreso.hecha(l.id)) hechasMod++;
          });
          pct = mod.lecciones.length ? Math.round((hechasMod / mod.lecciones.length) * 100) : 0;
          var etiqueta = card.querySelector(".mod-cuenta");
          if (etiqueta) etiqueta.textContent = hechasMod + "/" + mod.lecciones.length;
        }
      }
      circulo.style.strokeDasharray = "100.5";
      circulo.style.strokeDashoffset = String(100.5 * (1 - pct / 100));
    });
  }

  function indice(activo) {
    var html = '<input class="buscar" type="search" placeholder="Buscar lección" aria-label="Buscar lección">';
    Curso.modulos.forEach(function (modulo) {
      html += '<section class="modulo-nav"><h2>' + texto(modulo.titulo) + "</h2><ol>";
      modulo.lecciones.forEach(function (leccion) {
        var clase = leccion.id === activo ? " activa" : "";
        html +=
          '<li><a class="' +
          clase.trim() +
          '" data-leccion-id="' +
          texto(leccion.id) +
          '" href="leccion.html?id=' +
          encodeURIComponent(leccion.id) +
          '"><span class="tick"></span><span>' +
          texto(leccion.titulo) +
          "</span></a></li>";
      });
      html += "</ol></section>";
    });
    return html;
  }

  function iniciar() {
    var pagina = document.body.dataset.pagina || "";
    var activo = "";
    if (pagina === "leccion") {
      activo = new URLSearchParams(location.search).get("id") || "";
    }
    document.body.insertAdjacentHTML(
      "afterbegin",
      '<a class="saltar" href="#contenido">Saltar al contenido</a>' +
        '<header class="cabecera">' +
        '<button type="button" class="btn fantasma pequeno solo-movil" data-accion="menu" aria-expanded="false">' + botonHtml("", "menu", "Menú") + '</button>' +
        '<a class="marca" href="index.html"><span class="marca-iso" aria-hidden="true">J</span><span><strong>Java desde cero</strong><small>Curso de Sebastián</small></span></a>' +
        '<div class="progreso-mini" data-progreso role="progressbar" aria-valuemin="0" aria-valuenow="0" aria-valuemax="1" aria-label="Progreso del curso"><span>0 lecciones</span><div class="pista-progreso"><i></i></div></div>' +
        '<div class="acciones">' +
        '<button type="button" class="btn fantasma pequeno" data-accion="indice">' + botonHtml("", "list", "Índice") + '</button>' +
        '<button type="button" class="btn fantasma pequeno" data-accion="clase" aria-pressed="false">' + botonHtml("", "present", "Modo clase") + '</button>' +
        '<button type="button" class="btn fantasma pequeno" data-accion="tema">' + botonHtml("", "moon", "Tema oscuro") + '</button>' +
        "</div></header>" +
        '<div class="marco"><button type="button" class="velo" data-accion="cerrar" aria-label="Cerrar menú"></button>' +
        '<nav class="barra-lateral" aria-label="Lecciones">' +
        indice(activo) +
        '<p><a href="glosario.html">Glosario</a> · <a href="referencia.html">Referencia</a><br><a href="docente.html">Guía docente</a></p></nav>' +
        '<main class="contenido" id="contenido"></main></div>'
    );
    if (Progreso.tema() === "oscuro") {
      document.documentElement.classList.add("oscuro");
    }
    if (Progreso.modoClase()) {
      document.documentElement.classList.add("modo-clase");
      document.querySelector('[data-accion="clase"]').setAttribute("aria-pressed", "true");
      document.querySelector('[data-accion="clase"]').innerHTML = botonHtml("", "present", "Salir del modo clase");
    }
    document.querySelector('[data-accion="tema"]').innerHTML = botonHtml(
      "",
      document.documentElement.classList.contains("oscuro") ? "sun" : "moon",
      document.documentElement.classList.contains("oscuro") ? "Tema claro" : "Tema oscuro"
    );
    pintarProgreso();
    var linkActivo = document.querySelector(".modulo-nav a.activa");
    if (linkActivo) linkActivo.scrollIntoView({ block: "nearest" });

    document.querySelector(".buscar").addEventListener("input", function (e) {
      var q = e.target.value.trim().toLocaleLowerCase("es");
      document.querySelectorAll(".modulo-nav li").forEach(function (li) {
        var t = li.textContent.toLocaleLowerCase("es");
        li.hidden = q.length > 0 && t.indexOf(q) === -1;
      });
    });

    document.body.addEventListener("click", function (e) {
      var b = e.target.closest("[data-accion]");
      if (!b) return;
      var accion = b.getAttribute("data-accion");
      if (accion === "menu") {
        var abierta = document.body.classList.toggle("nav-abierta");
        b.setAttribute("aria-expanded", abierta ? "true" : "false");
      } else if (accion === "cerrar") {
        document.body.classList.remove("nav-abierta");
      } else if (accion === "tema") {
        var oscuro = document.documentElement.classList.toggle("oscuro");
        Progreso.tema(oscuro ? "oscuro" : "claro");
        b.innerHTML = botonHtml("", oscuro ? "sun" : "moon", oscuro ? "Tema claro" : "Tema oscuro");
      } else if (accion === "clase") {
        var on = document.documentElement.classList.toggle("modo-clase");
        Progreso.modoClase(on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
        b.innerHTML = botonHtml("", "present", on ? "Salir del modo clase" : "Modo clase");
        document.documentElement.classList.toggle("indice-oculto", on);
      } else if (accion === "indice") {
        document.documentElement.classList.toggle("indice-oculto");
        if (window.matchMedia("(max-width: 860px)").matches) {
          document.body.classList.toggle("nav-abierta");
        }
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") document.body.classList.remove("nav-abierta");
    });
  }

  function main() {
    return document.getElementById("contenido");
  }

  function numeros(textarea, pre) {
    var n = textarea.value.split("\n").length;
    var lineas = [];
    for (var i = 1; i <= n; i++) lineas.push(String(i));
    pre.textContent = lineas.join("\n");
  }

  function copiar(valor, estado) {
    function manual() {
      var ta = document.createElement("textarea");
      ta.value = valor;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        estado.textContent = "Código copiado.";
      } catch (e) {
        estado.textContent = "Selecciona el código y cópialo a mano.";
      }
      ta.remove();
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(valor).then(
        function () { estado.textContent = "Código copiado."; },
        manual
      );
    } else manual();
  }

  function editor(contenedor, opciones) {
    var id = opciones.id;
    var guardado = Progreso.borrador(id);
    var codigo = guardado == null ? opciones.codigo || "" : guardado;
    var conEntrada = opciones.entrada != null;
    var caja = el(
      '<div class="editor">' +
        '<div class="editor-bar"><span>' +
        texto(opciones.archivo || "Main.java") +
        '</span><span><button type="button" class="btn fantasma pequeno" data-rol="restaurar">' + botonHtml("", "refresh", "Restaurar") + '</button> <button type="button" class="btn fantasma pequeno" data-rol="copiar">' + botonHtml("", "copy", "Copiar") + '</button></span></div>' +
        '<div class="editor-cuerpo"><pre class="numeros" aria-hidden="true"></pre>' +
        '<textarea spellcheck="false" aria-label="Código Java"></textarea></div>' +
        '<div class="entrada-box"' +
        (conEntrada ? "" : " hidden") +
        '><label>Entrada del programa <span class="ayuda-entrada">(como si la escribieras en la terminal, un dato por línea)</span></label>' +
        '<textarea class="stdin" aria-label="Entrada del programa"></textarea></div>' +
        '<div class="editor-acciones"><button type="button" class="btn primario" data-rol="ejecutar">' + botonHtml("", "play", "Ejecutar") + '</button>' +
        '<button type="button" class="btn secundario pequeno" data-rol="mostrar-entrada"' +
        (conEntrada ? " hidden" : "") +
        ">" + botonHtml("", "key", "Agregar entrada") + "</button>" +
        '<a class="btn fantasma pequeno" data-rol="externo" href="https://www.onlinegdb.com/online_java_compiler" target="_blank" rel="noopener">' + botonHtml("", "external", "OnlineGDB") + '</a>' +
        '<a class="btn fantasma pequeno" data-rol="externo" href="https://onecompiler.com/java" target="_blank" rel="noopener">' + botonHtml("", "external", "OneCompiler") + "</a></div>" +
        '<p class="estado mensaje-estado" role="status"></p>' +
        '<pre class="salida" aria-label="Salida del programa"><span class="placeholder">La salida aparece aquí.</span></pre></div>'
    );
    contenedor.appendChild(caja);
    var area = caja.querySelector("textarea");
    var nums = caja.querySelector(".numeros");
    var stdin = caja.querySelector(".stdin");
    var estado = caja.querySelector(".mensaje-estado");
    var salida = caja.querySelector(".salida");
    area.value = codigo;
    if (conEntrada) stdin.value = opciones.entrada;
    numeros(area, nums);
    area.addEventListener("input", function () {
      numeros(area, nums);
      Progreso.borrador(id, area.value);
    });
    area.addEventListener("scroll", function () { nums.scrollTop = area.scrollTop; });
    area.addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        e.preventDefault();
        var s = area.selectionStart;
        area.setRangeText("    ", s, area.selectionEnd, "end");
        numeros(area, nums);
      }
    });
    caja.querySelector('[data-rol="restaurar"]').addEventListener("click", function () {
      area.value = opciones.codigo || "";
      Progreso.borrador(id, null);
      numeros(area, nums);
      estado.textContent = "Volviste al código original de la lección.";
    });
    caja.querySelector('[data-rol="copiar"]').addEventListener("click", function () {
      copiar(area.value, estado);
    });
    caja.querySelector('[data-rol="mostrar-entrada"]').addEventListener("click", function () {
      caja.querySelector(".entrada-box").hidden = false;
      this.hidden = true;
    });
    caja.querySelectorAll('[data-rol="externo"]').forEach(function (a) {
      a.addEventListener("click", function () {
        copiar(area.value, estado);
        estado.textContent =
          "Código copiado. Pégalo en el compilador. Si pide que la clase pública se llame Main, cambia solo esa línea.";
      });
    });
    caja.querySelector('[data-rol="ejecutar"]').addEventListener("click", async function () {
      var boton = this;
      boton.disabled = true;
      salida.classList.remove("ok", "mal");
      salida.textContent = "";
      try {
        var resultado = await JavaRunner.ejecutar({
          codigo: area.value,
          entrada: caja.querySelector(".entrada-box").hidden ? "" : stdin.value,
          alEstado: function (msg) { estado.textContent = msg; },
        });
        salida.textContent = resultado.salida || "(el programa no imprimió nada)";
        salida.classList.toggle("ok", !!resultado.ok);
        salida.classList.toggle("mal", !resultado.ok);
        var donde =
          resultado.motor === "cheerpj"
            ? "Java 21 corrió en tu navegador. El código no salió de este computador."
            : resultado.motor === "wandbox"
              ? "Se usó el respaldo Wandbox (OpenJDK 21). El código se envió a wandbox.org."
              : "No se pudo ejecutar aquí.";
        if (resultado.ok) estado.textContent = "Listo. " + donde;
        else if (resultado.motor === "manual") estado.textContent = "Revisa el mensaje de abajo.";
        else estado.textContent = "Hay un error que corregir. " + donde;
      } catch (err) {
        salida.textContent = err && err.message ? err.message : String(err);
        salida.classList.add("mal");
      } finally {
        boton.disabled = false;
      }
    });
  }

  function bloques(destino, leccion) {
    (leccion.bloques || []).forEach(function (b) {
      if (b.tipo === "html") {
        var div = document.createElement("div");
        div.className = "prosa";
        div.innerHTML = b.html;
        destino.appendChild(div);
        if (!destino.querySelector(".figura") && window.Diagramas) {
          var dibujo = Diagramas.html(leccion.id);
          if (dibujo) destino.insertAdjacentHTML("beforeend", dibujo);
        }
      } else if (b.tipo === "nota") {
        destino.insertAdjacentHTML(
          "beforeend",
          '<aside class="nota ' +
            texto(b.tono || "") +
            '"><strong class="titulo">' +
            texto(b.titulo || "Nota") +
            "</strong>" +
            b.html +
            "</aside>"
        );
      } else if (b.tipo === "codigo") {
        var wrap = el(
          '<div class="bloque-codigo"><div class="barra"><span>' +
            texto(b.titulo || "Ejemplo") +
            '</span><button type="button" class="btn fantasma pequeno">' + botonHtml("", "copy", "Copiar") + '</button></div><pre><code class="java"></code></pre></div>'
        );
        wrap.querySelector("code").textContent = b.codigo;
        wrap.querySelector("code").innerHTML = Resaltar.java(b.codigo);
        var estado = el('<p class="estado"></p>');
        wrap.querySelector("button").addEventListener("click", function () {
          copiar(b.codigo, estado);
        });
        destino.appendChild(wrap);
        destino.appendChild(estado);
      }
    });
  }

  function ejercicio(destino, leccion) {
    var ej = leccion.ejercicio;
    if (!ej) return;
    var sec = el('<section class="panel" id="ejercicio"><h2>Ejercicio</h2><div class="prosa"></div></section>');
    sec.querySelector(".prosa").innerHTML = ej.enunciado;
    if (ej.pista) {
      sec.insertAdjacentHTML("beforeend", '<details class="pista"><summary>' + botonHtml("", "key", "Pista") + '</summary><div class="prosa">' + ej.pista + "</div></details>");
    }
    destino.appendChild(sec);
    if (ej.codigoInicial) {
      var holder = document.createElement("div");
      sec.appendChild(holder);
      editor(holder, {
        id: "ej-" + leccion.id,
        codigo: ej.codigoInicial,
        entrada: ej.entrada == null ? null : ej.entrada,
        archivo: ej.archivo || "Main.java",
      });
    }
    if (ej.solucion || ej.solucionHtml) {
      var btn = el('<button type="button" class="btn secundario" aria-expanded="false">' + botonHtml("", "eye", "Ver solución") + "</button>");
      var sol = el('<div class="solucion" hidden></div>');
      if (ej.solucionHtml) {
        var prosa = document.createElement("div");
        prosa.className = "prosa";
        prosa.innerHTML = ej.solucionHtml;
        sol.appendChild(prosa);
      }
      if (ej.solucion) {
        var pre = el("<pre><code></code></pre>");
        pre.querySelector("code").innerHTML = Resaltar.java(ej.solucion);
        sol.appendChild(pre);
      }
      btn.addEventListener("click", function () {
        sol.hidden = !sol.hidden;
        var abierto = !sol.hidden;
        btn.setAttribute("aria-expanded", abierto ? "true" : "false");
        btn.innerHTML = botonHtml("", "eye", abierto ? "Ocultar solución" : "Ver solución");
      });
      sec.appendChild(btn);
      sec.appendChild(sol);
    }
  }

  function quiz(destino, leccion) {
    var preguntas = leccion.quiz || [];
    if (!preguntas.length) return;
    var form = el('<form class="panel" id="quiz"><h2>Quiz corto</h2><p>Elige una alternativa y revisa. Puedes reintentar.</p></form>');
    preguntas.forEach(function (q, i) {
      var field = el('<fieldset class="pregunta"><legend>' + (i + 1) + ". " + texto(q.pregunta) + "</legend></fieldset>");
      q.opciones.forEach(function (op, j) {
        var lab = el(
          '<label class="opcion" data-q="' +
            i +
            '"><input type="radio" name="q' +
            i +
            '" value="' +
            j +
            '"> <span>' +
            texto(op) +
            "</span></label>"
        );
        field.appendChild(lab);
      });
      field.insertAdjacentHTML("beforeend", '<p class="explicacion" data-exp="' + i + '" hidden></p>');
      form.appendChild(field);
    });
    form.insertAdjacentHTML(
      "beforeend",
      '<div class="fila"><button class="btn primario" type="submit">' + botonHtml("", "check", "Revisar respuestas") + '</button><button type="button" class="btn fantasma" data-reintentar>' + botonHtml("", "refresh", "Reintentar") + '</button></div><p class="estado" role="status"></p>'
    );
    destino.appendChild(form);
    var estado = form.querySelector(".estado");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = 0;
      var faltan = false;
      preguntas.forEach(function (q, i) {
        var marcado = form.querySelector('input[name="q' + i + '"]:checked');
        if (!marcado) faltan = true;
        var elegido = marcado ? Number(marcado.value) : -1;
        form.querySelectorAll('[data-q="' + i + '"]').forEach(function (lab, idx) {
          lab.classList.remove("bien", "mal");
          if (idx === q.correcta) lab.classList.add("bien");
          else if (idx === elegido) lab.classList.add("mal");
        });
        if (elegido === q.correcta) ok++;
        var exp = form.querySelector('[data-exp="' + i + '"]');
        exp.hidden = false;
        exp.textContent = q.explicacion || "";
      });
      if (faltan) {
        estado.textContent = "Responde todas las preguntas. Igual te marco las que ya elegiste.";
      }
      Progreso.quiz(leccion.id, ok, preguntas.length);
      estado.textContent =
        "Tienes " +
        ok +
        " de " +
        preguntas.length +
        (ok === preguntas.length ? ". Lección completada." : ". Revisa las marcadas y reintenta si quieres.");
      pintarProgreso();
    });
    form.querySelector("[data-reintentar]").addEventListener("click", function () {
      form.reset();
      form.querySelectorAll(".opcion").forEach(function (lab) { lab.classList.remove("bien", "mal"); });
      form.querySelectorAll(".explicacion").forEach(function (p) { p.hidden = true; p.textContent = ""; });
      estado.textContent = "";
    });
  }

  return {
    iniciar: iniciar,
    main: main,
    pintarProgreso: pintarProgreso,
    editor: editor,
    bloques: bloques,
    ejercicio: ejercicio,
    quiz: quiz,
    hechas: hechas,
    texto: texto,
  };
})();
