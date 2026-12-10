/* Resaltado de Java sin dependencias, para que funcione al abrir el archivo. */
var Resaltar = (function () {
  "use strict";
  var PALABRAS =
    "abstract|assert|boolean|break|byte|case|catch|char|class|continue|default|do|double|else|enum|extends|final|finally|float|for|if|implements|import|instanceof|int|interface|long|new|null|package|private|protected|public|return|short|static|super|switch|this|throw|throws|try|void|while|true|false|var";
  var RE = new RegExp(
    "\\/\\/[^\n]*|\\/\\*[\\s\\S]*?\\*\\/|\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])'|@[A-Za-z_]\\w*|\\b(?:" +
      PALABRAS +
      ")\\b|\\b\\d[\\d_]*(?:\\.[\\d_]+)?\\b",
    "g"
  );

  function escapar(texto) {
    return String(texto)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function java(codigo) {
    var src = String(codigo);
    var html = "";
    var ultimo = 0;
    var m;
    RE.lastIndex = 0;
    while ((m = RE.exec(src))) {
      html += escapar(src.slice(ultimo, m.index));
      var token = m[0];
      var clase = "kw";
      if (token.charAt(0) === "/" ) clase = "com";
      else if (token.charAt(0) === '"' || token.charAt(0) === "'") clase = "str";
      else if (token.charAt(0) === "@") clase = "ann";
      else if (token.charAt(0) >= "0" && token.charAt(0) <= "9") clase = "num";
      html += '<span class="' + clase + '">' + escapar(token) + "</span>";
      ultimo = m.index + token.length;
    }
    html += escapar(src.slice(ultimo));
    return html;
  }

  return { java: java, escapar: escapar };
})();
