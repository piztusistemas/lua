---
type: verification
title: Verificación — formularios-compilacion-loop — 2026-12-13
description: Porta do proxecto e tarefas do FTD da compilación dos formularios.
tags: [sdd, verification]
timestamp: 2026-12-13T23:00:00Z
topic: sdd
slug: formularios-compilacion-loop
source_state: a07d56c0 (dirty; o estado que vai no commit seguinte)
---

# Verificación — formularios-compilacion-loop — 2026-12-13

## Porta do proxecto
- `gofmt -l`, `go vet ./...`, `go test -count=1 ./...` en `edicion`, `lua/lua` e `buxo`: PASS.
- `npm test` en `lua/lua/frontend`: PASS, 67 ficheiros e 953 tests.

## Tarefas ([FTD](../../ftd/formularios-compilacion-loop.md))
- [x] As dez melloras e o documento completo: tests nomeados no FTD, en verde.
- [x] Web: `make web` e Chrome. Documento completo, 5 páxinas; o documento cun erro na páxina 3 sae coas 4.
- [ ] Encher o formulario á man, no escritorio e na web: SEN VERIFICAR.

## Capas non executadas
- **HERRAMIENTA-AUSENTE** — staticcheck, golangci-lint, govulncheck: non instalados; non correu nada no seu lugar.
- **SUSTITUIDA** — interface: chamouse a `XerarInformeCronograma` desde a páxina. Non detecta fallos entre a caixa de texto e a xeración.

## Achados descartados
- Ningún.

## Veredicto: FAIL — porta en verde, queda 1 punto aberto (proba á man).
