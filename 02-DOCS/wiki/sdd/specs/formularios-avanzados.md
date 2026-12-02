---
type: spec
title: Spec — Formularios avanzados e módulo construtor (estudo)
description: Estudo de que mellorar para que os .lua sexan ferramentas completas (varios informes, compatibilidade, datos compartidos) e para un módulo construtor que fale con Lúa por unha API, tamén na web.
tags: [sdd, spec, formularios, api, modulos, web]
timestamp: 2026-12-02T00:00:00Z
topic: sdd
slug: formularios-avanzados
status: clarified — decisións do 2026-12-02; P0 feito
---

# Spec — Formularios avanzados e módulo construtor (estudo)

> Slug: `formularios-avanzados` · Status: **clarified** · Creada: 2026-12-02 · Plan: [plans/formularios-avanzados.md](../plans/formularios-avanzados.md)
> Inherits: [constitution](../constitution.md) v1.2.1 (1.3 lóxica común sen copias; 2.3 test por comportamento; 3.2 catro idiomas; 5.2 datos no equipo; 6.2 erros que din que facer; 8.1 decisións)
> Antecedentes: [decisión 2026-12-02](../decisions.md) (columnas calculadas, subtáboas e referencias), [trasladar](trasladar.md), [buxo-web](buxo-web.md), [exemplos-web](exemplos-web.md).
> Exemplo guía: o orzamento de obra de Roque (`testdata/formulario_orzamento_obra.json`), pero cada proposta ten que valer para outros usos (avaliación, inventarios, facturas, rexistros de laboratorio, horarios...).

## Problem & why
Desde o 2026-12-02 un formulario de Lúa xa pode facer as contas de Roque.
Ao probalo como ferramenta para repartir apareceron cinco ocos:

1. **Un formulario dá un só documento.** Roque saca o mesmo orzamento de seis
   formas: medicións, cadro de prezos, descompostos, presuposto, presuposto cego e completo. En Lúa
   habería que facer seis formularios cos mesmos datos, ou enganchar unha
   condición «se» a cada bloque da tubaxe.
2. **Un `.lua` novo nunha Lúa vella rompe sen avisar.** Comprobado en
   piztu.org: mételo sen erro, pero as subtáboas saen coma «[object Object]».
   Se o usuario edita unha desas celas, borra os datos.
3. **Os datos de referencia van pegados a cada proxecto.** Unha base de prezos
   ou un catálogo de competencias copiase en cada orzamento ou exame. Non se
   comparte e non se pode actualizar dunha vez.
4. **Os datos non saen de Lúa nin entran nela en formatos do oficio.** O sector
   da construción usa BC3 (FIEBDC-3), os centros usan follas de cálculo e unha
   avaliación vai a un caderno. Hoxe só hai importación de CSV por táboa.
5. **Para facer formularios só está o deseñador de Lúa.** Ninguén pode facer
   un construtor máis potente, nin un conversor, sen tocar o código de Lúa. Na
   web non hai ningunha porta para módulos de terceiros.

## Cost of not building it
Os `.lua` seguen sendo formularios dun só documento, e Lúa segue sendo unha
ferramenta de docentes. Cada novo uso (Roque, un laboratorio, unha
cooperativa) pide cambios no núcleo, e iso é xusto o que esta liña quere
evitar. O oco 2 ten un custo inmediato: repartir hoxe o `roque.lua` a quen use
a versión publicada pode estragarlle datos.

## The cheapest alternative
- **Para varios informes:** un campo escolla «Informe» e un nodo Comparar
  conectado á entrada «se» de cada destino. Xa funciona hoxe. É tedioso (un
  cable por bloque), non se ve no momento de xerar e non deixa sacar varios
  informes dunha vez.
- **Para a compatibilidade:** publicar a Lúa nova antes de repartir os `.lua`.
  Serve para piztu.org, pero non para un escritorio sen actualizar nin para un
  `.lua` que chega por correo.
- **Para o construtor:** seguir mellorando o deseñador integrado. É o máis
  barato e abonda para a maioría dos usuarios (ver a recomendación final).

## Que hai xa (inventario)
| Peza | Onde | Serve para |
|---|---|---|
| Esquema + datos + tubaxe + cálculos | `formulario*.go` | o motor de formularios |
| Paquete `.lua` (zip + `manifest.json`) | `trasladar*.go` | levar proxectos, formularios, datos e plantillas |
| API local con permisos (scopes), tokens e rutas `/v1` | `edicion/api` | hoxe só bóvedas e IA (`api_boveda.go`) |
| A mesma API sen rede na web | `main_web.go` (`luaGo.api`), `Servidor.Atender` | Buxo na web |
| Módulo independente nun marco | `plataforma/web/buxo.js`, `edicion/modulo` | Buxo, coa súa versión e licenza |
| Exemplos `.lua` publicados no servidor | spec `exemplos-web` | distribuír proxectos na web |
| Condición «se» nos destinos | `formulario_fluxo.go` | blocos condicionais |

O módulo construtor non parte de cero. Falta abrir a API aos formularios e
darlle á web unha porta segura para módulos que non son de confianza.

## Goals (propostas, por prioridade)

### P0 — Compatibilidade declarada (pequeno, antes de repartir `roque.lua`)
- O formulario e o manifesto do paquete levan **as capacidades que usan**:
  `"capacidades": ["formulas", "subtaboas", "referencias"]` (ou unha versión
  mínima do motor). Lúa calcúlaas soa ao gardar.
- Unha Lúa que non coñece unha capacidade **non mete o formulario sen
  avisar**. Di que formulario é, que lle falta e que versión de Lúa precisa
  (constitución 6.2). Na web basta con recargar a páxina. No escritorio,
  actualizar.
- Isto só protexe ás versións que xa coñezan o campo. As que xa están
  publicadas hai que actualizalas igual, polo que convén facelo canto antes.

### P1 — Varios informes por formulario
- Un formulario pode ter **varios informes con nome**, por exemplo
  `informes: [{id, nome, fluxo, plantilla?}]`. Un formulario de antes, cunha
  soa tubaxe, é o informe «Principal».
- Ao premer Xerar, o usuario escolle o informe. Opción: **xerar varios dunha
  vez** (un PDF por informe ou un só PDF).
- **Parámetros do informe**: campos marcados «só para o informe» (con ou sen
  prezos, desde/ata, idioma, nivel de detalle). Non son datos do documento. A
  tubaxe leos cun nodo orixe «Parámetro», e unha plantilla de informe pode
  levar a súa propia portada.
- Para Roque: Medicións, Cadro de prezos n.º 1 e n.º 2, Presuposto,
  Presuposto cego e Completo saen dos mesmos datos. Noutros usos: boletín para
  a familia ou para o departamento; inventario completo ou só o que falta.
- Custo: o editor de tubaxes pasa a ter pestanas, e o asistente de IA aprende
  `informes`. Os escritores (LaTeX, Markdown, Word, ODT) non cambian.

### P1 — Intercambio de datos
- **Exportar** calquera táboa (tamén as subtáboas despregadas) a CSV e XLSX, e
  todos os datos a JSON. A importación CSV xa existe.
- Os **formatos do oficio** (BC3 para orzamentos, o formato dun caderno
  docente...) non van no núcleo: van en **módulos conversores** que usan a API
  (ver máis abaixo). O BC3 é un bo primeiro caso, porque permite meter en Lúa
  bases de prezos oficiais.

### P2 — Formularios que reaccionan
- `visibleSe` nun campo ou columna (unha fórmula): o campo só aparece se ten
  sentido, por exemplo «Prezo sen descomposto» só cando non hai descomposto.
- **Regras de validación**: unha fórmula e unha mensaxe, por exemplo
  `suma(pesos.peso) == 100` → «Os pesos teñen que sumar 100 %». Avisan ao
  teclear e ao xerar, pero non bloquean, coma os avisos de agora.
- **Valores por defecto** (`defecto`): IVE 21, unha data, unha unidade.
  Evitan os `ou(x, …)` nas fórmulas.

### P2 — Datos de referencia compartidos (catálogos)
- Un **catálogo** é un `.lua` só con táboas (unha base de prezos, un banco de
  competencias, un catálogo de reactivos) que se instala unha vez.
- Unha referencia pode apuntar a unha táboa dun catálogo:
  `"taboa": "catalogo:prezos_galicia_2026/recursos"`.
- Ao actualizar o catálogo, os documentos que o usan recalculan. Opción:
  «conxelar» os prezos dun orzamento xa entregado.

### P2 — Abrir un `.lua` desde unha ligazón (web)
- `piztu.org/lua/?abrir=<url>` mete o `.lua` cun clic: repartir un formulario
  é mandar unha ligazón. Complementa os exemplos do servidor (`exemplos-web`).
- Precisa que o servidor de orixe permita CORS. Se non o permite, explícase
  como descargalo e metelo (o mesmo criterio ca as URL de Buxo).

### P3 — Accións dentro do formulario
- Botóns por fila ou campo que piden algo á IA ou a Maxima: «redacta a
  descrición da partida», «propón un descomposto», «comproba a unidade». Usan
  o asistente que xa existe, co ámbito limitado a esa fila.

## O módulo construtor e a API

### API: as mesmas rutas no escritorio e na web
Engadir á API `/v1` as rutas dos formularios, con scopes novos:

| Ruta | Scope | Para que |
|---|---|---|
| `GET /formularios/catalogo` | — | tipos de campo, nodos, funcións das fórmulas e capacidades: o construtor descobre o que sabe o motor e nunca queda atrás |
| `GET /formularios`, `GET /formularios/{id}` | `formularios:ler` | ler a biblioteca |
| `PUT /formularios/{id}` | `formularios:escribir` | gardar (as mesmas regras: un formulario en produción non se pode gardar) |
| `POST /formularios/validar` | `formularios:ler` | validar sen gardar |
| `POST /formularios/calcular` | `formularios:ler` | o que hoxe fai `App.CalcularFormulario` |
| `POST /formularios/avaliar` | `formularios:ler` | tubaxe e bloques (vista previa sen LaTeX) |
| `POST /formularios/xerar` | `informes:xerar` | PDF, Markdown ou TeX dun informe |
| `GET/PUT /proxectos/{id}/datos/{formulario}` | `datos:ler` / `datos:escribir` | os datos dun documento |
| `POST /paquetes` | `paquetes:sacar` | facer un `.lua` |
| eventos (`formulario cambiado`, `datos cambiados`) | o scope de lectura | que o construtor e Lúa estean ao día |

- **Os datos de produción non saen por defecto.** Seguen o mesmo criterio ca a
  IA (só en modo deseño), salvo permiso explícito do usuario para ese módulo.
  Constitución 5.2.
- As rutas chaman as mesmas funcións ca os bindings (`validarFormulario`,
  `calcularValores`, `bloquesFormulario`...). Non hai lóxica duplicada
  (constitución 1.3).

### Transporte na web: unha porta segura para módulos que non son de Lúa
- Hoxe Buxo vai nun marco da **mesma orixe** e usa `parent.fs` e
  `parent.luaGo.api`. Iso só vale para módulos de confianza, porque teñen
  acceso a todo.
- Para o construtor, e sobre todo para módulos de terceiros: un **marco
  illado** (`sandbox="allow-scripts"` sen `allow-same-origin`, ou outro
  dominio) que fala con Lúa por `postMessage`/`MessageChannel`. Lúa recibe
  `{metodo, ruta, corpo}`, comproba os scopes do token do módulo e chama
  `luaGo.api`. A primeira vez pregunta ao usuario que permisos lle dá.
- Unha **biblioteca cliente pequena** (`piztu-api.js`) escolle o transporte: no
  escritorio HTTP en loopback cun token de `PIZTU_API_TOKEN`, e na web
  `postMessage`. Así o módulo é o mesmo código nos dous sitios.
- Na web, cada módulo publícase coma Buxo: a súa versión, a súa licenza e o
  seu cartafol no servidor.

### Recomendación sobre o construtor
1. **Primeiro a API** (as rutas de arriba). Fai falta igual para os
   conversores, para o asistente e para probar.
2. **O deseñador integrado segue sendo a porta de entrada.** Xa sabe de
   fórmulas, subtáboas e referencias, e é o que usará a maioría.
3. **Un módulo construtor á parte** só para o que engordaría Lúa sen
   beneficiar a todos: un editor de fórmulas con autocompletado e proba,
   datos de proba xerados, a galería para publicar `.lua` e catálogos, e
   conversores (BC3...). Faise contra a API pública, coma calquera terceiro.
   Así a API proba que abonda.

## Non-goals / out of scope
- Converter Lúa nunha plataforma de aplicacións. Os formularios seguen sendo
  documentos: sen bases de datos multiusuario, sen permisos por usuario e sen
  sincronización entre navegadores (para iso está «Trasladar»).
- Executar código do usuario (JavaScript ou Lua) dentro dos `.lua`. As
  fórmulas seguen sendo o avaliador pechado de agora, sen efectos e sen rede.
- Un servidor de Lúa: a web segue sendo estática.

## Riscos
- **Complexidade:** cada capacidade nova ten que servir a polo menos dous usos
  reais (Roque e outro) antes de entrar.
- **Compatibilidade do esquema:** sen P0, cada mellora repite o problema do
  «[object Object]».
- **Datos só no navegador (web):** un orzamento serio vive no almacenamento
  do navegador. Convén lembrar «Sacar» (copia `.lua`) despois de cambios
  grandes.

## Decisións (2026-12-02)
O usuario deixou as tres preguntas na man de Claude, cunha condición: **o construtor ten que ser aberto**, «para que a diversificación de Lúa sexa a maior posible, que cada un empregue o aplicativo para o que precise».
1. **Orde:** P0 (feito o mesmo día) → varios informes → API e porta aberta para módulos → módulo construtor → P2. Os informes van antes da API porque cambian o esquema, e un esquema que se abre a terceiros ten que estar asentado.
2. **Construtor aberto:** os módulos de terceiros son **módulos web** (HTML+JS) nun marco illado que fala con Lúa por `postMessage`, cos permisos que conceda o usuario. É o mesmo no escritorio e na web: sen executables alleos nin tokens de rede. A API HTTP en loopback queda para os módulos nativos propios (Buxo).
3. **BC3** non vai no núcleo: será o primeiro módulo conversor sobre a API pública, para probar que abonda. **Catálogos** e **abrir por ligazón** esperan a ter un segundo uso real (P2).
