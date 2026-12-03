---
type: ftd
title: Plantilla como cartafol de texto editable
timestamp: 2026-12-03T00:00:00Z
status: feito
---

# Plantilla como cartafol de texto editable

## Intención

O `.lua` é un ZIP, e os editores amosan lixo ao abrilo. O usuario quere editar as
plantillas directamente (con outra IA ou cun editor) e volvelas meter en Lúa.

## Alcance

- «📝 Exportar para editar» en cada plantilla da biblioteca. No escritorio crea un
  cartafol; na web descarga ese cartafol nun `.zip`.
- O cartafol leva `maqueta.tex`, `portada.tex`, `sinatura.tex`, `estilo.tex`,
  `introducion.md` e `markdown.md` (só os que teñen texto), `plantilla.json` (UTF-8,
  sen escapes), `imaxes/` e `LEME.md`, que explica o formato a quen o edite.
- «📂 Importar cartafol» na barra. Se o cartafol vén dunha plantilla que existe,
  pregunta se a substitúe (mesma id; as imaxes quedan coma no cartafol) ou se a mete
  como nova.
- A lóxica vai en `edicion/plantilla/cartafol.go` (constitución 1.3); en Lúa,
  `plantillas_cartafol*.go`.

## Lista

- [x] Formato de ida e volta, UTF-8, CRLF e BOM tolerados, raíz «.» (test en edicion).
- [x] Exportar, editar e importar: substituír e crear nova; un LaTeX sen {{CORPO}} non estraga a gardada (test en Lúa).
- [x] Botóns e claves nos catro idiomas; bindings xerados; compila para wasm.
- [ ] Proba á man: exportar, mellorar cunha IA externa e volver importar.

## Evidencia

`go test ./...` en edicion ok; `go test .` en Lúa ok; vitest 709/709; vite build ok (2026-12-03).

## Seguinte paso

O usuario próbao na web ou no escritorio.
