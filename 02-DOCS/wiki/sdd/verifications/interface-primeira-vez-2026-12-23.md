---
type: verification
title: Verification — interface para quen abre Lúa por primeira vez — 2026-12-23
description: Inicio, entradas de IA, barras, asistente «Crear con IA», Importar / Exportar e Rexistro.
tags: [sdd, verification, interface]
timestamp: 2026-12-23T20:40:00Z
topic: sdd
slug: interface-primeira-vez
source_state: árbore do commit que engade este ficheiro
---

# Verification — interface-primeira-vez — 2026-12-23

O encargo trouxo os seus criterios; as decisións están en [decisions](../decisions.md). Non hai spec á parte.

## Stack gate
- Go: 586 pasan, 5 saltan, 0 fallan; ningún test perdido. `grafico`, `web` e `edicion`: pasan. `gofmt` e `go vet`: limpos.
- Vitest: 1080 pasan (antes 1065). Tres tests cambiaron de nome co comportamento. `make web`: compila.

## Criterios
- [x] Sen proxectos saen as tres tarxetas e abren o paso 2; con proxectos, non saen — test e navegador a 600, 1024 e 1440 px.
- [x] «Crear con IA» é o primeiro da barra; o Asistente leva burbulla; «Crear sen clave» sae só sen clave (probado cunha falsa) — test e navegador.
- [x] Biblioteca baleira: «Crear formulario» abre o deseñador — navegador. Sen proxecto leva a Proxectos — só test.
- [x] A barra vai nunha fila nos tres anchos e nos catro idiomas, tamén cun proxecto de exercicios aberto — medido.
- [x] Os botóns de «Crear con IA» están no mesmo sitio en todos os pasos, nos tres anchos — medido.
- [x] Camiño enteiro cunha resposta gardada, ata un PDF de 4 páxinas — navegador.
- [x] Exportar un proxecto e volver importalo — navegador.
- [x] Rexistro: agochado cando todo vai ben, á vista cun aviso, e sempre se se activa en Opcións — test e navegador.
- [x] Teclado: «Crear con IA», escoller tipo, saír con Escape e volver ao botón; foco visible — navegador.

## Sen proba
- [ ] App de escritorio, Safari e Firefox; portapapeis real.
- [ ] Unha persoa que abra Lúa por primeira vez.

## Capas non executadas
- **HERRAMIENTA-AUSENTE** — govulncheck: non está instalado. Non hai dependencias novas.
- **SUSTITUIDA** — portapapeis: simulouse o pegado; non detecta bloqueos do navegador.

## Verdict: FAIL — a versión web cumpre o encargo; falta probala no escritorio e noutros navegadores.
