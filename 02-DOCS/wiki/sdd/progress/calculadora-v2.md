# Progreso — calculadora v2 (deseño propio + variantes)

Specs: [calculadora-deseno](../specs/calculadora-deseno.md), [calculadora-variantes](../specs/calculadora-variantes.md). Modo: autopilot (usuario, 2026-12-08).

## Ledger
- 2026-12-08 — specs escritas, `rsc spec gate` PASS as dúas.

## Decision queue
- [review-after] Q1 — specs aprobadas en autopilot, non punto por punto, specs/calculadora-deseno.md e specs/calculadora-variantes.md, todas
- [review-after] Q2 — referencia de deseño escollida polo axente entre as propostas, specs/calculadora-deseno/, deseño
- [review-after] Q3 — referencia comprobable das variantes escrita polo axente (exemplo a, b e diff), specs/calculadora-variantes.md «What result they get», variantes

## Ledger (2026-12-08, peche)
- T1–T4 (Go): feitos e con tests. A revisión refuter-correctness atopou 3 achados (erro da asignación en Maxima, decimal fóra das matemáticas, nomes reservados). Todos arranxados.
- T5–T6 (interface «Caderno»): feitos e comprobados no navegador.
- T7 «Pasar a problema»: `rsc risk` dá nivel 1. A revisión tivo 2 voltas:
  - volta 1: forma da solución, recarga do formulario aberto, foco nos textos, carreira de «Nova variante», follas con frechas e Ctrl+K no modo alumno;
  - volta 2: todo correcto.
- T8–T9: gate en verde. Verificación en [verifications/calculadora-v2-2026-12-08.md](../verifications/calculadora-v2-2026-12-08.md).
- [review-after] Q4 — sen texto enriba, «Pasar a problema» crea o problema co enunciado baleiro (como di o spec), problema.js, T7
- [review-after] Q5 — as follas cambian con ↑↓ (antes ←→) porque a lista agora é vertical, editor.js, T5
