---
type: plan
title: Plan — calculadora v2 (deseño «Caderno» e variantes)
description: Como se constrúen as specs calculadora-deseno e calculadora-variantes.
tags: [sdd, plan, calculadora]
timestamp: 2026-12-08T20:00:00Z
topic: sdd
slug: calculadora-v2
status: done
---

# Plan — calculadora v2

Specs: [calculadora-deseno](../specs/calculadora-deseno.md), [calculadora-variantes](../specs/calculadora-variantes.md). Referencia de deseño: [a-caderno.html](../specs/calculadora-deseno/a-caderno.html), proposta A, escollida en autopilot. As B e C quedan coma alternativas rexeitadas.

## Arquitectura
- **Modelo (Go `calculadora.go` e JS `modelo.js`):**
  - `FollaCalc` gaña `variables` ([]`xerar.VariableProblema`, o mesmo tipo ca os problemas), `variante` (int ≥ 1) e, no resultado, `valores` (nome → texto e TeX).
  - `LinaCalc` gaña `alumno` (`completa`, `oco` ou `oculta`). Baleiro significa o valor por defecto: texto → completa; Maxima e Python → oco.
  - `DocCalculadora` gaña `version` de impresión (`profesor` ou `alumno`) e `copias` (1-50), xunto ao `imprimir` (folla ou todas) que xa tiña.
  - Os campos son opcionais: os documentos vellos non cambian.
- **Sorteo:** `xerar.ValoresVariables(vars, semente)` reutiliza o camiño do motor de problemas (ficha, PCG(semente) e `valoresGo`). Así unha semente dá os mesmos valores nos dous sitios. A variante N da folla usa a semente N.
- **Cálculo (`calcularFolla`):**
  - con variables, sortea os valores;
  - en Maxima, asigna `nome: valor$` despois de reiniciar a sesión;
  - en Python, engade unha cela inicial oculta con `nome = valor`;
  - devolve `valores`.
  - Os textos substitúen `{nome}` ao pintar (frontend) e ao imprimir (Go).
- **PDF (`corpoCalculadora` e `latexFollaCalc`):** para cada copia `k = 0..copias-1`, recalcula a folla na variante `variante + k`.
  - `alumno`: `oco` → enunciado (se é texto) e `\luacalcoco`, un oco enmarcado; `oculta` → nada.
  - `profesor`: todo, coma hoxe.
  - Unha folla sen variables, 1 copia e versión profesor dá o mesmo `.tex` ca hoxe.
- **Paso a problema:** a calculadora (módulo oficial) usa a API de servizos:
  1. `GET /proxectos`: o proxecto activo;
  2. `GET /formularios`: os campos de tipo problemas;
  3. `GET` e `PUT /proxectos/{id}/datos/{formulario}`: engade o problema.

  O problema leva o enunciado (o texto de enriba), as variables e a solución co cálculo da liña. A calculadora recibe os permisos `formularios.ler`, `datos.ler` e `datos.escribir`.
- **Interface (`editor.js` e `calculadora.css`), estrutura «Caderno»:**
  - carril esquerdo: follas, variables e variante;
  - a folla coma unha páxina;
  - accións contextuais debaixo da liña activa: formato, accións principais, «Máis ▾» e «Funcións Ctrl K»;
  - buscador de funcións e accións, con todos os temas da paleta coma grupos;
  - marca do alumno en cada liña e interruptor «Ver coma o alumno»;
  - menú «Xerar PDF ▾» coa versión, as copias e o ámbito.

  Os atallos de teclado non cambian.

## Tarefas
| T | Que | Criterio | Risco | Comprobación |
|---|---|---|---|---|
| T1 | `xerar.ValoresVariables` | var AC3 | 1 | test: os valores coinciden cos do motor de problemas en 20 sementes |
| T2 | Modelo Go e JS: variables, variante, alumno, version, copias | var AC2, des AC2 | 1 | tests de ida e volta; un doc vello ábrese igual |
| T3 | `calcularFolla` con variables (Maxima, Python, valores, `{nome}`) | var AC1, AC2, AC4 | 1 | tests con Maxima real e motor falso |
| T4 | PDF de alumno e profesor con N copias | var AC5, AC6 | 1 | tests de `.tex`: oco, oculta, copias, sen variables igual ca antes |
| T5 | Interface «Caderno»: carril, páxina, accións contextuais, buscador | des AC1, AC3, AC5 | 1 | tests de inventario (clic e atallo) |
| T6 | Interface: variables, variante, marcas do alumno, vista do alumno, menú Xerar | var AC1, AC2, AC5 | 1 | vitest |
| T7 | Pasar a problema (API e permisos) | var AC7 | 1-2 (`rsc risk`) | test de Go do servizo e vitest do fluxo |
| T8 | Textos en 4 idiomas, módulo < 8 MB, web, capturas | des AC4, AC6; var AC8 | 0 | `npm test`, `go test`, `make web` |
| T9 | Peche: verify e revisión | todos | — | verificación con data |

Orde: T1 → T2 → T3 → T4 (Go); T5 → T6 (interface, despois de T2); T7 despois de T2 e T5; T8 e T9 ao final.

## Revisión de deseño (independente, 2026-12-08): `fix`
Os 8 arranxos entran nas tarefas T5 e T6, e compróbanse sobre a interface real, non sobre a maqueta:
1. no móbil e na tableta, o carril pléga­se nunha barra («Folla ▾ · Variante N · Nova variante») e a páxina vai primeiro;
2. «Máis ▾» e o buscador «Funcións Ctrl K» co resto das accións, do formato e dos 12 temas;
3. controis da liña activa: tipo, modo visual ou código, mover e borrar;
4. marca do alumno con texto na liña activa («PDF do alumno: Completa / Enunciado e oco / Oculta»), e a icona na marxe como resumo;
5. panel «Xerar PDF»: versión, ámbito, copias e «cada copia, unha variante nova»;
6. variables editables, con cabeceiras (Nome, Rango, Valor); renomear e borrar follas;
7. vista do alumno coma un modo («Profesor | Alumno»), cun aviso e sen o que non se imprime;
8. estados: Calcular pasa a Cancelar co progreso, o achado leva á liña, contraste ≥ 4,5:1 e folla baleira.

Manter: a folla coma unha páxina coas accións pegadas á liña activa; a vista do alumno ao vivo; o carril sobre o fondo; sen paleta fixa nin pestanas; a Termes só nas fórmulas.
