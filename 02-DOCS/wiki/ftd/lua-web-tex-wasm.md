---
author: Martín Pardiñas
branch: main
status: in-progress
---
# Lúa no navegador: proba de LaTeX en WebAssembly

## Intent

Saber se o PDF de Lúa pode compilarse dentro do navegador, sen servidor que procese nada
(só ficheiros estáticos en piztu.org). Iso decide se paga a pena levar Lúa á web
(camiño 2 da análise do 2026-11-29). É un prototipo descartable, non a versión web.

## Scope

- Dentro: `.tex` reais de Lúa (cronograma e actas; motor `pdflatex` e a plantilla «IES»
  real de `exemplos/`, que usa `lualatex`), compilalos cun motor TeX en WASM nunha páxina
  local, e medir peso de descarga, tempo e paquetes que faltan.
- Fóra: portar Go a WASM, o adaptador de frontend, o Makefile, cambios en `lua/lua` ou `edicion/`.
  O prototipo viviu no scratchpad da sesión; aquí só queda o resultado. O repositorio non cambia.

## Checklist

- [x] Xerar os `.tex` de mostra con imaxes — compilan co TeX Live 2026 local.
- [x] Lista de paquetes que usan — saída de `-recorder`.
- [x] Escoller motor WASM — `texlyre-busytex` 1.4.1 (TeX Live 2026; pdfTeX, XeTeX, LuaHBTeX).
- [x] Compilar no navegador — 4 de 4 PDF, idénticos aos locais.
- [x] Medir descarga e tempo — cifras abaixo.
- [x] Veredicto: o camiño 2 é viable, coa condición dun paquete de datos á medida.

## Evidence

Proba feita o 2026-11-29 en Chrome (macOS), servindo os ficheiros en local.

**Motor escollido.** `texlyre-busytex` 1.4.1, actualizado en outubro de 2026. Licenza **AGPL-3.0**:
se se publica, hai que ofrecer o código fonte da parte web. Descartados: SwiftLaTeX (depende dun
servidor TeX Live propio, mantemento dubidoso) e Siglum (non está en npm).

**Compilación no navegador** (paquete de datos `texlive-extra`):

| Documento | Motor | Resultado | Tempo | Local (Mac) |
|---|---|---|---|---|
| cronograma, plantilla por defecto | pdflatex | OK, 6 páx. | 3,4 s | 2 s |
| actas, plantilla por defecto | pdflatex | OK, 6 páx. | 3,2 s | 2 s |
| cronograma, plantilla IES | lualatex | OK, 6 páx. | 12,7 s | 5 s |
| actas, plantilla IES | lualatex | OK, 6 páx. | 11,7 s | 5 s |

Arranque do motor: 5 s (ficheiros xa no disco local). Os tempos inclúen dúas pasadas (`rerun`).

**Fidelidade.** Mesmo número de páxinas, texto idéntico (`pdftotext`), mesmas letras (`pdffonts`)
e as páxinas 1–2 renderizadas son idénticas píxel a píxel (`magick compare -metric AE` = 0).

**Problemas atopados.**
- O galego de babel (`galician.ldf`, paquete `babel-galician`) **non vén** en ningún paquete de
  datos de BusyTeX. Sen el fallan os catro documentos. Engadido á man como ficheiro adicional, vai.
- pgfplots, circuitikz, titlesec e enumitem só están no paquete `extra`; o `recommended` non chega.
- As rutas de `busytexBasePath` deben ser absolutas: as relativas resólvense desde o *worker*.

**Peso da descarga.**

| Ficheiro | Orixinal | gzip | brotli |
|---|---|---|---|
| `busytex.wasm` (motor) | 31 MB | 12 MB | 9,5 MB |
| `texlive-extra.data` | 326 MB | 250 MB | 225 MB |
| Só o que Lúa le de verdade (311 ficheiros, `-recorder`) | 25,5 MB | 9,4 MB | — |

Co paquete `extra` tal cal, a primeira visita baixaría ~260 MB: non é aceptable para alumnado.
Cun paquete á medida (só o que usa Lúa, máis os paquetes que poden pedir as plantillas: mhchem,
chemfig, unicode-math…) quedaría arredor de 25–40 MB comprimidos. BusyTeX garda os datos na
caché do navegador (IndexedDB), así que só se baixa unha vez.

**Veredicto.** O camiño 2 funciona: Lúa compila no navegador con resultado idéntico.
Condición: facer un paquete de datos propio (ferramenta `texlyre-busytex-build`) con
`babel-galician` dentro. Sen iso, o peso fai inviable a web.

### Fase 2: paquete á medida e ficheiros baixo demanda (2026-11-29, en curso)

- [x] Paquete propio por cartafoles usados (`texlive-lua`): 122 MB en LZ4. Demasiado: `cm-super` ocupa 57 MB.
- [x] Os `.data` de BusyTeX van en bloques LZ4 de 2048 bytes e os `start/end` refírense aos datos
  descomprimidos. Hai que descomprimir e volver comprimir co MiniLZ4 de `busytex.js`. Comprobado:
  `texlive-lua` compila o cronograma no navegador e leva o galego dentro.
- [x] **Ficheiros baixo demanda**: BusyTeX pide `GET <endpoint>/<formato kpathsea>/<nome>` (XHR
  síncrono; un 404 é «non existe»). Pódeo servir un cartafol estático. Paquete base `texlive-infra`
  (configuración, formatos, mapas e ICU): 28,8 MB en LZ4.
- [x] Resultado con `texlive-infra` + remoto: **32 de 38** documentos OK (os 13 pdflatex e 12 de 13
  xelatex, incluída química con mhchem/chemfig, e 7 de 11 lualatex, incluídas as actas IES).
- Trampas atopadas: kpathsea pide letras e Lua **sen extensión** (`cmr10`, `ltluatex`); os módulos Lua con
  punto chegan como `pgfplots.binary` (→ `pgfplots/binary.lua`); mhchem e chemfig non veñen en
  BusyTeX, así que se toman do TeX Live 2026 local; nunca servir `latex-dev`.
- [ ] Pendente: 5 lualatex fallan pedindo letras `3_cmsy10`, `3_cmmi8`… (nome con prefixo de formato
  que pide luaotfload) e `v-xelatex-esforzo` falla sen mensaxe.
- [ ] Pendente: xerar o cartafol estático `tl/` (script `xerar_tl_estatico.py` escrito, sen executar)
  e medir a primeira carga real (bytes transferidos por documento).

As ferramentas están no scratchpad da sesión (`ferramentas/`: `crear_paquete.cjs`,
`extraer_arbore.cjs`, `resolvedor.py`, `servidor_rexistro.py`, `xerar_tl_estatico.py`). É temporal.

## Next

Resolver os nomes `3_<letra>` de LuaLaTeX no resolvedor (quitar o prefixo `3_` e servir o `.tfm`), mirar
`v-xelatex-esforzo`, xerar `tl/` estático e medir a primeira carga.
