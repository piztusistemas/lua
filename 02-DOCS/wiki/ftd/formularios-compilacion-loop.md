---
author: Martín Pardiñas
branch: main
status: in-progress
---
# Formularios: do dato ao PDF sen LaTeX sen compilar

## Intent
Ás veces a ventá dereita amosaba código LaTeX sen compilar e outros fallos. Fíxose un loop de 10 voltas (edición, xeración, comprobación) cun documento completo e con outros en galego, español, inglés e portugués.

## Scope
- Dentro: o PDF dos formularios, no escritorio e na web.
- Decidido polo usuario (2026-12-13): entran todas as melloras, e ` ```latex ` segue amosándose coma código.
- Fóra: Word e ODT (deixan fórmulas sen compoñer, xa pasaba antes), cronograma e actas.

## Checklist
- [x] Un erro queda no seu anaco (`formulario_recuperar.go`). Proba: `TestFormularioMoitosErrosNonEstraganOBo`.
- [x] Paquetes segundo o uso (`formulario_paquetes.go`). Proba: `TestPaquetesSegundoOUso`.
- [x] Descoidos de LaTeX (`formulario_latex_arranxos.go`). Proba: `TestLatexDosCampos`.
- [x] Markdown completo (`formulario_markdown.go`, `formulario_markdown_lina.go`). Proba: `TestMarkdownDosCampos`.
- [x] Problemas con LaTeX (`edicion/xerar/markdown.go`). Proba: `TestProblemasConLatexEMarkdown`.
- [x] Lingua do documento (`formulario_lingua.go`). Proba: `TestLinguaDoTexto`.
- [x] Signos Unicode (`edicion/latex/signos.go`). Proba: `TestSignosUnicodeNosCampos`.
- [x] Documentos enteiros e clase `exam` (`formulario_documento_latex.go`). Proba: `TestDocumentoExam`.
- [x] Web: un PDF cortado non vale (`plataforma/web/latex.js`). Proba: `latex.test.js`, fallaba antes.
- [x] Web: `tex-text.tec` en `tl/41` (`web/busytex/tl.cjs`). Proba: `make web` e navegador.
- [x] Todo xunto: `TestCompilarDocumentoCompletoReal` (`testdata/documento_completo.json`).
- [ ] Probar enchendo o formulario á man, no escritorio e na web.

## Evidence
- Escritorio: de non dar PDF (43 s, uns 60 anacos coma texto) a 5 páxinas nuns 5 s; só quedan en texto os 3 erros postos á mantenta.
- `go test` de `lua/lua` e `edicion` en verde; `npx vitest run`: 953 tests.
- Web (`make web`, Chrome, chamando a `XerarInformeCronograma`): o documento completo, 5 páxinas en 24 s. Un documento de 4 páxinas cun erro na 3 dá 4 páxinas e un aviso; en piztu.org daba 2 sen avisar.

## Next
- Publicar a web. Despois, levar paquetes e lingua ás fórmulas de Word e ODT.
