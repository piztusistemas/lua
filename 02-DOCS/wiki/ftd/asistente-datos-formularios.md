---
type: ftd
title: O asistente xeral cambia os datos dos formularios e o deseñador toca varios
timestamp: 2026-12-03T00:00:00Z
status: feito
---

# O asistente xeral cambia os datos dos formularios e o deseñador toca varios

## Intención

Na Lúa (escritorio e web), o asistente xeral respondía: «non teño ferramentas para ler
ou escribir os campos do formulario». Tiña que ser capaz de baleirar ou encher os datos
do formulario activo. O asistente do deseñador, ademais, ten que poder cambiar outros
formularios do proxecto cando fai falta.

## Alcance (decidido polo usuario o 2026-12-03)

- Asistente xeral: le e cambia os datos do formulario activo **só en modo deseño**. En
  produción segue sen acceso (non cambia a decisión de privacidade).
- O asistente ten poder total sobre os datos, a petición do usuario, en **calquera**
  formulario e proxecto: axustar a un límite orzamentario, prezos, medicións...
- Deseñador: o formulario aberto segue como borrador (Gardar / Desfacer). Os **outros**
  formularios do proxecto pódense ler e cambiar; cada cambio pide **confirmación** e
  gárdase no disco. Os que están en produción non se tocan.

## Lista

- [x] O ámbito principal ofrece `formulario_datos_ler` e `formulario_datos_cambiar` (test Go).
- [x] O frontend execútaas sobre o formulario activo e dá erro claro se a ferramenta activa non é un formulario ou está en produción (vitest).
- [x] Valores calculados ao ler, `totais` ao cambiar, fórmulas protexidas (vitest).
- [x] Os prompts do asistente xeral e do de datos explican os formularios e o axuste a un límite.
- [x] Deseñador: `formularios_listar`, `formulario_outro_ler`, `formulario_outro_cambiar` (confirmar) con tests Go e vitest.
- [x] A xanela principal recolle o formulario gardado polo asistente (evento `lua:formulario-gardado`).
- [x] Decisión en `decisions.md`. Non hai páxina de axuda do asistente en `help/`.
- [x] `gofmt`, `go vet`, `go test` e `npm test` en verde.
- [x] Asistente xeral: crear e abrir proxectos, crear formularios, cambiar a estrutura de calquera e ir a calquera ferramenta (tests Go e vitest).
- [ ] Proba á man coa IA real: axustar un orzamento a un límite; crear un proxecto cun formulario.

## Evidencia

`go test .` ok; vitest 702/702; `gofmt -l` baleiro; `go vet` limpo (2026-12-03).

## Seguinte paso

Que o usuario o probe na Lúa web cun formulario en modo deseño.
