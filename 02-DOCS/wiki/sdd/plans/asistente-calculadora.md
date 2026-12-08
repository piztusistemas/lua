---
type: plan
title: Plan — o asistente traballa na calculadora
description: Como se constrúe a spec asistente-calculadora.
tags: [sdd, plan, calculadora, asistente]
timestamp: 2026-12-08T22:20:00Z
topic: sdd
slug: asistente-calculadora
status: done (AC8 pendente da proba coa IA real)
---

# Plan — asistente-calculadora

Spec: [asistente-calculadora](../specs/asistente-calculadora.md).

## Arquitectura
- **Catro ferramentas «frontend»** do asistente principal: `calculadora_ler`, `calculadora_escribir`, `calculadora_calcular` e `calculadora_pdf`.
  - As definicións (nome, descrición e esquema) van en Go, en `calculadora_ia.go`, e engádense a `ferramentasFrontend`.
  - A execución vai no navegador, en `asistente/ferramentas-calculadora.js`. Traballa sobre o controlador activo (`informes.getPlan()` e `informes.substituirPlan()`), así o editor, o historial (Ctrl+Z) e o gardado funcionan sen máis.
- **Validación:** usa as regras de `calculadora/modelo.js`: `TIPOS`, `ALUMNO`, `erroVariable` (nomes reservados e rangos) e `MAX_COPIAS`. Primeiro aplícanse todas as operacións sobre unha copia. Se algunha falla, non se cambia nada.
- **Cálculo:** chama ao binding `CalcularFollaCalculadora`, que é o mesmo motor illado ca o botón, tanto no escritorio coma na web. Os resultados escríbense no documento coma fai o editor: `resultado` con `de` e os `valores`. Ao asistente devólveselle un resumo curto, sen SVG.
- **PDF:** fixa `pdf`, `copias` e `imprimir` no documento (un paso do historial) e chama a `informes.xerar()`, coma `informe_xerar`.
- **Instrucións:** unha sección «CALCULADORA» en `sistemaAsistente`. Coa calculadora activa, as preguntas con solucións e os exames fanse nunha folla, sen crear formularios salvo que o usuario o pida. Inclúe o fluxo ler → escribir → calcular → corrixir → pdf e catro regras de Maxima.
- **Ferramentas do cronograma coa calculadora activa:** o erro de `soCronograma` agora nomea as `calculadora_*`.

## Tarefas
| T | Que | Criterio | Risco | Comprobación |
|---|---|---|---|---|
| T1 | Definicións Go e instrucións do sistema | AC7 | 1 | test de Go: as 4 ferramentas no catálogo principal, e a sección CALCULADORA no sistema |
| T2 | `ferramentas-calculadora.js`: ler, escribir, calcular e pdf | AC1–AC6 | 1 | vitest |
| T3 | Conectalas: `ferramentas.js`, `main.js` (binding) e a mensaxe de `soCronograma` | AC1, AC8 | 1 | vitest e web |
| T4 | Peche: gate, revisión, verificación e commit | AC9 | — | `go test`, `vitest`, `make web` |
