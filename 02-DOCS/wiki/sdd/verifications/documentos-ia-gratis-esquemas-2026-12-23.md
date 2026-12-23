---
type: verification
title: Verification — esquemas nos exercicios e exemplos de documentos-ia-gratis — 2026-12-23
description: Un esquema por exercicio cando axuda, e exemplos máis completos.
tags: [sdd, verification, ia]
timestamp: 2026-12-23T18:00:00Z
topic: sdd
slug: documentos-ia-gratis
source_state: árbore do commit que engade este ficheiro
---

# Verification — esquemas nos exercicios e exemplos — 2026-12-23

## Stack gate
- Go: 591 tests, 586 pasan, 5 saltan, 0 fallan. `grafico`, `web` e `edicion`: pasan. Vitest: 1065. `gofmt` e `go vet`: limpos. `make web`: compila.

## Criterios
- [x] Esquema sen pedilo — 12 respostas reais de Claude (haiku e sonnet) a peticións que non falan de debuxos. Forzas, Ohm, fraccións e xeometría: 42 de 44 exercicios con esquema. Mestura con ecuacións: 5 de 12. Verbos: 1 de 10.
- [x] Exemplos novos nos 4 idiomas — 24 respostas reais, todas nun só cadro e con debuxos; os 24 PDF compilan sen avisos.
- [x] «Usar un exemplo» na web, ata o PDF — apuntamentos da célula, 6 s.
- [ ] ChatGPT, Gemini e DeepSeek: sen probar.

## Fallos atopados e arranxados
- «Retículo\\endoplasmático» líase coma a orde `\end` e o debuxo quedaba fóra.
- Unha etiqueta de circuíto con «V = ?» non compilaba.
- As coordenadas dun debuxo e o «× 100» contaban como cifras alleas no informe.

## Capas no ejecutadas
- **HERRAMIENTA-AUSENTE** — govulncheck: non se executou.
- **NO-APLICA** — app de escritorio: o usuario pediu só a web.

## Verdict: FAIL — só falta a proba nos outros chats.
