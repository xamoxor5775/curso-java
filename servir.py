#!/usr/bin/env python3
"""Servidor estático con soporte de Range, necesario para el motor Java (CheerpJ).

Uso:
    python3 servir.py
    python3 servir.py 8080

Luego abre http://127.0.0.1:8080
"""

from __future__ import annotations

import os
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class Handler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def end_headers(self) -> None:
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def do_GET(self) -> None:
        if self.headers.get("Range"):
            if self._enviar_rango():
                return
        super().do_GET()

    def _enviar_rango(self) -> bool:
        rango = self.headers.get("Range", "")
        if not rango.startswith("bytes=") or "," in rango:
            return False
        ruta = self.translate_path(self.path.split("?", 1)[0])
        if not os.path.isfile(ruta):
            return False
        tam = os.path.getsize(ruta)
        espec = rango[len("bytes=") :]
        if espec.startswith("-"):
            largo = int(espec[1:] or "0")
            inicio = max(0, tam - largo)
            fin = tam - 1
        else:
            ini_s, _, fin_s = espec.partition("-")
            try:
                inicio = int(ini_s) if ini_s else 0
                fin = int(fin_s) if fin_s else tam - 1
            except ValueError:
                self.send_error(400, "Range inválido")
                return True
        if inicio >= tam or inicio > fin:
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{tam}")
            self.end_headers()
            return True
        fin = min(fin, tam - 1)
        n = fin - inicio + 1
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(ruta))
        self.send_header("Content-Range", f"bytes {inicio}-{fin}/{tam}")
        self.send_header("Content-Length", str(n))
        self.end_headers()
        with open(ruta, "rb") as archivo:
            archivo.seek(inicio)
            restante = n
            while restante:
                bloque = archivo.read(min(65536, restante))
                if not bloque:
                    break
                try:
                    self.wfile.write(bloque)
                except BrokenPipeError:
                    break
                restante -= len(bloque)
        return True


def main() -> None:
    puerto = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    raiz = os.path.dirname(os.path.abspath(__file__))
    os.chdir(raiz)
    servidor = ThreadingHTTPServer(("127.0.0.1", puerto), Handler)
    print(f"Curso Java desde cero: http://127.0.0.1:{puerto}")
    print("Ctrl+C para detener.")
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor detenido.")


if __name__ == "__main__":
    main()
