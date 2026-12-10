/* Diagramas SVG del curso. Se insertan solos en la lección que corresponde. */
var Diagramas = (function () {
  "use strict";

  function fig(titulo, viewBox, cuerpo) {
    return (
      '<figure class="figura"><figcaption>' +
      titulo +
      '</figcaption><svg viewBox="' +
      viewBox +
      '" role="img"><title>' +
      titulo +
      "</title>" +
      cuerpo +
      "</svg></figure>"
    );
  }

  function caja(x, y, w, h, titulo, sub) {
    var tituloY = sub ? y + Math.min(30, h * 0.42) : y + h / 2 + 6;
    return (
      '<g class="nodo">' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/>' +
      '<text class="titu" x="' + (x + w / 2) + '" y="' + tituloY + '" text-anchor="middle">' + titulo + "</text>" +
      (sub ? '<text class="sub" x="' + (x + w / 2) + '" y="' + (y + h - 16) + '" text-anchor="middle">' + sub + "</text>" : "") +
      "</g>"
    );
  }

  function flecha(x1, y1, x2, y2) {
    return '<line class="flecha" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" marker-end="url(#punta)"/>';
  }

  function defs() {
    return '<defs><marker id="punta" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" class="punta"/></marker></defs>';
  }

  var mapa = {
    "que-es-java": function () {
      return fig(
        "Del archivo que escribes hasta lo que se ejecuta",
        "0 0 860 150",
        defs() +
          caja(16, 36, 140, 78, "Main.java", "tú lo escribes") +
          flecha(156, 75, 188, 75) +
          caja(188, 36, 130, 78, "javac", "compila") +
          flecha(318, 75, 350, 75) +
          caja(350, 36, 150, 78, "Main.class", "bytecode") +
          flecha(500, 75, 532, 75) +
          caja(532, 36, 120, 78, "JVM", "ejecuta") +
          flecha(652, 75, 684, 75) +
          caja(684, 36, 156, 78, "pantalla", "System.out")
      );
    },
    "variables-y-tipos": function () {
      return fig(
        "Cada variable es una caja con nombre, tipo y valor",
        "0 0 760 170",
        caja(20, 28, 220, 112, "nombre", "String") +
          '<text class="valor" x="130" y="108" text-anchor="middle">"Isi"</text>' +
          caja(270, 28, 220, 112, "edad", "int") +
          '<text class="valor" x="380" y="108" text-anchor="middle">20</text>' +
          caja(520, 28, 220, 112, "nota", "double") +
          '<text class="valor" x="630" y="108" text-anchor="middle">5.8</text>'
      );
    },
    "if-else": function () {
      return fig(
        "Un if elige un camino",
        "0 0 640 230",
        defs() +
          '<polygon class="rombo" points="320,16 470,78 320,140 170,78"/>' +
          '<text class="titu" x="320" y="74" text-anchor="middle">nota &gt;= 4.0</text>' +
          '<text class="sub" x="320" y="96" text-anchor="middle">?</text>' +
          flecha(250, 140, 150, 188) +
          flecha(390, 140, 490, 188) +
          '<text class="sub" x="168" y="168">sí</text>' +
          '<text class="sub" x="430" y="168">no</text>' +
          caja(40, 188, 200, 36, "Aprobado", "") +
          caja(400, 188, 200, 36, "Reprobado", "")
      );
    },
    bucles: function () {
      return fig(
        "El for da vueltas mientras la condición sea verdadera",
        "0 0 720 200",
        defs() +
          caja(20, 60, 160, 70, "i = 1", "inicio") +
          flecha(180, 95, 230, 95) +
          '<polygon class="rombo" points="330,30 450,95 330,160 210,95"/>' +
          '<text class="titu" x="330" y="100" text-anchor="middle">i &lt;= 5</text>' +
          flecha(450, 95, 510, 95) +
          caja(510, 60, 180, 70, "imprime i", "cuerpo") +
          '<path class="flecha" d="M600 130 C600 180, 330 190, 330 160" marker-end="url(#punta)"/>' +
          '<text class="sub" x="470" y="186">i++</text>' +
          '<text class="sub" x="468" y="52">sí</text>'
      );
    },
    arreglos: function () {
      return fig(
        "Los índices parten en 0. El último es length − 1",
        "0 0 640 160",
        [55, 70, 42, 68]
          .map(function (n, i) {
            var x = 40 + i * 140;
            return (
              '<rect class="celda" x="' + x + '" y="36" width="110" height="64" rx="10"/>' +
              '<text class="valor" x="' + (x + 55) + '" y="76" text-anchor="middle">' + n + "</text>" +
              '<text class="sub" x="' + (x + 55) + '" y="124" text-anchor="middle">[' + i + "]</text>"
            );
          })
          .join("") +
          '<text class="titu" x="500" y="28" text-anchor="middle">length = 4</text>'
      );
    },
    matrices: function () {
      return fig(
        "Primero la fila, después la columna: m[1][2] es 6",
        "0 0 520 180",
        (function () {
          var nums = [
            [1, 2, 3],
            [4, 5, 6],
          ];
          var s = "";
          for (var f = 0; f < 2; f++) {
            for (var c = 0; c < 3; c++) {
              var x = 90 + c * 90;
              var y = 36 + f * 58;
              var marca = f === 1 && c === 2 ? ' class="celda marca"' : ' class="celda"';
              s += '<rect' + marca + ' x="' + x + '" y="' + y + '" width="74" height="46" rx="8"/>';
              s += '<text class="valor" x="' + (x + 37) + '" y="' + (y + 30) + '" text-anchor="middle">' + nums[f][c] + "</text>";
            }
            s += '<text class="sub" x="70" y="' + (58 + f * 58) + '" text-anchor="end">fila ' + f + "</text>";
          }
          s += '<text class="sub" x="127" y="160" text-anchor="middle">col 0</text>';
          s += '<text class="sub" x="217" y="160" text-anchor="middle">col 1</text>';
          s += '<text class="sub" x="307" y="160" text-anchor="middle">col 2</text>';
          return s;
        })()
      );
    },
    "clases-y-objetos": function () {
      return fig(
        "La clase es el molde. Cada new crea un objeto distinto",
        "0 0 760 190",
        caja(24, 36, 200, 110, "clase Alumno", "nombre, nota, aprobo()") +
          '<text class="sub" x="250" y="100">new</text>' +
          caja(300, 20, 200, 70, "objeto isi", "nota 6.5") +
          caja(300, 108, 200, 70, "objeto mateo", "nota 3.8") +
          '<path class="flecha" d="M224 80 C260 50, 270 50, 300 50" marker-end="url(#punta)"/>' +
          '<path class="flecha" d="M224 100 C260 140, 270 140, 300 140" marker-end="url(#punta)"/>' +
          defs()
      );
    },
    herencia: function () {
      return fig(
        "Perro, Gato y Vaca son un Animal",
        "0 0 720 200",
        defs() +
          caja(250, 16, 220, 64, "Animal", "abstracta") +
          flecha(360, 80, 120, 130) +
          flecha(360, 80, 360, 130) +
          flecha(360, 80, 600, 130) +
          caja(20, 130, 200, 56, "Perro", "Guau") +
          caja(260, 130, 200, 56, "Gato", "Miau") +
          caja(500, 130, 200, 56, "Vaca", "Muuu")
      );
    },
    "lista-simple": function () {
      return fig(
        "La cabeza apunta al primer nodo. El último apunta a null",
        "0 0 760 140",
        defs() +
          '<text class="titu" x="36" y="78">cabeza</text>' +
          flecha(110, 70, 150, 70) +
          caja(150, 36, 110, 68, "5", "sig") +
          flecha(260, 70, 300, 70) +
          caja(300, 36, 110, 68, "10", "sig") +
          flecha(410, 70, 450, 70) +
          caja(450, 36, 110, 68, "30", "sig") +
          flecha(560, 70, 610, 70) +
          '<text class="titu" x="640" y="76">null</text>'
      );
    },
    pila: function () {
      return fig(
        "Pila LIFO: el último en entrar es el primero en salir",
        "0 0 420 240",
        '<rect class="hueco" x="140" y="24" width="140" height="190" rx="16"/>' +
          caja(156, 40, 108, 48, "C", "tope") +
          caja(156, 96, 108, 48, "B", "") +
          caja(156, 152, 108, 48, "A", "") +
          '<text class="sub" x="40" y="70">push</text>' +
          '<text class="sub" x="300" y="70">pop</text>'
      );
    },
    cola: function () {
      return fig(
        "Cola FIFO: se atiende primero a quien llegó primero",
        "0 0 680 150",
        defs() +
          '<text class="sub" x="70" y="28" text-anchor="middle">frente</text>' +
          '<text class="sub" x="530" y="28" text-anchor="middle">fin</text>' +
          caja(20, 48, 160, 70, "Ana", "sale") +
          caja(210, 48, 160, 70, "Beto", "") +
          caja(400, 48, 160, 70, "Caro", "entra") +
          flecha(180, 83, 210, 83) +
          flecha(370, 83, 400, 83)
      );
    },
  };

  return {
    html: function (id) {
      return mapa[id] ? mapa[id]() : "";
    },
  };
})();
