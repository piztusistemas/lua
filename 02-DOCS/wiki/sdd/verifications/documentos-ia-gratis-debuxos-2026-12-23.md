---
type: verification
title: Verification — debuxos e botón de documentos-ia-gratis — 2026-12-23
description: Botón na barra, resposta nun só cadro e debuxos en LaTeX.
tags: [sdd, verification, ia]
timestamp: 2026-12-23T18:00:00Z
topic: sdd
slug: documentos-ia-gratis
source_state: árbore do commit que engade este ficheiro
---

# Verification — debuxos e botón — 2026-12-23

## Stack gate
- Go: 583 pasan, 5 saltan, 0 fallan. `grafico`, `web` e `edicion`: pasan. Vitest: 1065. `gofmt` e `go vet`: limpos. `make web`: compila.

## Criterios
- [x] O botón vai debaixo de Módulos e abre o camiño — test e navegador.
- [x] Resposta nun só cadro — 10 de 10 respostas reais de Claude (haiku e sonnet).
- [x] Debuxos en LaTeX — 10 respostas en `testdata/ia/debuxos`, compiladas a PDF sen avisos; dúas, tamén na web.
- [x] Debuxos con ordes perigosas: quedan fóra e pídese a corrección — test con 17 casos.
- [ ] O mesmo en ChatGPT, Gemini e DeepSeek: sen probar.

## Verdict: FAIL — só falta a proba nos outros chats.
