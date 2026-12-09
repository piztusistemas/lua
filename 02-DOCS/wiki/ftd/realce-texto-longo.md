---
author: Martín Pardiñas
branch: main
status: done
---
# Cores de LaTeX e Markdown no texto longo dos formularios

## Intent
Cando un campo de texto longo leva LaTeX ou Markdown, o usuario quere ver o código con cores (coma en VS Code) para distinguir ben as etiquetas.

## Scope
- Dentro: os campos «Texto longo» dos formularios (`formularios/editor.js`, tamén nas celas de táboa).
- Como: o `textarea` segue sendo o control (desfacer, selección, corrector), coa letra transparente; detrás, unha capa coas mesmas clases pinta o mesmo texto con cores (`formularios/realce.js`). Só cambia a cor, nunca o ancho da letra. A caixa medra co texto, así non hai desprazamento que sincronizar.
- Recoñece: comandos, entornos, `[opcións]`, chaves, escapes (`\%`, `\_`), fórmulas (`$…$`, `$$…$$`, `\(…\)`, `\[…\]`) e o Markdown de títulos, listas, citas, táboas, código, negriña, cursiva e ligazóns.
- Fóra: o enunciado dos problemas (ten a súa caixa WYSIWYG), o campo de texto curto e o editor de fluxo.

## Checklist
- [x] Tests que fallan antes (sen módulo): `realce.test.js`, 5 tests. O texto da capa é idéntico ao do textarea; clases de cada peza; HTML escapado; repinta ao escribir.
- [x] Módulo `realce.js` e conexión en `editor.js`. Proba: `npx vitest run` → 67 ficheiros, 950 tests en verde.
- [x] CSS en `formularios.css` (cores `oklch`, capa con `pointer-events: none`, sen kerning nin ligaduras nas dúas capas).
- [x] `make web` e proba en Chrome cunha páxina temporal co CSS construído (xa borrada).

## Evidence
- Chrome: a capa e o textarea teñen os mesmos estilos computados (letra, tamaño, interliñado, recheo, bordo, ancho), a mesma posición e o mesmo alto (381 px, sen desprazamento). Ao escribir `Novo \emph{texto} con $y$` repíntase e o cursor cae no seu sitio.
- Captura co documento do usuario: comandos en azul, entornos en violeta, opcións en ocre, fórmulas en granate, Markdown coloreado.

## Next
- Probar no escritorio (WebKit) cando se probe o enunciado WYSIWYG.
