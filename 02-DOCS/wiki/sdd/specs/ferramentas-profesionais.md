---
type: spec
title: Spec — Ferramentas profesionais con moita información
description: Que Lúa soporte ferramentas con moita información relacionada (orzamentos, inventarios, seguimentos) sen prexudicar os documentos e exercicios de docentes, e sen meter nada dun oficio no núcleo.
tags: [sdd, spec, formularios, modulos, idiomas, formulas]
timestamp: 2026-12-23T10:00:00Z
topic: sdd
slug: ferramentas-profesionais
status: approved (usuario, 2026-12-23), autopilot
---

# Spec — Ferramentas profesionais

> Herda: [constitution](../constitution.md) · Decisións: [decisions](../decisions.md) · Datos e subcapítulos: [datos-compartidos](datos-compartidos.md)

## Problema
Un formulario con moita información relacionada (Roque: capítulos, partidas, medicións, recursos) funciona, pero tres cousas obrigan a facelas á parte, nun módulo: os idiomas, os importes en letra e sumar por tipo. E un módulo pechado a destempo perde o último que se escribiu.

## Regras
- O propio dun formulario vai no seu `.lua`; Lúa só dá capacidades xerais, útiles para outros casos.
- As contas fanse só en Go. O mesmo no escritorio e na web.
- Cada capacidade nova do esquema decláraa o formulario en `capacidades`: un Lúa vello rexéitao cunha mensaxe clara.
- Un formulario que non a usa sae idéntico, byte a byte, no LaTeX e no Markdown.

## Fases
| Fase | Que | Capacidade |
|---|---|---|
| 0 | O editor de columnas non perde cambios | — |
| 1 | Idiomas dentro do formulario | `idiomas` |
| 2 | Pechar un módulo sen perder nada; gardar só o que cambia, con revisión | — |
| 3 | Un formulario declara o módulo co que se edita | `modulo_editor` |
| 4 | `suma_se` e números en letra | `suma_se`, `letras` |
| 5 | Subcapítulos e datos compartidos: só o estudo | — |

## Criterios de aceptación
1. Os exercicios da referencia (4 formularios × 4 modos de solución, 3 copias) saen idénticos en cada fase.
2. Roque dá PEM 3.989,57 €, IVE 398,96 €, total 4.388,53 €; con GG 13 % e BI 6 %, 5.222,34 €; sen GG nin BI, esas liñas non saen.
3. Cambiar o idioma de Lúa cambia o formulario, os botóns e os informes sen recargar; o que falta sae no idioma base.
4. A descarga inicial da web non medra máis dun 2 % (referencia: 8.321.572 bytes comprimidos).
5. Con 3.000 partidas, calcular e gardar non van máis lentos ca antes.
