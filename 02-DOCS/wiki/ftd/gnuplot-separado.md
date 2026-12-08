---
author: Martín Pardiñas
branch: main
status: done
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
- [x] T3 Peza `libgnuplot.so` propia — Maxima carga `maxima-plot` sen erro e chama a JS.
- [x] T4 Ponte no worker — `plot2d`, `plot3d`, `implicit_plot`, `contour_plot`, `draw2d`, `draw3d` dan SVG e TikZ (test Go co Maxima integrado ou proba na web).
- [x] T5 Construción (`compilar.sh`/`make web`) xera os novos ficheiros; xa non se distribúe o gnuplot modificado.
- [x] T6 Probado na web (Chrome): `plot2d(sin(x),[x,-5,5])` na calculadora e Xerar co PDF.
- [x] T7 Suites verdes (Go `lua/lua`, `edicion`, vitest); peso da web medido.
- [x] T8 Licenzas: nota no README web e en `decisions.md`.

## Evidence
- T1: Docker Desktop arrancado; `lua-maxima-wasm-build` presente (emcc 4.0.10).
- T2: `web/maxima/gnuplot-programa.sh` compila gnuplot 6.0.6 oficial (sha256 9d39d849…) con Lua 5.4.7: `gnuplot.wasm` 2,26 MB (o libgnuplot modificado: 4,2 MB). En Node: SVG 11.957 bytes e TikZ (`GNUPLOT 6.0p6 (Lua 5.4; terminal`) correctos; instancia síncrona nova por guión en 2-14 ms; os erros chegan por stderr.
- T3 (feito, sen probar con Maxima): `libgnuplot-ponte.c` → side module de 346 bytes que exporta só `libgnuplot_main` e chama a `self.luaGnuplot`.
- T4 (escrito, sen probar): ponte en `lua_maxima_worker.js` (acumula ordes ata «unset output»; draw: guión en ficheiro; copia ficheiros nomeados e os escritos en cwd e /tmp).
- T5 (escrito): `compilar.sh` paso 3b; distribúe ponte + gnuplot oficial; `gnuplot-lua.sh` borrado da árbore de traballo.
- Incidencia: `compilar.sh` entrou a recompilar Maxima enteiro (30-60 min, tarefa en segundo plano) aínda que non debía; causa por investigar.
- Incidencia: executouse por erro `git rm --cached gnuplot-lua.sh`; desfeito ao momento con `git reset HEAD --`; índice sen nada preparado.

- T3: Maxima carga a ponte e chama a `self.luaGnuplot` (rexistro temporal na consola: 2 chamadas por gráfica, o guión e logo «unset output»).
- T4: na web, co gnuplot oficial: `plot2d` (unha e dúas curvas), paramétrica, discreta, `contour_plot`, `draw2d`, `draw3d` e `implicit_plot` (este co `load(implicit_plot)` antes, coma sempre) dan SVG. Arranxos: executar só cando a chamada é exactamente «unset output» (o guión tamén o leva ao principio) e engadir «unset output» ao final do guión para baleirar o búfer.
- T4 `plot3d`: gnuplot remata ben (estado 0) e escribe `/tmp/lua_img_2.svg`, pero Lúa non o recibe. **Coa `libgnuplot.so` vella do port falla igual** (probado volvendo poñela: o mesmo erro tras 20 s). Non é desta mudanza: aberto á parte. O SVG de plot3d é grande (~385 KB) e Lúa le o ficheiro pola saída de Maxima (`lua-ler-ficheiro`); sospeita nesa lectura. Despois do fallo a sesión pecha («session is closed»).
- T5: `make web` OK; `dist-web/maxima` leva a ponte (346 B), `gnuplot.js`, `gnuplot.wasm` e `gnuplot-lua/`; `motores_manifesto.json` rexenerado (2340 ficheiros, versión f35bb91ce737). `compilar.sh` xa non recompilaría Maxima (maxima.wasm e commit fixado presentes); a causa da recompilación da primeira vez non se atopou.
- T5 caché: o worker de Maxima cárgase agora con `?v=<hash>` (worker + ponte + ORIXE do port; `MAXIMA_V` no Makefile). Comprobado: a web pide `lua_maxima_worker.js?v=78f902ef98`.
- T6: Chrome, proxecto «proba Calculadora», Folla 2: `plot2d(sin(x),[x,-5,5])` debuxa (recarga normal, sen forzar caché). Xerar co PDF TikZ comprobado antes, co mesmo worker.
- T7: Go `lua/lua` ok (178 s), `edicion` 18 paquetes ok, vitest 866 ok. Peso: `gnuplot.wasm.br` 744 KB; xa non vai o libgnuplot modificado (3,9 MB sen comprimir).
- T8: `web/README.md` (construción e licenzas) e `sdd/decisions.md`.
- Revisión (`rsc risk` tier 1, revisor de corrección de contexto novo): 5 achados, ningún bloqueante. Arranxados 4: (1) unha excepción na ponte xa non atravesa Maxima (try/catch, devolve 1 e avisa); (2) se gnuplot falla non se trae a imaxe a medias; (3) un guión novo («reset») ou un `draw` baleiran ordes que quedasen dunha gráfica sen pechar; (4) gnuplot.js e gnuplot.wasm entran no hash `?v=` e o worker pídeos con el. Non arranxado, intencionado: `xy2(z)` lese coma función (igual ca `ab2(x)`).
- Despois dos arranxos (web, `?v=1d5ef16d8a`): `plot2d` (1 e 2 curvas), paramétrica, discreta, `implicit_plot`, `contour_plot`, `draw2d`, `draw3d` dan SVG; `plot2d` cun `set bogus` dá erro claro e **a sesión segue viva** (as seguintes debuxan).

- T4 `plot3d` (fallo anterior a esta mudanza, arranxado): `edicion/cas/process.go` `readUntil` buscaba o marcador en todo o lido despois de cada byte (cadrático). O SVG dun plot3d (~520 KB) lese pola saída de Maxima na web e pasaba dos 20 s de `tempoMaxima`: Lúa mataba a sesión («session is closed» despois). Medido en Go nativo: 200 KB en 219 ms → 0,76 ms co arranxo (`HasSuffix`). Proba nova `TestReadUntilLinealEnSaidasGrandes` (2 MB < 2 s): falla co código vello (21,6 s) e pasa co novo (0,01 s). Na web: `plot3d(x*y,…)` 0,9 s e `plot3d(sin(sqrt(x^2+y^2)),…)` 0,6 s, SVG correcto (captura revisada); `edicion` e `lua/lua` en verde.

## Next
Feito. Á parte: a ligazón ao código fonte e o ficheiro de licenzas de terceiros (acordado). Sen commit ata que o usuario o pida.
