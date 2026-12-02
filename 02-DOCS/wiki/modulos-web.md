---
type: article
title: Facer módulos para Lúa
description: Guía para quen queira estender Lúa cun módulo web que usa a súa API (formularios, datos, informes, paquetes).
tags: [modulos, api, formularios, web]
timestamp: 2026-12-02T00:00:00Z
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

## Permisos

| Permiso | Que permite |
|---|---|
| `formularios.ler` | ver os formularios, validalos, calcular e avaliar as tubaxes |
| `formularios.escribir` | crear e cambiar formularios |
| `datos.ler` / `datos.escribir` | os datos dos documentos en deseño |
| `datos.produccion` | os datos reais (formularios en produción) |
| `informes.xerar` | o documento dun informe en Markdown ou LaTeX |
| `paquetes.sacar` | facer un `.lua` dos proxectos |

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
| `datos.ler(p, f)` / `escribir(p, f, d)` | `GET/PUT /proxectos/{p}/datos/{f}` | `datos.*` |
| `paquetes.sacar(proxectos, conDatos)` | `POST /paquetes` | `paquetes.sacar` |

Un `pedido` é `{formulario, datos: {valores}, informe}`. O **catálogo** di que
tipos de campo, nodos, funcións das fórmulas e capacidades ten o Lúa onde
corre: un módulo léao en vez de supoñelo. Un erro chega coma `Error` coa
mensaxe de Lúa e `estado` (403 = falta un permiso).

`/formularios` traballa onde traballa o usuario: o proxecto aberto ou, sen
proxecto, a biblioteca.

## Instalar e probar

Lúa → columna esquerda → **Módulos** → «Engadir módulo…» → o teu `.html`.
Para publicar unha versión nova, sube a mesma `id` cunha `version` maior.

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
