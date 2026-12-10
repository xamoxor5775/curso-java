/* Progreso, tema y modo clase. Todo queda en este navegador. */
var Progreso = (function () {
  "use strict";
  var CLAVE = "java-desde-cero-v1";
  var BORRADOR = "java-desde-cero-borrador:";

  function leer() {
    try {
      var d = JSON.parse(localStorage.getItem(CLAVE) || "{}");
      d.hechas = d.hechas || {};
      d.quizzes = d.quizzes || {};
      return d;
    } catch (e) {
      return { hechas: {}, quizzes: {} };
    }
  }

  function guardar(d) {
    localStorage.setItem(CLAVE, JSON.stringify(d));
  }

  return {
    clave: CLAVE,
    estado: leer,
    hecha: function (id) {
      return !!leer().hechas[id];
    },
    marcar: function (id, valor) {
      var d = leer();
      if (valor === false) delete d.hechas[id];
      else d.hechas[id] = Date.now();
      guardar(d);
    },
    quiz: function (id, ok, total) {
      var d = leer();
      d.quizzes[id] = { ok: ok, total: total };
      if (ok === total) d.hechas[id] = d.hechas[id] || Date.now();
      guardar(d);
    },
    reiniciar: function () {
      var d = leer();
      d.hechas = {};
      d.quizzes = {};
      guardar(d);
    },
    tema: function (valor) {
      var d = leer();
      if (valor === undefined) return d.tema === "oscuro" ? "oscuro" : "claro";
      d.tema = valor;
      guardar(d);
    },
    modoClase: function (valor) {
      var d = leer();
      if (valor === undefined) return !!d.modoClase;
      d.modoClase = !!valor;
      guardar(d);
    },
    borrador: function (id, texto) {
      try {
        if (texto === undefined) return localStorage.getItem(BORRADOR + id);
        if (texto === null) localStorage.removeItem(BORRADOR + id);
        else localStorage.setItem(BORRADOR + id, texto);
      } catch (e) {
        return null;
      }
    },
  };
})();
