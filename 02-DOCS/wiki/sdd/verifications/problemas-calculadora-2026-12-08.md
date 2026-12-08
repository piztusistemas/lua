---
type: verification
title: Verificación — problemas-calculadora — 2026-12-08
description: Veredicto con probas da spec problemas-calculadora.
tags: [sdd, verification, calculadora, formularios, asistente]
timestamp: 2026-12-08T23:50:00Z
topic: sdd
slug: problemas-calculadora
source_state: 54331560 (dirty: o cambio vai no commit seguinte)
---

# Verificación — problemas-calculadora — 2026-12-08

## Gate
- `cd lua/lua/frontend && npx vitest run` → 64 ficheiros, 928 tests, todos en verde (despois dos arranxos da revisión).
- `cd lua/lua && go test .` → ok (180 s), antes dos arranxos; os arranxos só tocan JS.
- `go test -run 'TestAmbito|TestAsistente|TestSistema|TestIA' .` → ok, despois do cambio de Go.
- `cd lua/lua && make web` → exit 0 (módulo da calculadora reconstruído).
- `gofmt -l` → nada.

## Tarefas
- [x] T1: problemas.test.js «amosa o valor… Ctrl+K…» e «un cálculo cun erro…»; buscador-funcions.test.js.
- [x] T2: problema.test.js «ida e volta…» (5) e «arranxos da revisión» (3).
- [x] T3: ferramenta-modulo.test.js «POST /documento/ir»; navegador (abaixo).
- [x] T4: ferramentas-formulario-datos.test.js «problemas con solución e cálculo» (3); formulario_ia_test.go.
- [x] T5: este rexistro.

## Criterios de aceptación
- [x] AC1 — o valor de cada cálculo vese ao lado (test e navegador: `x0 = a+1` amosa «= 2»); un erro di «sen valor».
- [x] AC2 — Ctrl+K e escoller `diff` deixa `diff(x^3, x)` no campo (test).
- [x] AC3 — ida e volta sen cambios dá o mesmo problema, con id, puntos, imaxe, resultado e comprobacións (test).
- [x] AC4 — un cambio na folla chega ao problema e non toca os outros (test). No navegador (localhost:8081): «Editar na calculadora» abriu a folla coa barra; cambiei o enunciado e engadín «A derivada vale {x0}.»; «Volver ao formulario» deixou o enunciado novo e a solución «A derivada vale 2.» no formulario, e Lúa volveu a el.
- [x] AC5 — unha liña sen `nome:` ou de Python dá un erro co número da liña (test).
- [x] AC6 — a validación acepta solución con cálculos, e formulario_problemas_calcular devolve os valores por pregunta (test con CalcularProblemas simulado). Coa IA real: sen probar (Q3).
- [x] AC7 — textos en gl, es, en e pt; tests e web en verde.

## Plan de volta atrás
- `git revert <commit>`. Non hai migración: a `orixe` dunha folla é un campo opcional que as versións vellas ignoran.

## Capas non executadas
- **HERRAMIENTA-AUSENTE** — asistente con IA real: non hai provedor configurado aquí (Q3).
- **SUSTITUIDA** — `go test .` completo correu antes dos arranxos da revisión; despois só cambiou JS, que cobre vitest.

## Achados descartados
- «orixe pérdese en Go» — non: Go só devolve os resultados e o frontend mestúraos na folla que xa ten `orixe` (revisor).

## Veredicto: PASS
