---
type: spec
title: Spec — Proxectos de exemplo na Lúa web
description: WHAT e WHY de ofrecer na Lúa web proxectos de exemplo que o administrador publica pegando ficheiros .lua nun cartafol do servidor, e que cada usuario abre como copia propia.
tags: [sdd, spec, web, proxectos, exemplos]
timestamp: 2026-12-01T18:30:00Z
topic: sdd
slug: exemplos-web
status: planned (aprobada polo usuario o 2026-12-01: «aprobo»; simplificada por el durante a implementación, ver Revisions; resto en autopiloto)
---

# Spec — Proxectos de exemplo na Lúa web

> Slug: `exemplos-web` · Status: planned · Creada: 2026-12-01 · Aprobada: «aprobo» (2026-12-01) · Revisada: 2026-12-01
> Inherits: [constitution](../constitution.md) v1.2.1 (3.2 textos en catro idiomas; 5.2 datos no equipo; 6.1 teclado; 6.2 erros que din que facer; 8.2 axuda)
> Relacionadas: [lua-web](lua-web.md), [trasladar](trasladar.md)

## Problem & why
Quen entra na Lúa web por primeira vez atopa unha Lúa baleira. Para ver que
fai (formularios, cronograma, problemas con Maxima, PDF) ten que construír un
proxecto desde cero ou conseguir un `.lua` doutra persoa e metelo con
Trasladar. Iso pide entender Lúa antes de vela funcionar. Ademais, o
administrador (Martín) non ten forma de ofrecer proxectos de mostra a todo o
mundo, nin de melloralos co tempo, sen recompilar e volver despregar a web.

## Cost of not building it
A web segue sendo útil só para quen xa coñece Lúa. Quen proba por curiosidade
vese diante dunha pantalla baleira e marcha sen ver o que fai. Os exemplos
reparten a man (correo, descargas) e cada un queda coa versión que recibiu.
Non hai perda de datos nin fallo: o custo é de adopción e de tempo do
administrador.

## The cheapest alternative
Publicar os `.lua` como descargas nunha páxina á parte e explicar que se metan
con Trasladar → Meter. Non toca o código e funciona hoxe. Non abonda porque
son catro pasos fóra de Lúa (atopar a páxina, descargar, abrir Trasladar,
escoller o ficheiro), o usuario novo non sabe que existe Trasladar, e ninguén
se entera cando un exemplo mellora.

## Goals
- Ao abrir a Lúa web, os proxectos de exemplo do servidor xa están na lista de proxectos de sempre, sen ningún paso nin menú novo.
- O exemplo é do usuario: pode cambialo e os cambios quedan no seu navegador coma os dos outros proxectos.
- O administrador engade ou actualiza un exemplo só pegando ou substituíndo un ficheiro `.lua` nun cartafol do servidor. Non recompila nin edita ningunha lista.
- Se o administrador actualiza un exemplo, a versión nova chega ao usuario sen perder a súa copia.

## Non-goals / out of scope
- A versión de escritorio: non cambia nada.
- Ningún cambio na interface: nin sección «Exemplos», nin marcas, nin botóns novos (simplificación pedida polo usuario).
- Que os usuarios suban ou compartan exemplos: só o administrador publica, no servidor.
- Exemplos dentro do propio bundle (`dist-web/` xerado por `make web`): o cartafol de exemplos vive no servidor e sobrevive a un despregamento novo.
- Mesturar automaticamente os cambios do usuario coa versión nova do exemplo.
- Quitar os exemplos dun usuario cando o administrador os borra do servidor.

## Users & context
- **Docente que proba a Lúa web**: entra desde piztu.org, quizais por primeira vez, e quere ver un proxecto feito funcionando antes de crear o seu.
- **Docente que xa usa a Lúa web**: abriu un exemplo hai tempo, cambiouno, e quere saber se hai unha versión mellor.
- **Administrador (Martín)**: ten acceso ao servidor por SSH ou SFTP; quere publicar ou mellorar un exemplo en segundos, sen recompilar.

## Behaviour
- Main path:
  - Ao abrir a Lúa web, cada `.lua` do cartafol de exemplos que o usuario aínda non recibiu entra coma un proxecto seu (o mesmo resultado ca Trasladar → Meter dese ficheiro, pero sen a bóveda nin o seu rexistro) e aparece na lista de proxectos.
  - Dende aí compórtase coma calquera outro proxecto.
- Versión nova: se o administrador substitúe un `.lua` por outro distinto, na seguinte visita a versión nova entra coma outro proxecto (co nome e un sufixo, coma Trasladar); a copia anterior queda intacta.
- Edge cases:
  - Cartafol baleiro ou inexistente: non entra nada e Lúa arrinca igual.
  - O servidor non lista o cartafol: Lúa usa a lista de reserva (`indice.json`) se existe.
  - Ficheiros que non son `.lua`: ignóranse.
  - Un exemplo xa recibido non volve entrar, nin sequera se o usuario o borrou.
  - Sen conexión ou servidor lento: Lúa arrinca igual (cun tempo máximo de espera) e os exemplos entran na seguinte visita.
- Error paths:
  - Un `.lua` estragado ou que non se pode traer non entra, non deixa nada a medias, non impide os demais e tentase de novo na seguinte visita. O aviso queda na consola do navegador; o usuario non ve erros.

## Acceptance criteria
- Given un cartafol de exemplos con `Clima.lua` e `Matemáticas.lua` e un navegador sen datos de Lúa, When se abre a Lúa web, Then a lista de proxectos ten os dous proxectos deses ficheiros.
- Given eses proxectos, When se miran, Then teñen os formularios e os datos do `.lua` e non teñen bóveda.
- Given que o usuario cambiou un proxecto de exemplo, When recarga a páxina, Then os seus cambios seguen aí e non aparece outra copia.
- Given que o usuario borrou un proxecto de exemplo, When recarga a páxina, Then non volve aparecer.
- Given que o administrador substitúe `Clima.lua` por outro distinto, When o usuario recarga, Then aparece un proxecto novo coa versión nova e o anterior segue igual.
- Given que o administrador pega `Física.lua` no cartafol, When un usuario recarga a Lúa web, Then aparece o proxecto de `Física.lua`, sen recompilar nin editar ningunha lista.
- Given un cartafol de exemplos baleiro ou inexistente, When se abre a Lúa web, Then arrinca igual e sen erros visibles.
- Given un servidor que non lista o cartafol pero ten `indice.json`, When se abre a Lúa web, Then entran os exemplos dese índice.
- Given un `.lua` estragado no cartafol, When se abre a Lúa web, Then non entra, os demais si, e non queda ningún proxecto a medias.
- Given a mensaxe nova de erro, When se revisan `gl`, `es`, `en` e `pt`, Then os catro teñen a mesma clave.
- Given a app de escritorio, When se abre, Then non mete ningún exemplo e o comportamento é o de antes.
- Given `make web`, When se volve compilar, Then `dist-web/exemplos/` segue aí.
- Given o README da web, When o administrador o le, Then explica onde pegar os exemplos, a configuración do servidor para listar o cartafol e a alternativa do `indice.json`.

## Points to clarify
- **suposición tomada** — o cartafol é `exemplos/`, ao carón de `index.html`, e `make web` non o borra. *Base:* «un cartafol determinado» e cambiar exemplos sen recompilar. *Riesgo:* un despregamento con `rsync --delete` bórrao se non se exclúe (o README dio).
- **suposición tomada** — «versión nova» é que o ficheiro do servidor cambiou (ETag, ou data e tamaño). *Base:* o administrador só pega ficheiros. *Riesgo:* volver gardar un ficheiro idéntico pode contar como versión nova e duplicar o proxecto.
- **suposición tomada** — un exemplo xa recibido non volve entrar aínda que o usuario o borre. *Base:* que borrar sexa definitivo, coma con calquera proxecto. *Riesgo:* quen o queira de volta ten que metelo con Trasladar.
- **suposición tomada** — o exemplo entra sen a bóveda nin o seu rexistro; formularios e datos si (resposta do usuario á pregunta aberta). *Riesgo:* datos reais nun exemplo publicaríanse; o README avisa ao administrador.
- **decisión diferida** — unha forma de recuperar un exemplo borrado sen Trasladar.

## Revisions
- 2026-12-01 — Aprobada coa sección «Exemplos» no selector de proxectos, marca de versión nova e abrir baixo demanda. Durante a implementación o usuario pediu simplificala: «non hai que facer un cambio no menú. Con tal de que poidera engadir os proxectos de exemplo nun cartafol e que apareceran listados ao abrir o programa xa chegaría». Quedan: entrada automática ao arrincar, na lista de proxectos de sempre, sen interface nova. As preguntas abertas resolvéronse coas recomendacións (sen bóveda; a orde xa é a da lista de proxectos).
