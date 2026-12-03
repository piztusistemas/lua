---
type: ftd
title: O asistente chega ao resultado en menos pasos
timestamp: 2026-12-03T00:00:00Z
status: feito
---

# O asistente chega ao resultado en menos pasos

## Intención

Crear unha plantilla co asistente levaba 30-40 pasos (idas e voltas á IA): máis lento e
máis caro, porque cada paso reenvía a conversa enteira coas imaxes. Queremos o mesmo
resultado en moitos menos pasos.

## Causas (análise do 2026-12-03)

- A vista previa amosa unha páxina por chamada e recompila en cada unha.
- Cambiar e ver son dous pasos; nada pide agrupar nin chamar ferramentas en paralelo.
- Sen tope de roldas de corrección.
- Un erro de LaTeX custa 3 pasos (vista, rexistro_listar, rexistro_ler).
- O borrador lese sempre cunha chamada ao principio.

## Lista

- [x] 1. Vista previa de varias páxinas e formatos nunha chamada (plantillas e formularios).
- [x] 2. Cambiar e ver nun paso (`ver` en plantilla_editor_cambiar; `probar` en formulario_cambiar).
- [x] 3. Regras de eficiencia nos prompts (agrupar, paralelo, máx. 2 roldas).
- [x] 4. O erro de compilación vén co anaco do log.
- [x] 5. Borrador resumido no estado inicial da plantilla.
- [x] 6. Resumo de pasos ao rematar (cantos e en que ferramentas).
- [x] Tests Go e vitest; gofmt, vet, go test, npm test en verde.
- [ ] Medir cunha IA real: crear unha plantilla e comparar co resumo de pasos (antes 30-40).

## Evidencia

`go test .` ok; vitest 709/709; `gofmt` e `go vet` limpos; compila para wasm (2026-12-03).
Tests: `asistente_pasos_test.go`, `ferramentas-plantilla.test.js`, `ferramentas-formulario.test.js`, `bucle.test.js`.

## Seguinte paso

O usuario proba unha plantilla na web e mira a liña do resumo de pasos.
