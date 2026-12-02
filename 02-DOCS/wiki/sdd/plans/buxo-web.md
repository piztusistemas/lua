---
type: plan
title: Plan — Buxo dentro da Lúa web
description: Buxo coma módulo independente en WebAssembly (buxo.wasm e a súa interface nun marco dentro de Lúa), a mesma API sen rede, conversión con pdf.js e licenzas separadas.
tags: [sdd, plan, web, wasm, buxo]
timestamp: 2026-11-29T00:00:00Z
topic: sdd
slug: buxo-web
status: verified (autopiloto, 2026-11-29)
---

# Plan — Buxo dentro da Lúa web

> Spec: [../specs/buxo-web.md](../specs/buxo-web.md) · Constitution v1.2.1

## 1. Arquitectura

```
páxina de Lúa (lua.wasm)                         marco <iframe> dist-web/buxo/ (buxo.wasm)
 «Fontes de coñecemento»                           interface de Buxo (a mesma do escritorio,
   └─ abrirBuxo (web): rexistra a bóveda,            vite --mode web; o seu botón «Licenza»)
      crea o token e chama                          buxo.wasm (GOOS=js, package main de Buxo)
      luaWeb.abrirBuxo({boveda,materia,id,           ├─ App (o mesmo código ca o escritorio)
                        token, idioma})               ├─ api.Cliente → TransporteFunc ──┐
                                                      └─ ganchos: texto/info/páxinas    │
 luaGo.api(metodo, ruta, cab, corpo) ◀───────────────────── PDF → luaWeb (pdf.js)       │
   └─ api.Servidor.Atender (mesmo mux, tokens) ◀────────────────────────────────────────┘
 globalThis.fs (memfs, gardado en IndexedDB) ◀── o marco usa o mesmo obxecto: mesma bóveda
```

- **Módulo independente**: Buxo compílase á parte (`buxo/Makefile` → `buxo/dist-web/`) e Lúa só o
  copia a `dist-web/buxo/`. O marco descárgase ao abrir Buxo. `lua.wasm` non importa nada de Buxo.
- **A mesma API**: Buxo segue usando `api.Cliente`; na web o seu `http.Client` leva un transporte
  que entrega a petición a Lúa (`parent.luaGo.api`) e Lúa atendea co mesmo `mux` e os mesmos
  tokens (`Servidor.Atender`). Non se abre ningún porto e a clave da IA non sae de Lúa.
- **Mesma bóveda**: o marco é da mesma orixe; antes de arrincar `buxo.wasm` fai
  `globalThis.fs = parent.fs`, así os dous programas len e escriben o mesmo sistema de ficheiros,
  que Lúa garda.
- **Licenzas**: Buxo leva a súa (MIT + avisos) no seu programa e na súa interface; Lúa a súa
  (AGPLv3) en «Sobre Lúa». Na web, os avisos de Buxo din que o conversor markitdown non se usa.

## 2. Go

**`edicion/api`**:
- `func (s *Servidor) Atender(metodo, ruta string, cab http.Header, corpo []byte) (int, http.Header, []byte)`:
  pasa a petición polo `mux` (autenticación incluída) sen rede.
- `type TransporteFunc func(*http.Request) (*http.Response, error)` (`http.RoundTripper`).
- Test: un cliente con `TransporteFunc` que chama a `Atender` fai `Facer` contra un servidor sen
  arrincar; token incorrecto → 401.

**`buxo`** (segue sendo `package main`):
- `app.go` → `app.go` (común, sen Wails: estado, cola, construír, parar, licenza, URL) +
  `app_escritorio.go` (`!js`: eventos de Wails, ServiceStartup/Shutdown, diálogo) +
  `app_web.go` (`js`: eventos ao marco, ficheiros escollidos no navegador).
- `main.go` → `!js`; `main_web.go` (`js`): le os argumentos que pasa Lúa, crea o cliente da API
  co transporte web, define os ganchos e expón `buxoGo.chamar` con `edicion/ponte`.
- Ganchos (variables de Buxo, nil no escritorio):
  - `conversorPDF func(pdf string) (string, error)` → `ConverterPDFs` úsao en vez do sidecar;
  - `infoPDF func(pdf string) (paxinas, figuras int)` → `paxinasPDF`/`figurasPDF`;
  - `renderizarPDF` usa `plataforma.PaxinasPDF` se está (PNG a disco, o resto igual).
- `formatos.go`: na web (`ofimaticaDispoñible == false`) un Word/PowerPoint/Excel/HTML/EPUB non
  entra; o seu erro di que se converta a PDF.
- Descargas (`descarga.go`, `procurar.go`): o erro de rede do navegador tradúcese a «este sitio
  non deixa descargar desde o navegador: descárgao e súbeo».
- Tests (`go test`, escritorio): ganchos de conversión e info, rexeitamento de ofimática sen
  conversor, mensaxe de descarga bloqueada.

**`lua/lua`**:
- `servidorAPI` (web): sen `Iniciar`; o cliente interno usa `TransporteFunc` sobre `Atender`.
- `abrirBuxo` (web): sen comprobar módulo instalado nin `exec`; rexistra a bóveda, crea o token e
  chama `luaWeb.abrirBuxo(args)`.
- `luaGo.api(metodo, ruta, cabJSON, corpo)` → Promise `{estado, cab, corpo}`.
- Opcións: na web a sección de Buxo non ofrece descargar nin actualizar (vén con Lúa).

## 3. JavaScript

- `edicion/web/estatico/wails-web.js` (sincronizado a `lua` e `buxo`): o común do substituto de
  `@wailsio/runtime` (CancellablePromise, Call, Events) e `idsDosBindings`; o `runtime.js` de Lúa
  pasa a usalo. Sen copiar: `cmd/sincronizarweb` e o test de manifesto de cada app.
- `lua/lua/frontend/src/plataforma/web/`: `luaWeb.abrirBuxo` (marco a pantalla completa con pechar,
  dentro da páxina), `luaWeb.textoPDF` e `luaWeb.infoPDF` (pdf.js: texto por liñas; páxinas e
  imaxes), `luaGo.api`.
- `buxo/frontend`: modo web de Vite (alias de `@wailsio/runtime` ao runtime web de Buxo, ids dos
  seus bindings); `arranque-web.js` (fs do pai, wasm_exec, argumentos); escoller ficheiros con
  `<input type=file>` → `/subidos/` → `EngadirLocais`.

## 4. Construción
- `buxo/Makefile`: `make web` → `buxo/dist-web/` (index.html, assets, buxo.wasm, wasm_exec.js).
- `lua/lua/Makefile`: `make web` chama a `make -C ../../buxo web` e copia `buxo/dist-web/` a
  `dist-web/buxo/`.

## 5. Riscos
| Risco | Mitigación |
|---|---|
| Dous programas Go wasm no mesmo `fs` | un só escritor por ficheiro (Buxo escribe a bóveda; Lúa lea); proba con construír e o asistente |
| Texto de pdf.js peor ca markitdown (columnas, táboas) | aceptado na spec; fórmulas e escaneados pola IA |
| CORS da IA | xa é o límite da Lúa web; Buxo usa a IA de Lúa |
| Tamaño de buxo.wasm | descárgase só ao abrir Buxo; medilo |

## 6. Tarefas
| # | Tarefa | Done-check | Depende | Spec |
|---|---|---|---|---|
| T1 | `edicion/api`: `Atender` + `TransporteFunc` | `go test ./api/` | — | G6 |
| T2 | Buxo: partir `app.go`/`main.go` (`!js`/`js`), ganchos de PDF, ofimática e descargas na web | `go test` en buxo; `GOOS=js go build` en buxo | T1 | AC2-6, 12 |
| T3 | JS común (`wails-web.js`) en `edicion/web/estatico` e Lúa usándoo | `npm test` lua; test de manifesto | — | G6 |
| T4 | Buxo frontend en modo web + arranque no marco + `buxo/Makefile web` | `make web` en buxo | T2, T3 | AC1, 11 |
| T5 | Lúa web: API sen porto, `abrirBuxo` web, `luaGo.api`, `textoPDF`/`infoPDF`, Makefile | `go test`, `npm test`, `make web` | T1, T4 | AC1, 8, 12 |
| T6 | Claves i18n (Lúa e Buxo, 4 idiomas), README web, decisions | tests i18n | T5 | AC10 |
| T7 | Proba no navegador: AC1-AC12 | verificación escrita | todo | todos |
