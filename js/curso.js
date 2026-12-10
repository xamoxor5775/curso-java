/* Registro de módulos y lecciones. Los archivos js/datos/*.js llenan esto. */
var Curso = (function () {
  "use strict";
  var modulos = [];

  function planas() {
    var lista = [];
    modulos.forEach(function (modulo) {
      modulo.lecciones.forEach(function (leccion) {
        lista.push({ modulo: modulo, leccion: leccion });
      });
    });
    return lista;
  }

  return {
    modulos: modulos,
    glosario: [],
    referenciaHTML: "",
    modulo: function (definicion) {
      modulos.push(definicion);
    },
    planas: planas,
    total: function () {
      return planas().length;
    },
    porId: function (id) {
      var lista = planas();
      for (var i = 0; i < lista.length; i++) {
        if (lista[i].leccion.id === id) return { entrada: lista[i], indice: i, lista: lista };
      }
      return null;
    },
  };
})();
