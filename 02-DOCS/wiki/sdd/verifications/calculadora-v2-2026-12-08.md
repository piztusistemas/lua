---
type: verification
title: Verificación — calculadora-v2 — 2026-12-08
description: Veredicto con probas das specs calculadora-deseno e calculadora-variantes.
tags: [sdd, verification, calculadora]
timestamp: 2026-12-08T21:30:00Z
topic: sdd
slug: calculadora-v2
source_state: 6b283a71 (dirty: o cambio vai no commit seguinte)
---

# Verificación — calculadora-v2 — 2026-12-08

## Gate
- **`go test .`** en `lua/lua`: PASS (`ok lua-wails 169.7s`). `go vet` limpo e `gofmt -l` baleiro.
- **`go test ./...`** en `edicion`: PASS.
- **`npx vitest run`**: PASS (62 ficheiros, 897 tests).
- **`make web`**: PASS. O módulo `calculadora.html` pesa 1,58 MB (o límite é 8 MB).
- **`rsc risk`** dos cambios de interface e permisos: nivel 1, sen aprobación humana.
  - Revisor `refuter-correctness`, volta 1: 1 bloqueante e 4 «should-fix». Todos arranxados.
  - Volta 2: os arranxos son correctos. Saíu 1 detalle menor, tamén arranxado (volcar o formulario antes da lectura).

## Tarefas
- [x] **T1** `xerar.ValoresVariables`: `valores_variables_test.go`.
- [x] **T2** Modelo Go e JS: `modelo.test.js`, e os tests Go de ida e volta.
- [x] **T3** `calcularFolla` con variables: `TestCalcularFollaConVariables`, `…VariablesMal`, `…AsignacionMaximaFalla`, `TestVariablesNomesReservados`.
- [x] **T4** PDF de alumno e profesor:
  - `TestLatexFollaAlumno`, `TestCorpoCalculadoraCopiasAlumnoProfesor`, `TestLatexFollaSenVariablesIgualCaAntes`;
  - no navegador, o PDF do profesor con 2 copias dá 27x² e 21x², e o do alumno dá ocos.
- [x] **T5/T6** Interface «Caderno»:
  - comprobada no navegador:
    - disposición estreita (504 px) e ancha (1250 px);
    - variables e «Nova variante»;
    - Ctrl+K atopa «median»;
    - panel Xerar PDF;
    - marcas do alumno;
    - `{a}` nun texto amosa «Deriva f(x)=9x³».
  - O revisor comparou o editor vello co novo: non falta ningunha acción nin atallo. Só cambia o paso entre follas, que agora vai con ↑↓ (antes ←→).
- [x] **T7** Pasar a problema:
  - `problema.test.js`, e `TestPasarAProblemaMesmosValores`, que le a forma do JSON en `ProblemaFormulario` e calcula na mesma semente;
  - no navegador, o botón chama á API con permisos e avisa «Ningún formulario do proxecto ten un campo de problemas…».
- [x] **T8** Textos en 4 idiomas, módulo de menos de 8 MB, web construída e capturas tomadas.

## Criterios de aceptación (calculadora-variantes)
- [x] **AC1** e **AC2**: `TestVariantesReproduciblesEnRango` (20 variantes, a en 2..9, reproducible).
- [x] **AC3**: `valores_variables_test.go` (20 sementes, os mesmos valores ca o motor de problemas).
- [x] **AC4**: Maxima e Python reciben as mesmas asignacións (`TestCalcularFollaConVariables`). `{a}` probouse no navegador.
- [x] **AC5**: `TestCorpoCalculadoraCopiasAlumnoProfesor`.
- [x] **AC6**: `TestLatexFollaSenVariablesIgualCaAntes` (golden do `.tex`).
- [x] **AC7**: `TestPasarAProblemaMesmosValores` e `problema.test.js`.
- [x] **AC8**: 4 idiomas, Go e vitest en verde, web construída.

## Criterios (calculadora-deseno)
- [x] **Ningunha función perdida**: revisión do editor vello contra o novo, e o test do buscador (`buscarFuncions`).
- [x] **Atallos**: os mesmos. Excepción: as follas cambian con ↑↓ en vez de ←→, porque a lista agora é vertical.
- [x] **Móbil e escritorio**: capturas a 504 px e a 1250 px.

## Capas non executadas
- **SUSTITUIDA:** o test visual de «sen parecido con CalcMe» é a revisión de deseño independente (veredicto `fix`, con 8 arranxos aplicados). Non hai comparación automática de imaxes.
- **NON-EXECUTADA:** o engadido real nun formulario con campo de problemas, no navegador. O proxecto de proba non ten ese formulario. O cubren os tests de unidade e o de Go.
- **NON-EXECUTADA:** a app de escritorio con este cambio. Só se probou a web.

## Achados descartados
- «Ctrl+K ábrese dúas veces»: `teclaLina` fai `stopPropagation` antes do manexador do contedor (revisor, volta 1).

## Plan de volta atrás
- `git revert <sha do commit>`. Non hai migración. Os campos novos dos documentos son opcionais, e un documento vello ábrese igual.

## Veredicto: PASS, con dúas capas non executadas e anotadas (o engadido real no navegador e a app de escritorio).
