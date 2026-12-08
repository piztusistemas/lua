---
author: Martín Pardiñas
branch: main
status: in-progress
---
# gnuplot separado de Maxima (web e motor illado)

## Intent
O Maxima da web (port de Gerbershagen) leva gnuplot **unido** a el: `maxima-plot.fas`
enlázase con `libgnuplot.so`, un gnuplot **modificado** (fork, `-DLIBGNUPLOT`) cargado no
mesmo programa. Maxima é GPL e a licenza de gnuplot non é compatible coa GPL (FSF), e
ademais distribuímos un gnuplot modificado. Obxectivo: que gnuplot sexa **outro
programa**, coma no escritorio (Maxima escribe o guión, gnuplot debúxao aparte), sen
perder ningunha gráfica nin cambiar o aspecto. Decisión do usuario (2026-12-08), fronte a
substituír gnuplot por JSXGraph+pgfplots (menos funcións, moito máis traballo).

## Scope
Dentro:
- `libgnuplot.so` → unha peza **nosa** (C mínimo, side module) con `libgnuplot_main`
  que só pasa o guión a JavaScript. Maxima non se recompila.
- gnuplot **oficial sen modificar** (só `configure`), compilado coma programa wasm
  independente con Lua (terminal tikz), nunha instancia propia (memoria e FS propios).
- O worker de Maxima (`web/maxima/lua_maxima_worker.js`) copia os ficheiros que nomea o
  guión ao FS de gnuplot, execútao e copia a saída de volta. Vale para a web e para o
  motor illado do escritorio (mesmo worker).
- Licenzas: o gnuplot que se distribúe queda sen modificar; anotalo.

Fóra: JSXGraph (mellora opcional, á parte); o Maxima/gnuplot do equipo no escritorio
(xa son programas separados); a ligazón ao código fonte e o ficheiro de licenzas de
terceiros (tarefa seguinte, xa acordada).

## Checklist
- [x] T1 Docker e imaxe de compilación dispoñibles — `docker images` lista `lua-maxima-wasm-build`.
- [x] T2 gnuplot oficial compila coma programa wasm con Lua — `gnuplot.wasm` + `gnuplot.js`; un guión `plot sin(x)` con `set term svg` e outro con `set term tikz` producen ficheiro.
- [ ] T3 Peza `libgnuplot.so` propia — Maxima carga `maxima-plot` sen erro e chama a JS.
- [ ] T4 Ponte no worker — `plot2d`, `plot3d`, `implicit_plot`, `contour_plot`, `draw2d`, `draw3d` dan SVG e TikZ (test Go co Maxima integrado ou proba na web).
- [ ] T5 Construción (`compilar.sh`/`make web`) xera os novos ficheiros; xa non se distribúe o gnuplot modificado.
- [ ] T6 Probado na web (Chrome): `plot2d(sin(x),[x,-5,5])` na calculadora e Xerar co PDF.
- [ ] T7 Suites verdes (Go `lua/lua`, `edicion`, vitest); peso da web medido.
- [ ] T8 Licenzas: nota no README web e en `decisions.md`.

## Evidence
- T1: Docker Desktop arrancado; `lua-maxima-wasm-build` presente (emcc 4.0.10).
- T2: `web/maxima/gnuplot-programa.sh` compila gnuplot 6.0.6 oficial (sha256 9d39d849…) con Lua 5.4.7: `gnuplot.wasm` 2,26 MB (o libgnuplot modificado: 4,2 MB). En Node: SVG 11.957 bytes e TikZ (`GNUPLOT 6.0p6 (Lua 5.4; terminal`) correctos; instancia síncrona nova por guión en 2-14 ms; os erros chegan por stderr.
- T3 (feito, sen probar con Maxima): `libgnuplot-ponte.c` → side module de 346 bytes que exporta só `libgnuplot_main` e chama a `self.luaGnuplot`.
- T4 (escrito, sen probar): ponte en `lua_maxima_worker.js` (acumula ordes ata «unset output»; draw: guión en ficheiro; copia ficheiros nomeados e os escritos en cwd e /tmp).
- T5 (escrito): `compilar.sh` paso 3b; distribúe ponte + gnuplot oficial; `gnuplot-lua.sh` borrado da árbore de traballo.
- Incidencia: `compilar.sh` entrou a recompilar Maxima enteiro (30-60 min, tarefa en segundo plano) aínda que non debía; causa por investigar.
- Incidencia: executouse por erro `git rm --cached gnuplot-lua.sh`; desfeito ao momento con `git reset HEAD --`; índice sen nada preparado.

## Next
Os ficheiros novos xa están copiados a man en `dist-web/maxima` (ponte, gnuplot.js/.wasm, tikz.lua 6.0.6, worker). Seguinte: na web (localhost:8080) calcular `plot2d(sin(x),[x,-5,5])`, `plot3d`, `draw2d` e Xerar o PDF (T4/T6); mirar a consola. Despois: agardar o fin da recompilación de Maxima, `make web`, rexenerar `motores_manifesto.json`, suites (T7) e licenzas (T8).
