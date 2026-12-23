---
type: article
title: Facer módulos para Lúa
description: Guía para quen queira estender Lúa cun módulo web que usa a súa API (formularios, datos, documentos propios, cálculo, PDF, paquetes), con modo proba e motor illado.
tags: [modulos, api, formularios, web]
timestamp: 2026-12-08T00:00:00Z
topic: modulos
---

# Facer módulos para Lúa

Un **módulo** é unha ferramenta que fai calquera persoa para Lúa (un construtor
de formularios, un conversor BC3, unha ferramenta doutro oficio) sen tocar o
código de Lúa. Funciona igual no escritorio e en piztu.org/lua.

## Que é un módulo

Un **só ficheiro HTML** con:

1. a súa **ficha**, nun bloque `script` de tipo `application/json` con
   `id="piztu-modulo"`:
   ```json
   {"id": "o_meu_modulo", "nome": "O meu módulo", "version": "1.0.0",
    "autor": "…", "licenza": "MIT", "descricion": "…",
    "permisos": ["formularios.ler"]}
   ```
   `id`: minúsculas, díxitos e `_`. Pide só os permisos que necesites.
2. unha copia de [`piztu-modulo.js`](../../lua/lua/frontend/src/modulos/piztu-modulo.js)
   nun bloque `script` (o módulo corre sen rede: todo vai dentro do ficheiro).
3. o teu código:
   ```js
   const lua = await PiztuModulo.conectar()
   const formularios = await lua.formularios.listar()
   ```

Exemplo completo: [`modulos_exemplo/explorador-formularios.html`](../../lua/lua/modulos_exemplo/explorador-formularios.html).

## Seguridade: que pode e que non pode facer

- Corre nun **marco illado** (`sandbox` sen `allow-same-origin`): non ve Lúa, nin
  os seus ficheiros, nin o almacenamento do navegador, e non pode navegar fóra.
- Só fala con Lúa por unha **canle privada** e só pode pedir rutas da API. O
  token gárdao Lúa: o módulo nunca o ve.
- O usuario **concede os permisos** ao abrilo a primeira vez (Módulos →
  Permisos para cambialos). Se unha versión nova pide máis, volve preguntar.
- Os **datos reais** (formularios en produción) piden `datos.produccion`, que
  vén desmarcado por defecto.
- **Sen rede.** O marco leva unha política (CSP) que non deixa saír nada: nin
  `fetch`, nin imaxes de fóra, nin formularios, nin WebRTC. Todo o que use o
  módulo (código, estilos, fontes, imaxes) vai **dentro do HTML**.
- **Motor illado.** Un módulo que non é de Lúa calcula sempre con Maxima e
  Python **wasm**, sen acceso ao equipo, tamén no escritorio. O mesmo un
  proxecto que vén doutra instalación, ata que o usuario prema «Confiar».

## Permisos

| Permiso | Que permite |
|---|---|
| `formularios.ler` | ver os formularios, validalos, calcular e avaliar as tubaxes |
| `formularios.escribir` | crear e cambiar formularios |
| `datos.ler` / `datos.escribir` | os datos dos documentos en deseño |
| `datos.produccion` | os datos reais (formularios en produción) |
| `informes.xerar` | o documento dun informe en Markdown ou LaTeX |
| `paquetes.sacar` | facer un `.lua` dos proxectos |
| `calculo` | calcular con Maxima e Python (no motor illado se o módulo non é de Lúa) |
| `informes.pdf` | facer un PDF con LaTeX (na web; no escritorio só os módulos de Lúa, ver abaixo) |

## A API (`/v1`)

| Chamada (`lua.…`) | Ruta | Permiso |
|---|---|---|
| `formularios.catalogo()` | `GET /formularios/catalogo` | ningún |
| `formularios.listar()` / `ler(id)` | `GET /formularios[/{id}]` | `formularios.ler` |
| `formularios.gardar(f)` | `PUT /formularios/{id}` | `formularios.escribir` |
| `formularios.validar(f)` | `POST /formularios/validar` | `formularios.ler` |
| `formularios.calcular(pedido)` | `POST /formularios/calcular` | `formularios.ler` |
| `formularios.avaliar(pedido)` | `POST /formularios/avaliar` | `formularios.ler` |
| `formularios.xerar(pedido, 'md'|'tex')` | `POST /formularios/xerar` | `informes.xerar` |
| `proxectos.listar()` | `GET /proxectos` | `formularios.ler` |
| `datos.abrir(p, f)` → `doc.gardar()` | `GET …/datos/{f}` e `POST …/datos/{f}/cambios` | `datos.*` |
| `datos.ler(p, f)` / `escribir(p, f, d, revision?)` | `GET/PUT /proxectos/{p}/datos/{f}` | `datos.*` |
| `paquetes.sacar(proxectos, conDatos)` | `POST /paquetes` | `paquetes.sacar` |
| `calculo.avaliar(folla)` | `POST /calculo/avaliar` | `calculo` |
| `calculo.cancelar()` | `POST /calculo/cancelar` | `calculo` |
| `informes.pdf({latex, titulo})` | `POST /informes/pdf` | `informes.pdf` |
| `documento.ler()` / `gardar(doc, motivo)` | `GET/PUT /documento` (atendeo Lúa, non a API) | ningún: só o seu documento |

Un `pedido` é `{formulario, datos: {valores}, informe}`. O **catálogo** di que
tipos de campo, nodos, funcións das fórmulas e capacidades ten o Lúa onde
corre: un módulo léao en vez de supoñelo. Un erro chega coma `Error` coa
mensaxe de Lúa e `estado` (403 = falta un permiso).

`/formularios` traballa onde traballa o usuario: o proxecto aberto ou, sen
proxecto, a biblioteca.

## A forma exacta dos datos

`GET /formularios/{id}` devolve o esquema. `PUT /formularios/{id}` acepta o
mesmo e devolve o que quedou gardado (con ids completados e `capacidades`):

```json
{"id": "inventario", "nome": "Inventario", "modo": "deseno",
 "campos": [
   {"id": "aula", "tipo": "texto", "etiqueta": "Aula"},
   {"id": "material", "tipo": "taboa", "etiqueta": "Material", "columnas": [
     {"id": "nome", "tipo": "texto", "etiqueta": "Nome"},
     {"id": "estado", "tipo": "escolla", "etiqueta": "Estado", "opcions": ["Ben", "Roto"]},
     {"id": "uds", "tipo": "numero", "etiqueta": "Uds"},
     {"id": "prezo", "tipo": "numero", "etiqueta": "Prezo"},
     {"id": "importe", "tipo": "numero", "etiqueta": "Importe", "formula": "uds*prezo"}]},
   {"id": "total", "tipo": "numero", "etiqueta": "Total", "formula": "suma(material.importe)"}],
 "capacidades": ["formulas"]}
```

`GET /proxectos/{p}/datos/{f}` devolve o que se escribiu, **sen** o calculado:

```json
{"formulario": "inventario", "contexto": {},
 "valores": {"aula": "12", "material": [{"nome": "Lupa", "estado": "Ben", "uds": "3", "prezo": "12,5"}]},
 "revision": "e33cc8cd893a94b3"}
```

- Un número é o **texto** que se escribiu (`"12,5"`). Unha data, `"2026-12-23"`. Un si/non, `true` ou `false`. Unha táboa, unha lista de filas; unha subtáboa, unha lista dentro da fila.
- Unha opción gárdase co texto de `opcions`, tamén se o formulario está traducido.
- Sen datos aínda, `valores` é `{}`.
- `contexto`, `xeracion` e `senReferencias` son do editor de Lúa: consérvaos.

`PUT /proxectos/{p}/datos/{f}` acepta esa mesma forma e substitúeo **todo**: o
que non mandes, pérdese. Con `?revision=` só garda se ninguén os cambiou.

`POST /proxectos/{p}/datos/{f}/cambios` garda **só o que cambia**. Os cambios
fanse en orde, todos ou ningún:

```json
{"revision": "e33cc8cd893a94b3", "cambios": [
  {"ruta": ["material", 0, "uds"], "valor": "4"},
  {"ruta": ["material", 1], "inserir": {"nome": "Imán", "uds": "2"}},
  {"ruta": ["material", 0], "quitar": true}]}
```

Devolve `{"revision": "7b1a22640d7aa2aa"}`: é a que vai no gardado seguinte. Se
os datos cambiaron noutro sitio, responde **409** e non escribe nada.

`POST /formularios/calcular` recibe o esquema e os datos, e devolve os valores
co calculado. Os números calculados son números; un que non se pode calcular
non vai. Non garda nada:

```json
{"formulario": {"id": "inventario", "…": "…"}, "datos": {"valores": {"material": [{"uds": "3", "prezo": "12,5"}]}}}
```
```json
{"valores": {"material": [{"uds": "3", "prezo": "12,5", "importe": 37.5}], "total": 37.5}, "avisos": null}
```

## Gardar sen perder nada

O xeito máis simple: Lúa calcula as diferenzas e leva a revisión.

```js
const doc = await lua.datos.abrir(proxecto, formulario)
doc.datos.valores.aula = '14'
try { await doc.gardar() } catch (e) {
  if (e.estado === 409) await doc.recargar()   // cambiaron noutro sitio: volve pintar
}
lua.on('gardar', () => doc.gardar())           // Lúa vai pechar o módulo
```

Ao pechar o módulo, Lúa manda o aviso `gardar` (e despois `pechar`) e **agarda
ata 5 segundos** a que remate o que devolvan as túas escoitas e o que xa se
estea a gardar. Se falla ou non responde, pregunta antes de pechar. Se gardas
con retardo mentres se escribe, garda aí o que quede. Nun módulo con documento,
Lúa tamén manda `gardar` antes de cambiar de proxecto ou de trasladar.

## O kit: versión 3

`piztu-modulo.js` vai pola **versión 3** (gardado confirmado e `datos.abrir`).
Ao conectar, `lua.info` di `{version, idioma, permisos, documento}`. Un módulo
feito coa versión 1 ou 2 segue funcionando sen cambios: ao pechalo, Lúa dálle
1,2 segundos para que garde e agarda polo que estea a escribir. As versións
publicadas están en `frontend/src/modulos/publicadas/`.

## Un documento propio no proxecto

Se a ficha leva `"documento": {}`, o módulo é unha **ferramenta** máis da
columna de Lúa: ten **o seu documento** en cada proxecto, igual que a
calculadora ou o cronograma.

```js
const lua = await PiztuModulo.conectar()
lua.documento.on((doc) => pintar(doc))        // ao abrir, desfacer e refacer
await lua.documento.gardar(doc)               // cada cambio = un paso de desfacer
await lua.documento.gardar(doc, 'texto')      // tecleo seguido = un só paso
```

- O documento é un **obxecto JSON** (ata 8 MB). Lúa gárdao no proxecto, fai
  **Desfacer/Refacer** e lévao ao **trasladar** (`.lua` ou `.json`).
- O módulo **non ve** outros documentos nin outros proxectos: só o seu.
- Con `"documento": {"imprimir": "caderno"}`, **Xerar** imprime o documento
  coma un caderno: `{follas: [{nome, linas: [{tipo, entrada, …}]}]}`, coma a
  calculadora. Se o módulo non é de Lúa, Go **recalcula no motor illado** antes
  de imprimir: o PDF nunca leva o que diga o módulo sen comprobar.

## Servizos: calcular e facer PDF

```js
const r = await lua.calculo.avaliar({ linas: [{ tipo: 'maxima', entrada: 'diff(x^3, x)' }] })
await lua.calculo.cancelar()                 // para un cálculo longo
const { pdf, avisos } = await lua.informes.pdf({ latex: '\\section{Ola} $x^2$', titulo: 'Ola' })  // pdf en base64
```

- `calculo.avaliar` recibe **unha folla** (as liñas Maxima, Python ou texto) e
  devolve cada liña co seu resultado en TeX, a gráfica (SVG) ou o erro. Cada
  chamada empeza nunha sesión limpa.
- `informes.pdf` compila un corpo LaTeX coa plantilla de Lúa. **No escritorio**,
  un módulo que non é de Lúa recibe **501**: TeX Live le ficheiros do equipo
  (rutas absolutas e `..`) e non se pode illar. Na web compila sempre
  (BusyTeX corre no navegador, sen acceso a nada).

## O editor dun formulario

Un formulario pode declarar o módulo co que se edita:

```json
{"id": "inventario", "nome": "Inventario", "moduloEditor": "editor_inventario",
 "capacidades": ["modulo_editor"], "campos": ["…"]}
```

- **Escollelo:** deseñador → pestana **Formulario** → «Editor propio». A sección
  só sae se hai algún módulo instalado sen documento propio.
- **Abrilo:** o formulario amosa **Abrir no editor**. Lúa garda o que haxa en
  pantalla, pregunta os permisos se aínda non se decidiron, abre o módulo e, ao
  pechalo, volve ler os datos.
- **Que documento:** o módulo recibe `lua.info.abrir`, que é `null` se se abriu
  desde a xanela Módulos:

```js
const lua = await PiztuModulo.conectar()
// {proxecto: {id: "aula-12", nome: "Aula 12"}, formulario: "inventario"}
const a = lua.info.abrir
const doc = a && await lua.datos.abrir(a.proxecto.id, a.formulario)
```

- **Un módulo antigo**, que non mira `abrir`, tamén vale: en `GET /proxectos` o
  proxecto aberto leva `"activo": true`.
- **Se o módulo non está instalado,** o formulario úsase coma sempre e o botón
  ofrece engadilo.
- O módulo segue **illado** e cos permisos que lle dea quen o usa. Declaralo nun
  formulario non lle concede nada.

## Viaxar co proxecto

Un `.lua` leva dentro os módulos que usan os seus proxectos: os que teñen
documento propio e os que son editores dalgún formulario (tamén se o formulario
vai só). Ao metelo noutra Lúa, o usuario ve cada módulo co seu estado (novo,
versión nova, igual, de Lúa) e os permisos que pide, e **escolle** cales
instalar. Tamén ao actualizar un formulario que xa tiña. Se o módulo pide
`datos.produccion`, os seus permisos pregúntanse ao abrilo por primeira vez.
Os **módulos de Lúa** (a calculadora) non viaxan: cada Lúa trae os seus, e un
`.lua` non pode substituílos.

**Onde vai no ficheiro.** O `.lua` é un zip:

```
manifest.json
proxectos/<id>/…                 proxecto.json, formularios/*.json, datos/*.json
formularios/<id>.json            formularios soltos da biblioteca
modulos/<id do módulo>.html      un HTML por módulo, ata 8 MB
```

`manifest.json` ten que nomear cada módulo; un HTML que non estea nesta lista
ignórase:

```json
{"formato": "lua-paquete", "version": 1,
 "capacidades": ["formulas", "modulo_editor"],
 "modulos": [{"id": "editor_inventario", "nome": "Editor de inventario", "version": "1.2.0"}]}
```

O `id` ten que ser o mesmo en tres sitios: o nome do ficheiro, o manifesto e a
ficha `piztu-modulo` do HTML. Se non coincide, Lúa avisa e non ofrece instalalo.
Nun documento `.json` solto, o HTML vai no campo `modulo`.

## Instalar e probar

Lúa → columna esquerda → **Módulos** → «Engadir módulo…» → o teu `.html`.
Para publicar unha versión nova, sube a mesma `id` cunha `version` maior.

**Modo proba** (para quen fai módulos): Módulos → «Probar un ficheiro…».

- O módulo corre **sen instalarse**: non sae na lista e non se garda nada.
- Decides os permisos coma sempre. O módulo calcula sempre no **motor
  illado**, aínda que a súa ficha use o `id` dun módulo de Lúa.
- **Recargar** le outra vez o ficheiro do disco despois de cada cambio. Se a
  versión nova pide outro permiso, pregunta por el.
- O **documento** vive na memoria do visor: sobrevive aos «Recargar» e
  pérdese ao pechar.
- O panel **Erros** mostra as excepcións do teu código (tamén as promesas
  rexeitadas e `console.error`) e as peticións que Lúa rexeitou, coa ruta, o
  estado e a mensaxe (por exemplo, `POST /calculo/avaliar → 403: falta o
  permiso calculo`).

En Chrome e Edge, «Recargar» le sempre o ficheiro do disco. Noutros
navegadores, se non o deixan reler despois dun cambio, Lúa pide escollelo outra
vez.

## Módulos de Lúa: a calculadora

A **calculadora** é un módulo coma calquera, feito co mesmo kit
(`frontend/src/modulos/calculadora/`). Constrúese cun só HTML con
`make modulos` (`node frontend/construir-modulos.mjs`). O escritorio lévao
dentro. A web descárgao ao abrilo e comproba a súa pegada. Por ser de Lúa:
calcula co Maxima e o Python do equipo, ten os seus permisos de saída, non se
pode eliminar, e ningún ficheiro de fóra pode usar o seu `id`.

## Exemplos

Os tres están en `lua/lua/modulos_exemplo/` (MIT) e son para copiar:

| Módulo | Que fai | Permisos |
|---|---|---|
| `explorador-formularios.html` | Lista os formularios, valídaos e xera o Markdown dun informe | `formularios.ler`, `informes.xerar` |
| `axuste-porcentaxe.html` | Sobe ou baixa nunha porcentaxe unha columna numérica, simulando antes co motor | `formularios.ler`, `datos.ler`, `datos.escribir` |
| `conversor-bc3.html` | Mete un BC3 (FIEBDC-3) nun formulario de orzamentos e saca o orzamento a BC3 | `formularios.ler`, `datos.ler`, `datos.escribir` (e `datos.produccion` se o formulario está en produción) |

**Módulos con máis dun ficheiro de código.** O conversor BC3 ten a lóxica en
`bc3.js`, que se proba en `frontend/src/modulos/conversor-bc3.test.js`, e
xúntase nun só HTML con `node modulos_exemplo/xuntar.mjs` (plantilla:
`conversor-bc3.plantilla.html`). Un test comproba que o HTML leva as copias
actuais de `piztu-modulo.js` e de `bc3.js`.

**O conversor BC3:**

- **Ler:** acepta ANSI (Windows-1252), 850, 437 e UTF-8.
- **Capítulos:** os subcapítulos quedan como capítulos «Pai › Fillo».
- **Auxiliares:** un concepto con descomposto propio entra como un prezo básico co seu prezo calculado.
- **Porcentaxes:** os medios auxiliares e outras porcentaxes (`%…`) pasan a euros en cada partida, cun recurso `€…` de prezo 1.
- **Medicións:** as que usan expresións que Lúa non le entran como unha liña co total, e avísase.
- **Comprobación:** antes de escribir nada, amósase o total que calcula Lúa xunto ao do BC3.
- **Escribir:** saca FIEBDC-3/2016 en ANSI, coas cantidades e prezos que calcula Lúa.

O formulario ten que ter as táboas e columnas do de `roque.lua`. O módulo di cales faltan.
