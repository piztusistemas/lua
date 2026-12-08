# Progreso — problemas-calculadora

Spec: [problemas-calculadora](../specs/problemas-calculadora.md). Modo: autopilot (usuario, 2026-12-08).

## Ledger
- 2026-12-08 — spec escrita: `rsc spec gate` PASS (5 puntos con tipo). Plan escrito.

## Decision queue
- [review-after] Q1 — spec aprobada en autopilot, non punto por punto, specs/problemas-calculadora.md, todas
- [review-after] Q2 — a referencia (o problema de diff(a*x^3)) escribiuna o axente, specs/problemas-calculadora.md, todas
- 2026-12-08 — T1 feito: Ctrl+K (buscador-funcions.js), «∑» e o valor de cada cálculo no campo de problemas. Tests: problemas.test.js (2), buscador-funcions.test.js (2).
- 2026-12-08 — T2 feito: follaDeProblema, problemaDeFolla e volverAoProblema en calculadora/problema.js; normalizarDoc garda `orixe`. Tests: problema.test.js (5).
- 2026-12-08 — T3 feito: botón «Editar na calculadora», abrirProblemaNaCalculadora en main.js, barra «Volver ao formulario» no módulo, ruta POST /documento/ir e documento.ir no SDK. Test da ruta en ferramenta-modulo.test.js. Probado no navegador (web 8081): ida, edición e volta.
- 2026-12-08 — T4 feito: o asistente de datos escribe `calculos` e `solucion`; ferramenta nova formulario_problemas_calcular (Go + frontend, tamén no asistente principal). Tests: ferramentas-formulario-datos.test.js (3), formulario_ia_test.go.
- 2026-12-08 — `rsc risk`: nivel 1, un revisor (refuter-correctness). 3 should-fix (reabrir pisaba a folla; borrar o enunciado movía a resolución; un cálculo novo creaba solución) e 2 nits (∑ baleiro, `ir` sen cambiar) arranxados, con 3 tests novos. Sen arranxar (nits aceptados): `;`/`$` dentro dunha cadea rexéitase; volta sen comprobar se o problema cambiou no formulario; `valores` dunha solución non paramétrica que reescribe a IA.
- 2026-12-08 — T5: vitest 928, go test ok, make web ok. Verificación: [problemas-calculadora-2026-12-08](../verifications/problemas-calculadora-2026-12-08.md).
- [review-after] Q3 — o asistente de datos con IA real (escribir a solución e comprobala) non se probou: precisa un provedor de IA, verifications/problemas-calculadora-2026-12-08.md, T4
