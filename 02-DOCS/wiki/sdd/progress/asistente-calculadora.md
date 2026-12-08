# Progreso — asistente-calculadora

Spec: [asistente-calculadora](../specs/asistente-calculadora.md). Modo: autopilot (usuario, 2026-12-08).

## Ledger
- 2026-12-08 — spec escrita: `rsc spec gate` PASS (5 puntos con tipo). Plan escrito.

## Decision queue
- [review-after] Q1 — spec aprobada en autopilot, non punto por punto, specs/asistente-calculadora.md, todas
- [review-after] Q2 — a referencia (petición do exame de 3 derivadas) escribiuna o axente, specs/asistente-calculadora.md «What result they get», todas
- 2026-12-08 — T1–T3 feitos.
  - Revisión volta 1: substituír a liña baleira rompía `despois_de`; o controlador cambiaba despois dun `await`; as instrucións non mandaban cambiar á calculadora; os argumentos de tipo errado; o `modo` visual sen `tex`.
  - Todo arranxado e con tests.
- T4: verificación en [verifications/asistente-calculadora-2026-12-08.md](../verifications/asistente-calculadora-2026-12-08.md). FAIL só por AC8, que precisa unha IA real.
- [review-after] Q3 — proba coa IA real: coa calculadora activa, «Faime un exame de 3 derivadas con coeficientes aleatorios, e o PDF do alumno con 2 variantes». Non debe crear formularios. verifications/asistente-calculadora-2026-12-08.md, AC8
