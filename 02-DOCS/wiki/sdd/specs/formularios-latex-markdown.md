---
type: spec
title: Spec — Encher un formulario con Markdown ou LaTeX e que se compile ben
description: WHAT e WHY de que todos os campos de texto dun formulario entendan Markdown completo, fórmulas e LaTeX cru detectado só, e de que un LaTeX con erros non rompa o PDF.
tags: [sdd, spec, formularios, latex, markdown, xerar]
timestamp: 2026-12-09T10:30:00Z
topic: sdd
slug: formularios-latex-markdown
status: approved in autopilot (usuario, 2026-12-09)
---

# Spec — Encher un formulario con Markdown ou LaTeX e que se compile ben

> Slug: `formularios-latex-markdown` · Status: approved · Creada: 2026-12-09
> Herda: [constitution](../constitution.md) (3.3 fórmulas en LaTeX e unha soa fonte; 5.3 LaTeX sen `--shell-escape`; 6.2 erros que din que facer).
> Relacionadas: [enunciado-wysiwyg](enunciado-wysiwyg.md), `formulario_latex.go`, `formulario_bloques.go`, `parseMarkdownCrono`.

## Problem & why
O usuario quere (2026-12-09) «que un usuario poida encher un formulario con código LaTeX ou Markdown e Lúa os compile ben ao xerar».

Hoxe (proba do 2026-12-09):

| Escrito | Texto longo | Texto curto e celas |
|---|---|---|
| Negriña, cursiva, títulos, listas, citas, ligazóns | ben | sae literal (`**`, `##`) |
| Fórmulas `$…$`, `$$…$$` | ben | sae literal |
| `` `código` `` e bloques de código | quedan as comiñas | literal |
| Táboas Markdown | todo nunha liña | literal |
| LaTeX cru (`\textbf{}`, `\begin{tabular}`) | escápase: sae o código | escápase |

Quen sabe LaTeX non pode usalo, e quen escribe Markdown ve marcas no PDF.

## Cost of not building it
- Os documentos saen con `**`, `$` ou `\textbf` á vista, ou hai que retocar o `.tex` a man despois de xerar.
- As táboas e as fórmulas dos campos curtos non se poden facer.

## Goals
1. **Todos os campos de texto** (longo, curto e as celas das táboas) entenden o mesmo:
   - Markdown completo: negriña, cursiva, títulos, listas, citas, ligazóns, código en liña e en bloque, táboas;
   - fórmulas `$…$`, `$$…$$`, `\(…\)`, `\[…\]`;
   - LaTeX cru.
2. **O LaTeX cru detéctase só**, sen marcalo: un comando (`\algo`, cos seus `{…}` e `[…]`) ou un entorno (`\begin{x} … \end{x}`) vai ao documento tal cal. O resto do texto escápase coma agora (un `%`, `&` ou `#` solto segue a saír ben).
3. **Un LaTeX con erros non rompe o PDF.** Se o documento non compila por un anaco de LaTeX cru, ese anaco sae coma texto tal cal e o PDF xérase igual. Lúa avisa: que campo, que anaco e o erro.
4. **Seguridade:** o LaTeX cru non pode ler nin escribir ficheiros nin cambiar como le TeX o texto (`\input`, `\include`, `\openin`, `\openout`, `\write`, `\read`, `\catcode` e semellantes). Eses anacos saen coma texto, cun aviso (constitución 5.3).

## Non-goals / out of scope
- Paquetes LaTeX novos que o usuario pida (`\usepackage` dentro dun campo): non se aceptan; avísase.
- Cambiar a interface dos campos (os campos curtos seguen a ser unha liña).
- DOCX, ODT e a exportación Markdown (MD): sen cambios (o LaTeX cru e as táboas saen coma texto, coma hoxe).
- O campo de problemas: xa ten o seu propio camiño (enunciado e solución).

## Users & context
O profe ou quen enche un formulario: uns escriben Markdown (ou péganno da IA), outros saben LaTeX e queren unha táboa ou un entorno propio. O formulario pode vir doutra persoa (un `.lua`).

## Acceptance criteria
1. Un texto curto con `**forte** e $x^2$` sae en negriña e coa fórmula composta.
2. Unha táboa Markdown nun texto longo, nun curto ou nunha cela sae coma táboa.
3. `` `código` `` sae en letra mono; un bloque ```` ``` ```` sae coma bloque de código, tamén dentro dun dato da ficha.
4. `\textbf{x}`, `\begin{tabular}{cc} a & b \end{tabular}` e `\begin{equation}…\end{equation}` saen compostos.
5. `50% & #3` (sen LaTeX) segue a saír tal cal.
6. Un `\begin{tabular}` sen pechar, ou `C:\Usuarios\ana`, non rompe o PDF: sae coma texto e hai un aviso co campo.
7. `\input{/etc/hosts}` sae coma texto e avisa.
8. O mesmo na web (busytex) e no escritorio.
9. As mensaxes novas teñen clave en `gl`, `es`, `en` e `pt`.

## Riscos
- A detección automática pode tomar coma LaTeX algo que non o é (rutas de Windows, `\n` copiado dun programa). Garda: a comprobación do criterio 6.
- Volver compilar cando un anaco falla leva tempo: só se fai cando hai erro, e cun máximo de intentos.
- Os bloques (táboas, código, entornos) dentro dos datos da ficha van nun argumento de macro: o código non pode usar `verbatim`.

## Clarify (usuario, 2026-12-09)
1. **LaTeX cru**: detectado só (non bloque ```latex nin opción por campo).
2. **Campos**: todos, completo (texto longo, curto e celas).
3. **Erros**: avisar e sinalar; o anaco sae coma texto e o PDF xérase.
4. (Autopilot) As saídas DOCX, ODT e MD quedan coma hoxe: o cambio é para o PDF e o .tex.
