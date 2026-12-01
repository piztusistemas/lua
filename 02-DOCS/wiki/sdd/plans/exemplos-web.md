---
type: plan
title: Plan — Proxectos de exemplo na Lúa web
description: Como se constrúe exemplos-web: Go decide e mete, o navegador lista e trae os ficheiros, o inicio amosa a sección.
tags: [sdd, plan, web, proxectos, exemplos]
timestamp: 2026-12-01T19:00:00Z
topic: sdd
slug: exemplos-web
status: planned
---

# Plan — Proxectos de exemplo na Lúa web

> Spec: [exemplos-web](../specs/exemplos-web.md) · Constitución v1.2.1 · Modo: autopiloto ata deixalo probable en localhost.

## Arquitectura (revisada: sen interface nova)
- **Go (común, `lua/lua/exemplos.go`)**: `App.sincronizarExemplos(fonte)` ao arrincar na web (`app.go`, antes de que o frontend lea nada). Para cada `.lua` da lista cuxa (ficheiro, pegada) non está no rexistro `exemplos-recibidos.json` (configuración de Lúa), tráeo e méteo con `meterPaqueteCon(…, senBoveda=true)` (Trasladar); se entra, anótao. Un fallo non para os demais e non se anota (reinténtase). Sen métodos novos para o frontend, sen bindings novos.
- **Fonte**: `fonteExemplos` (nil no escritorio); `exemplos_web.go` pona na web e fala con `luaWeb.exemplos`.
- **Navegador (`frontend/src/plataforma/web/exemplos.js`)**: lista `exemplos/` (JSON do autoindex de nginx ou HTML de calquera listado; reserva `exemplos/indice.json`), pegada (ETag, ou data|tamaño; con JSON de nginx, mtime|size), trae os bytes; tempo máximo 8 s por petición.
- **Despregamento**: `make web` exclúe `dist-web/exemplos/` do rsync; README con nginx `autoindex`/Apache `Indexes`.

## Tarefas
| # | Tarefa | Comprobación |
|---|---|---|
| 1 | `exemplos.go` + tests (entra sen bóveda, unha soa vez, borrado non volve, versión nova ao carón, danado non para os demais, escritorio nada) | `go test -run Exemplo` verde |
| 2 | `exemplos_web.go` + chamada en `app.go` | `GOOS=js GOARCH=wasm go build` |
| 3 | `plataforma/web/exemplos.js` + test | vitest verde |
| 4 | Clave `go.exemplos.erro` en gl/es/en/pt | tests de idiomas verdes |
| 5 | Makefile e README | `make web` conserva `dist-web/exemplos` |
| 6 | Verificación: gofmt/vet/test, npm test, `make web`, proba en localhost con Clima.lua e Matemáticas.lua | criterios da spec |
