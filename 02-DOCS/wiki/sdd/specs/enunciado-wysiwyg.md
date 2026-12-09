---
type: spec
title: Spec — Enunciado WYSIWYG: texto e fórmulas na mesma caixa
description: WHAT e WHY dunha caixa de enunciado onde o texto se escribe coma texto e as fórmulas se ven xa compostas, coa barra de iconas e os atallos da calculadora, sen escribir $.
tags: [sdd, spec, problemas, formularios, formulas, wysiwyg]
timestamp: 2026-12-09T08:10:00Z
topic: sdd
slug: enunciado-wysiwyg
status: approved (usuario, 2026-12-09) + clarify
---

# Spec — Enunciado WYSIWYG: texto e fórmulas na mesma caixa

> Slug: `enunciado-wysiwyg` · Status: approved · Creada: 2026-12-09
> Herda: [constitution](../constitution.md) (3.2 catro idiomas; 3.3 o texto con $LaTeX$ é a fonte da verdade; 6.1 todo co teclado).
> Relacionadas: [problemas-calculadora](problemas-calculadora.md), `formularios/problemas.js`, `formularios/editor-formulas.js`, a barra de formato da calculadora (`calculadora/modelo.js`, `FORMATOS`).

## Problem & why
O usuario di (2026-12-09): «Cando insiro un enunciado non se visualiza con notación matemática».

Hoxe o enunciado é unha caixa de texto plano:
- unha fórmula só se compón se vai entre `$…$`; `x>=y-4` ou `sqrt(3)` quedan coma texto;
- a fórmula compoñida vese só na vista de debaixo, non onde se escribe;
- para escribir unha fórmula hai que saber LaTeX ou abrir o diálogo «Editor de fórmulas» (Ctrl+M), que tapa o enunciado.

A calculadora ten unha barra de iconas (a⁄b, xⁿ, x², xᵢ, √, ⁿ√, |x|, π, ∞…) e atallos (Ctrl+F, Ctrl+R, Ctrl+H, Ctrl+L, «/») que fan rápido escribir fórmulas. O usuario quere iso no enunciado, e poder escribir texto ou fórmulas indistintamente na mesma caixa, coma en Word ou CalcMe.

## Cost of not building it
- Os enunciados escríbense sen notación matemática (texto plano), e así saen no PDF.
- Escribir un exame con fórmulas segue a ser lento: diálogo, LaTeX ou vista separada.

## The cheapest alternative
Manter a caixa de texto e engadir só a barra e os atallos (escriben `$…$` por ti). Descartada polo usuario o 2026-12-09: quere ver as fórmulas compostas na propia caixa.

## Goals
1. **Unha soa caixa**: o texto escríbese coma texto; cada fórmula vese xa composta, no seu sitio da liña, e edítase alí mesmo.
2. **Barra de iconas** enriba da caixa, coas da calculadora. Un clic mete o modelo (fracción, raíz…) na fórmula onde está o cursor. Se o cursor está no texto, crea unha fórmula nova co modelo dentro.
3. **Atallos de teclado**, os mesmos ca na calculadora e no editor de fórmulas:
   - Ctrl+F fracción, Ctrl+R raíz, Ctrl+H potencia, Ctrl+L subíndice (desde o texto crean unha fórmula);
   - `$` ou Ctrl+M no texto abre unha fórmula baleira;
   - dentro da fórmula, «/» fai fracción co que hai antes;
   - → ao final da fórmula (ou ← ao principio) volve ao texto.
4. **A fonte non cambia**: o que se garda segue a ser o mesmo Markdown con `$…$` e `$$…$$` (constitución 3.3). Os enunciados que xa existen ábrense ben, e o PDF, a IA, Maxima e «Editar na calculadora» seguen igual.
5. **Variables**: `{m}` vese coma unha pastilla, no texto e dentro das fórmulas, e segue a funcionar igual (fixa ou variable).

## Non-goals / out of scope
- Cambiar o formato gardado, o PDF ou o cálculo das variables.
- A caixa da solución e as celas de texto da calculadora (poden vir despois co mesmo compoñente; Clarify 1).
- Un editor de Markdown enriquecido completo (táboas, títulos, imaxes dentro do texto).

## Users & context
O profe que escribe as preguntas dun exame ou dunha folla de problemas, no escritorio e na web.

## What the user can do
- Escribir «Calcula » e premer Ctrl+F: aparece unha fracción con dous ocos; escribe 2, → 3, → e segue escribindo texto.
- Premer a icona √ coa caixa en texto: créase unha fórmula coa raíz.
- Facer clic nunha fórmula xa escrita e cambiala alí mesmo.
- Pegar texto con `$…$` (por exemplo, da IA): as fórmulas aparecen compostas.
- Ver e editar a fonte (`$…$`) cun botón «Ver o texto», para quen o prefira.
- Desfacer (Ctrl+Z) dentro da caixa.

## Acceptance criteria
1. Un enunciado gardado con `Texto $\frac{1}{2}$ máis texto` ábrese coa fracción composta dentro da caixa, entre o texto.
2. Escribir, crear fórmulas e editalas na caixa garda exactamente o Markdown equivalente: abrir e gardar sen tocar nada non cambia nin un carácter (proba de ida e volta con todos os enunciados de exemplo).
3. Cada icona da barra e cada atallo (Ctrl+F/R/H/L/M, `$`, «/») fai o descrito en Goals, desde o texto e desde unha fórmula.
4. → e ← entran e saen das fórmulas sen rato.
5. `$$…$$` vese centrada na súa liña; `**negriña**`, listas e bloques ```` ```tikz ```` consérvanse: negriña e cursiva vense aplicadas (Ctrl+B, Ctrl+I), as listas son liñas con «- » ou «1. » e os debuxos tikz, un bloque de código (Clarify 2).
6. `{m}` vese coma pastilla e, se cambia a fixa/variable, a vista de valores actualízase coma hoxe.
7. Os textos novos teñen clave en `gl`, `es`, `en` e `pt`.
8. Funciona na versión web e no escritorio.

## Riscos
- Pegar, desfacer e o cursor nunha caixa editable con fórmulas dentro son delicados: a proba de ida e volta (AC 2) é a garda.
- MathLive dentro dunha caixa editable: comprobar foco e teclado en Chrome, Safari (WebKit do escritorio macOS) e WebKitGTK.

## Clarify (usuario, 2026-12-09)
1. **Alcance**: só o enunciado. A solución e a calculadora quedan para despois.
2. **Markdown**: negriña e cursiva reais (Ctrl+B, Ctrl+I); listas coma liñas; tikz coma bloque de código.
3. **Vista de debaixo**: mantense sempre, coma agora, cos valores das variables.
