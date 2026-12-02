---
type: plan
title: Plan — Formularios avanzados e módulos abertos
description: Fases para varios informes, a API de formularios, a porta para módulos web de terceiros e o construtor.
tags: [sdd, plan, formularios, api, modulos, web]
timestamp: 2026-12-02T00:00:00Z
topic: sdd
slug: formularios-avanzados
status: in progress — fases 0, 1 e 2 feitas
---

# Plan — Formularios avanzados e módulos abertos

> Spec: [formularios-avanzados](../specs/formularios-avanzados.md) · Constitución v1.2.1.
> Cada fase remata coa definición de feito (gofmt, vet, go test, npm test, claves en catro idiomas, decisión e axuda) e cun `.lua` de proba (o de Roque) que a use.

## Fase 0 — Capacidades declaradas ✅ (2026-12-02)
- `formulario_capacidades.go`: `capacidadesDe` (formulas, subtaboas, referencias, despregar, agrupar), escritas ao normalizar e xuntadas no `manifest.json`.
- Meter (paquete, ficheiro de formulario e documento .json) recusa o que este Lúa non coñece, cunha mensaxe en catro idiomas que di que actualizar.
- Tests: `formulario_capacidades_test.go`. `roque.lua` rexenerado co manifesto novo.
- Límite: as versións xa publicadas non saben ler o campo. Hai que publicar esta canto antes.

## Fase 1 — Varios informes por formulario ✅ (2026-12-02, sen parámetros)
1. Esquema: `Informes []InformeFormulario{ID, Nome, Descricion, Fluxo, Plantilla}`. Un formulario con `Fluxo` e sen `Informes` ten un informe «Principal» (lectura compatible; gárdase xa co formato novo). Capacidade `informes`.
2. ⏳ Campos **parámetro** (`parametro: true`): piden un valor ao xerar (con prezos, período...). Pendente: de momento cada variante é un informe propio (p. ex. «Presuposto sen valorar»).
3. Xerar saca o informe da **pestana activa** do editor (coma en Roque), que se lembra por formulario. ⏳ Pendente: «Xerar varios».
4. Editor de tubaxes con pestanas (un informe por pestana, duplicar informe). O asistente de IA e `formulario_axuda` aprenden `informes`.
5. `roque.lua`: Presuposto, Presuposto cego, Medicións, Cadro de prezos n.º 1, Descompostos e Completo.
- Tests: compatibilidade cun formulario dunha soa tubaxe, xerar cada informe, parámetros que non saen no corpo.

## Fase 2 — API de formularios e porta aberta para módulos web ✅ (2026-12-02)
1. **Rutas `/v1`** (`api_formularios.go`), que chaman as mesmas funcións ca os bindings:
   `GET /formularios/catalogo` (tipos, nodos, funcións, capacidades), `GET/PUT /formularios[/{id}]`,
   `POST /formularios/validar|calcular|avaliar|xerar`, `GET/PUT /proxectos/{id}/datos/{formulario}`, `POST /paquetes`.
   Scopes: `formularios:ler`, `formularios:escribir`, `datos:ler`, `datos:escribir`, `datos:produccion`, `informes:xerar`, `paquetes:sacar`.
2. **Módulo web** = unha **páxina HTML dun só ficheiro** coa súa ficha nun bloque `script` JSON `id="piztu-modulo"` (feito así: máis simple ca un zip, e instálase co botón Módulos). ⏳ Pendente: módulos dentro dun `.lua`.
3. **Anfitrión** (`frontend/src/modulos/anfitrion.js`): carga o módulo nun `iframe sandbox="allow-scripts allow-forms allow-downloads"` (sen `allow-same-origin`) desde un `blob:`. Recibe as mensaxes polo `MessageChannel` do módulo e comproba os permisos concedidos. Chama `luaGo.api` na web e un binding `ChamarAPIModulo` no escritorio (`Servidor.Atender` cun token do módulo). Na rede non escoita nada novo.
4. **Permisos**: diálogo a primeira vez, en palabras claras (que pode ler e cambiar, e se pode ver datos reais). Revócanse en Opcións → Módulos. `datos:produccion` pídese á parte.
5. **Biblioteca para autores** (`piztu-modulo.js`, MIT, publicada aparte): `const lua = await conectar()`; `lua.formularios.*`, `lua.datos.*`, `lua.informes.xerar()`, `lua.on('cambio')`. Inclúe un módulo de exemplo mínimo e documentación.
6. ⏳ Eventos: de momento só «pechar». Pendente: avisos de cambios no formulario/datos e pedir a Lúa que abra un formulario.
- Feito tamén: guía [modulos-web.md](../../modulos-web.md) e módulo de exemplo `modulos_exemplo/explorador-formularios.html` (probado na Lúa web).
- Tests: Go (rutas, scopes, produción bloqueada sen permiso) e vitest (anfitrión: mensaxes doutra xanela rexeitadas, permisos, módulo sen permiso).
- Decisión que hai que rexistrar: por que marco illado + `postMessage` e non a mesma orixe (seguridade) nin HTTP (a web é estática).

## Fase 3 — Construtor integrado e módulos de referencia
1. ✅ (2026-12-02) **Construtor dentro de «Deseñar formulario»**, non como módulo aparte: fórmulas con autocompletado e erros claros, grella de columnas con subtáboas, informes con vista previa, Probar con datos que non se gardan e pestana Formulario. Ver decisions.md.
2. ✅ (2026-12-02) **Conversor BC3** (FIEBDC-3), coma módulo web: `modulos_exemplo/conversor-bc3.html`.
3. ✅ (2026-12-02) **Actualizar un formulario dun .lua conservando os datos** (Trasladar → Meter).
- Se un módulo precisa algo que a API non ten, amplíase a API, nunca se lle dá acceso directo.

## Fase 4 — P2 (cando haxa un segundo uso real)
`visibleSe`, regras de validación, valores por defecto, catálogos compartidos (`catalogo:<id>/<táboa>`) e `?abrir=<url>` na web.
