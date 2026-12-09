---
type: plan
title: Plan — Enunciado WYSIWYG
description: Como se fai a caixa de enunciado con texto e fórmulas compostas, a barra e os atallos da calculadora, gardando o mesmo Markdown.
tags: [sdd, plan, problemas, formularios, formulas, wysiwyg]
timestamp: 2026-12-09T08:40:00Z
topic: sdd
slug: enunciado-wysiwyg
status: feito (2026-12-09)
---

# Plan — Enunciado WYSIWYG

> Spec: [enunciado-wysiwyg](../specs/enunciado-wysiwyg.md) · Constitución 3.2, 3.3, 6.1.

## Arquitectura
Dúas pezas novas en `frontend/src/formularios/`:

| Peza | Que fai | Proba |
|---|---|---|
| `enunciado-modelo.js` | Puro. `segmentos(md)` parte o Markdown en texto, negriña, cursiva, fórmula (co texto orixinal, `orixe`), variable `{m}` e bloque de código; `aMd(segmentos)` volve ao mesmo texto. | Ida e volta exacta. |
| `enunciado-editor.js` | A caixa (`contenteditable`). Pinta os segmentos, le o DOM de volta a Markdown, leva o cursor en posicións do Markdown, desfacer propio, a barra e os atallos. | jsdom (sen MathLive). |

## Decisións de deseño
1. **A fonte manda (3.3).** A caixa nunca garda HTML: en cada cambio léase o DOM e sae Markdown. Unha fórmula que non se tocou devolve o seu texto orixinal (`data-orixe`), así que abrir e gardar non cambia nin un espazo (`$ {m} $` incluído).
2. **Fórmulas en repouso con KaTeX, editándose con MathLive.** Cada fórmula é un `span` non editable co KaTeX. Ao entrar nela (clic, → ou ←, barra, atallo) cámbiase por un `<math-field>`; ao saír, volve a KaTeX. Así hai un só MathLive vivo por caixa, aínda que haxa 80 fórmulas no formulario.
3. **Saltos de liña coma texto** (`white-space: pre-wrap`, Intro mete `\n`) e un `<br>` final de garda que non se le.
4. **Desfacer propio** (instantáneas de Markdown + cursor, agrupadas por segundo), porque o desfacer do navegador rompe ao tocar o DOM á man.
5. **A caixa ten `value`, `selectionStart` e `setSelectionRange`**, coma un textarea: o repintado do formulario (`editor.js`) segue a gardar e poñer o foco sen saber que é outra cousa.
6. **Barra**: os `FORMATOS` da calculadora (a⁄b, xⁿ, x², xᵢ, √, ⁿ√, |x|, (x), n!, matriz, π, e, i, ∞), negriña e cursiva, «Máis símbolos…» (o editor de fórmulas co resto da paleta) e «Ver o texto» (o textarea de antes, en mono).

## Tarefas
| # | Tarefa | Feito cando |
|---|---|---|
| T1 | `enunciado-modelo.js` + tests de ida e volta | Os enunciados de exemplo volven iguais. |
| T2 | `enunciado-editor.js`: pintar, ler, cursor, desfacer, pegar, negriña | Tests jsdom verdes. |
| T3 | Fórmulas: activar MathLive, saír con →/←/Intro/Esc, atallos e barra | Probado no navegador (web). |
| T4 | Integrar en `problemas.js` (substitúe o textarea; «Ver o texto»; clic na vista) e foco en `editor.js` | `problemas.test.js` verde. |
| T5 | CSS, claves en gl/es/en/pt, axuda, decisión | `npm test` verde; claves nos catro. |
| T6 | `make web` e proba no navegador | Captura coa fórmula composta na caixa. |

## Verificación (2026-12-09)
- `npm test`: 66 ficheiros, 945 tests en verde (13 novos: `enunciado-modelo`, `enunciado-editor`, `formulas-modelo`, `problemas`).
- Ida e volta: os 42 textos reais das exportacións locais (37 con fórmulas) volven idénticos.
- Claves: `gl`, `es`, `en` e `pt` coas mesmas 1993 claves.
- Web (`make web`, Chrome): as fórmulas existentes vense compostas na caixa; Ctrl+F, →, √ da barra, Intro e Esc para saír, `$x` escrito rápido, Ctrl+B, Ctrl+Z e «Ver o texto» probados no proxecto Matemáticas cunha pregunta de proba (xa borrada).
- Erros atopados e arranxados na proba real: o KaTeX facía reconstruír a caixa en cada tecla (test que fallaba antes); o desfacer perdíase ao repintar o formulario (test); as teclas rápidas despois de `$` ían ao texto mentres MathLive se montaba (sen test unitario: precisa MathLive; probado no navegador).

## Pendente
- Probar no escritorio (WebKit en macOS e WebKitGTK en Linux): a spec pídeo e aquí só se probou Chrome.
