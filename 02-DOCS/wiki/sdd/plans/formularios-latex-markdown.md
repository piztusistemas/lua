---
type: plan
title: Plan — Formularios con Markdown e LaTeX
description: Como os campos dos formularios pasan Markdown completo, fórmulas e LaTeX cru ao PDF, e como un LaTeX con erros sae coma texto.
tags: [sdd, plan, formularios, latex, markdown]
timestamp: 2026-12-09T11:10:00Z
topic: sdd
slug: formularios-latex-markdown
status: autopilot
---

# Plan — Formularios con Markdown e LaTeX

> Spec: [formularios-latex-markdown](../specs/formularios-latex-markdown.md).

## Arquitectura
- **Un analizador con opción.** `parseMarkdownCrono` (cronograma, actas, DOCX, ODT) non cambia. `parseMarkdownFormulario` usa o mesmo código cunha opción que engade: táboas, bloques de código, `código` en liña e LaTeX cru (comandos con argumentos; entornos `\begin…\end`, tamén de varias liñas).
- **Tipos novos** en `cronoBloque` (`cronoTaboa`, `cronoCodigo`, `cronoCru`) e en `cronoTramo` (`Codigo`, `Cru`). Só os crea o analizador dos formularios; as outras saídas non os ven.
- **`rexistroCru`** (no `escritorImaxesCrono` do documento): numera cada anaco cru e escríbeo entre comentarios `%LUACRU n` … `%/LUACRU n`. Os anacos perigosos (`\input`, `\write`, `\catcode`…) e os desactivados saen escapados coma texto.
- **Valores curtos e celas**: unha liña sen sintaxe de bloque compónse en liña (cos `\newline` de sempre); se ten bloques (táboa, lista, código, entorno), vai enteira coma bloques.
- **Volta atrás**: `compilarFormulario` compila; se falla e hai anacos crus, le a liña do erro no log, atopa o anaco que a contén (ou o último antes dela), desactívao e volve compilar. Máximo 4 intentos; despois, todos coma texto. Cada anaco desactivado dá un aviso co campo e o erro.
- O código vai en `\texttt` liña a liña (non `verbatim`: ten que caber nun argumento de macro). As táboas, en `tabular` con columnas `p` iguais.

## Tarefas
| # | Tarefa | Feito cando |
|---|---|---|
| T1 | Analizador con opción + tipos novos (tests de parse) | Tests verdes; os do cronograma e actas, sen cambios. |
| T2 | Escritor LaTeX: táboa, código, cru (rexistro, marcas, perigosos) | Tests de saída. |
| T3 | `formulario_latex.go`: ficha, celas, listas e texto longo polo camiño novo; o campo de cada anaco | Tests de `latexFormulario`. |
| T4 | Volta atrás en `compilarFormulario` + avisos traducidos | Test con xelatex real (Skip se falta). |
| T5 | Claves gl/es/en/pt, decisión, proba de extremo a extremo no escritorio e na web | PDF xerado cos exemplos da spec. |

## Verificación (2026-12-09)
- `go test ./...` en `lua/lua`: todo en verde (13 tests novos en `formulario_marcado_test.go`), `gofmt` e `go vet` limpos.
- Os tests do cronograma, actas e calculadora non cambian: `parseMarkdownCrono` segue igual (`TestParseCronoSenCambios`).
- Compilación real (xelatex no escritorio, `TestCompilarFormularioCruQueFalla`): `C:\Usuarios\ana` e un `\begin{tabular}` sen pechar non deixan sen PDF; o `\textbf{ben}` do mesmo campo segue cru; tres avisos co campo.
- Web (`make web`, Chrome, busytex): curto con `\textbf`, `$x^2$` e `C:\Usuarios\ana`; longo con táboa, código, `equation` e `\input{/etc/hosts}`; cela con `50% & #3` e `` `cod_e` ``. PDF correcto e avisos para `\Usuarios`, `\ana` e `\input`.
- Claves: `gl`, `es`, `en` e `pt` coas mesmas claves (5 novas `go.formulario.cru_*`).
- Erros atopados na proba real e arranxados con test que fallaba antes:
  - o erro dun argumento de `\formdato` dáse na liña onde pecha o macro: o anaco escóllese polo comando que nomea o log (`TestAnacoQueFallaPoloComando`);
  - o espazo despois dun anaco cru perdíase («**ben**e»): a marca de peche remata en `{}` (comprobado con `pdftotext`).

## Límites coñecidos
- Un comando que existe pero se usa mal (p. ex. `\frac{1}` en texto) pode desactivar o anaco equivocado se o log non nomea ningún comando; despois de 4 intentos todos os anacos crus saen coma texto, así que o PDF sae igual.
- A vista previa HTML do formulario non compón LaTeX cru: vese o texto tal cal.

## Documento LaTeX enteiro nun campo (2026-12-09, informe do usuario)
- **Fallo:** un documento completo (`\documentclass`, `\usepackage`, `\begin{document}`…) saía todo coma texto, porque eses comandos están na lista de bloqueados.
- **Arranxo:** se un campo ten `\begin{document}`, Lúa usa o corpo co seu propio preámbulo. Garda `\title`, `\author` e `\date` (para `\maketitle`) e avisa do que ignora (`\documentclass` e os paquetes).
- **Probas:** `TestLatexFormularioDocumentoCompleto` e `TestCompilarFormularioDocumentoCompleto` (xelatex + pdftotext), co texto do usuario; os dous fallaban antes. Web: o mesmo texto dá o PDF co título, as seccións e a lista.
