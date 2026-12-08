---
type: verification
title: Verificación — asistente-calculadora — 2026-12-08
description: Veredicto con probas da spec asistente-calculadora.
tags: [sdd, verification, calculadora, asistente]
timestamp: 2026-12-08T23:00:00Z
topic: sdd
slug: asistente-calculadora
source_state: 69a9bb62 (dirty: o cambio vai no commit seguinte)
---

# Verificación — asistente-calculadora — 2026-12-08

## Gate
- **`go test .`** en `lua/lua`: PASS (`ok lua-wails 175.6s`, antes dos arranxos da revisión). Os tests do asistente repetíronse despois dos arranxos: PASS.
- **`gofmt -l`:** baleiro.
- **`npx vitest run`:** PASS (63 ficheiros, 912 tests).
- **`make web`:** PASS.
- **`rsc risk`:** nivel 1. Revisor `refuter-correctness`: 0 bloqueantes, 3 «should-fix», 2 detalles menores e 1 pregunta. Arranxados todos, cun test cada un.

## Criterios de aceptación
- [x] **AC1** ler sen SVG, coas marcas por defecto: `ferramentas-calculadora.test.js` «ler: follas, marcas por defecto e sen SVG».
- [x] **AC2** escribir nunha folla baleira: test «nunha folla baleira…». O editor amosa o cambio porque `substituirPlan` chama a `setValue`, que emite «documento» ao módulo. Isto último coñécese polo código e non se probou co asistente real.
- [x] **AC3** nome reservado ou id inexistente: test «non cambia nada e nomea o erro».
- [x] **AC4** calcular, cun motor falso en vitest. Non se probou no navegador co motor real dende o asistente. O binding é o mesmo que usa o test `web/comparar-motores`.
- [x] **AC5** pdf: test «garda a versión, as copias e o ámbito, e xera». O revisor seguiu o camiño ata Go: `corpoCalculadora` le `PDF` e `Copias`.
- [x] **AC6** un paso de historial por escritura: o test comproba `historial = ['estrutura']`.
- [x] **AC7** catálogo e instrucións: `TestAsistenteCalculadoraNoCatalogo`.
- [ ] **AC8** petición de referencia sen ferramentas de formularios: **NON VERIFICADO**. Precisa a IA real, e a web de proba non ten provedor configurado. Queda para o usuario: Q3 na cola.
- [x] **AC9:** non hai textos novos que vexa o usuario (as descricións son para a IA, en galego coma as demais). `npm test`, `go test` e a web, en verde.

## Capas non executadas
- **NON-EXECUTADA:** proba de extremo a extremo co asistente e unha IA real (AC8).

## Plan de volta atrás
- `git revert <sha>`. Non hai cambios de datos: as ferramentas só escriben campos que o documento da calculadora xa ten.

## Veredicto: FAIL só por AC8, que precisa unha proba coa IA real. O resto ten probas.
