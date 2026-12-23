---
type: verification
title: Verification — documentos-ia-gratis — 2026-12-23
description: Que se probou de «Crear con IA gratis» e que queda aberto.
tags: [sdd, verification, ia]
timestamp: 2026-12-23T18:00:00Z
topic: sdd
slug: documentos-ia-gratis
source_state: 815925c8 (só con ficheiros alleos sen seguimento)
---

# Verification — documentos-ia-gratis — 2026-12-23

## Stack gate
- `go test` de `lua/lua`: 579 pasan, 5 saltan, 0 fallan. `grafico`, `web` e `edicion`: pasan. `gofmt` e `go vet`: limpos.
- Vitest: 1065 pasan. `make web`: compila.

## Criterios con proba
- [x] Camiño completo sen clave nos tres tipos, ata o PDF — navegador, web local.
- [x] Resposta rodeada de texto, cortada, con erros, baleira ou coa petición pegada — tests, e navegador (cortada, con erros, petición).
- [x] Peticións en gl, es, en e pt — 32 respostas reais en `testdata/ia/idiomas`.
- [x] Variantes con números distintos e solucións calculadas — tests con 25 sementes.
- [x] Vimianzo: +0,66 °C por década, 26 puntos — test e navegador.
- [x] Cifras alleas marcadas; datos da IA con aviso na pantalla e non no PDF — tests, navegador.
- [x] Frases curtas e sen palabras técnicas nos catro idiomas — test.

## Sen proba
- [ ] 5 persoas con pouca soltura, 4 en menos de 5 minutos.
- [ ] As 36 probas en ChatGPT, Gemini, Claude e DeepSeek gratuítos.
- [ ] Rúbrica con subtáboa: é da entrega 3, sen facer.
- [ ] O alumno abre na web o `.lua` compartido deste xeito (só se comprobou a descarga).
- [ ] Portapapeis real, Safari e Firefox; app de escritorio; saída a Word, ODT e Markdown.

## Capas non executadas
- **HERRAMIENTA-AUSENTE** — auditoría de vulnerabilidades (govulncheck): non se executou.
- **SUSTITUIDA** — portapapeis: simulouse o pegado; non detecta bloqueos do navegador.

## Verdict: FAIL — o código está verde, pero quedan criterios sen proba. Vale para probalo, non para dalo por pechado.
