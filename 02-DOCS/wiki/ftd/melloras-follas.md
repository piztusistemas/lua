---
type: ftd
title: Oito melloras para facer follas
timestamp: 2026-12-24T19:30:00Z
status: feito
---

# Oito melloras para facer follas

## Intención
Petición do usuario, despois de facer 38 follas: erros de LaTeX visibles (o máis importante), contas rápidas, condicións para os números, folla resolta, abrir desde unha ligazón, varios PDF dunha vez, aviso de copias longas e as chaves explicadas.

## Alcance
- As oito, no escritorio e na web. `?abrir=`, só na web.
- Fóra: Word e ODT non paran cos erros de LaTeX nin rexeitan `\def` nos debuxos.

## Como funciona
| Mellora | Onde |
|---|---|
| Erros de LaTeX con campo e liña | `formulario_fallos.go`, `latexEstrito` na petición |
| Contas exactas e sorteo coma o de Maxima | `edicion/calculo/exacto.go`, `edicion/xerar/sinxelo.go`, `sorteo_maxima.go` |
| Condicións: `levadas`, `prestadas`, `exacta`, `distintos` | `edicion/calculo/condicions.go`, `problemas.js` |
| Folla resolta e «Sen repetir» | `formulario_solucion.go`, `formulario_copias.go` |
| Abrir desde unha ligazón | `trasladar/ligazon.js`; uso en `web/README.md` |
| Imprimir .lua a .pdf | `lote_pdf.go`, `trasladar/lote.js` |
| Copias de máis dunha páxina | `formulario_copias.go` |
| Chaves | «Como funciona e atallos» do campo Problemas |

## Lista
- [x] Un `\def` para, sinala a liña e suxire o `\newcommand` equivalente — `TestLatexEstritoParaEDiOnde`, `erros-latex.test.js`; visto no navegador.
- [x] As contas en Go dan o mesmo ca Maxima, tamén os números sorteados — proba diferencial en `sinxelo_test.go`. Por pregunta, 16 µs fronte a 5,5 ms.
- [x] Condicións e «Sen repetir» — `exacto_test.go`, `sinxelo_test.go`, `problemas-contrato.test.js`; visto no navegador (16 + 97).
- [x] A mesma folla, baleira e resolta, cos mesmos números — `TestFollaResolta`; visto no navegador.
- [x] `?abrir=` baixa, di de onde vén e agarda polo usuario — `ligazon.test.js`, `trasladar.test.js`; visto no navegador.
- [x] Imprimir .lua a .pdf — `TestLotePDF`, `lote.test.js`; no navegador, 3 ficheiros e as súas resoltas en 26 s.
- [x] Aviso de copias longas — `TestAvisoCopias`, `copias longas`.
- [x] Os exemplos da axuda son o que fai o motor — `TestAxudaDasChaves`.
- [x] Atopado de paso e arranxado: `____` desaparecía do PDF; `{2*a}` sen contas saía «2a».
- [ ] Sen probar: a xanela do escritorio; un `.lua` noutro dominio real; o lote cos 38 ficheiros.

## Relacionado
[decisións](../sdd/decisions.md) · [campo Problemas](problemas-usabilidade.md) · [compilación dos formularios](formularios-compilacion-loop.md)
