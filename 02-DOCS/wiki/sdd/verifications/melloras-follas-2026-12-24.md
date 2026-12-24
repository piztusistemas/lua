---
type: verification
title: Verificación — oito melloras para facer follas — 2026-12-24
description: Probas e comprobacións das oito melloras, coa web vista no navegador e o escritorio pendente.
tags: [sdd, verification]
timestamp: 2026-12-24T19:40:00Z
topic: sdd
slug: melloras-follas
source_state: 61b0e8fe (dirty; o commit seguinte leva estes cambios)
---

# Verificación — oito melloras para facer follas — 2026-12-24

## Probas
- `edicion`: gofmt e vet limpos; 223 pasan, 5 saltan, 0 fallan.
- `lua/lua`: gofmt e vet limpos; 650 probas, 0 fallan, 6 saltan (coma antes). Ningunha perdida respecto da partida. Compila para a web.
- Interface: 1099 pasan.
- `-race` no lote, a folla resolta e o modo estrito: sen carreiras.

## Criterios
A lista coas probas de cada mellora está en [melloras-follas](../../ftd/melloras-follas.md). As oito, vistas ademais no navegador.

## Capas non executadas
- **HERRAMIENTA-AUSENTE** — staticcheck, golangci-lint e govulncheck: non están instalados.
- **SUSTITUIDA** — `-race` só nesas probas, non en toda a suite: non ve carreiras noutros sitios.

## Achados descartados
- «Importar mesturou dous proxectos»: a proba automática premera «Actualizar» sen mirar. Non era un erro.

## Veredicto
Web: PASA. Escritorio: **pendente**, ninguén abriu aínda a aplicación. Tampouco se probou un `.lua` noutro dominio nin un lote de 38 ficheiros.
