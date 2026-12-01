---
type: spec
title: Spec — Proxectos de exemplo na Lúa web
description: WHAT e WHY de ofrecer na Lúa web proxectos de exemplo que o administrador publica pegando ficheiros .lua nun cartafol do servidor, e que cada usuario abre como copia propia.
tags: [sdd, spec, web, proxectos, exemplos]
timestamp: 2026-12-01T18:30:00Z
topic: sdd
slug: exemplos-web
status: draft
---

# Spec — Proxectos de exemplo na Lúa web

> Slug: `exemplos-web` · Status: draft · Creada: 2026-12-01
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
- Na Lúa web, un usuario abre un proxecto de exemplo desde o selector de proxectos, sen saír de Lúa e sen descargar nada á man.
- O exemplo que abre é seu: pode cambialo e os cambios quedan no seu navegador coma os dos outros proxectos.
- O administrador engade, cambia ou quita un exemplo só pegando, substituíndo ou borrando un ficheiro `.lua` nun cartafol do servidor. Non recompila nin edita ningunha lista.
- Se o administrador actualiza un exemplo que o usuario xa abriu, Lúa avísao e deixa traer a versión nova sen perder a súa copia.

## Non-goals / out of scope
- A versión de escritorio: non cambia nada (nin interface nin comportamento).
- Que os usuarios suban ou compartan exemplos: só o administrador publica, no servidor.
- Exemplos dentro do propio bundle (`dist-web/` xerado por `make web`): o cartafol de exemplos vive no servidor e sobrevive a un despregamento novo.
- Categorías, buscador, miniaturas ou descricións longas dos exemplos.
- Mesturar automaticamente os cambios do usuario coa versión nova do exemplo.
- Limpar automaticamente os datos persoais dun `.lua` antes de publicalo (ver Points to clarify).

## Users & context
- **Docente que proba a Lúa web**: entra desde piztu.org, quizais por primeira vez, e quere ver un proxecto feito funcionando antes de crear o seu.
- **Docente que xa usa a Lúa web**: abriu un exemplo hai tempo, cambiouno, e quere saber se hai unha versión mellor.
- **Administrador (Martín)**: ten acceso ao servidor por SSH ou SFTP; quere publicar ou mellorar un exemplo en segundos, sen recompilar.

## Behaviour
- Main path:
  - Ao abrir o selector de proxectos na Lúa web, aparece unha sección «Exemplos» cos exemplos que hai no cartafol do servidor, co nome tirado do ficheiro (sen `.lua`).
  - O usuario escolle un exemplo: Lúa trae o ficheiro, méteo como un proxecto seu (o mesmo resultado ca Trasladar → Meter dese `.lua`) e déixao activo.
  - Dende aí o proxecto compórtase coma calquera outro: edítase, gárdase no navegador e pódese sacar con Trasladar.
- Versión nova:
  - Se o `.lua` do servidor cambiou despois de que o usuario o abrise, o exemplo leva unha marca de «versión nova» no selector.
  - Ao escoller a versión nova, entra coma outro proxecto; a copia anterior do usuario queda intacta.
- Edge cases:
  - Cartafol baleiro ou inexistente: a sección «Exemplos» non aparece; o resto do selector funciona igual.
  - O servidor non lista o cartafol: Lúa usa a lista de reserva (`indice.json` no mesmo cartafol) se existe; se tampouco, a sección non aparece.
  - Ficheiros que non son `.lua` no cartafol: non se amosan.
  - O usuario abre o mesmo exemplo dúas veces sen versión nova: Lúa leva ao proxecto que xa ten, sen duplicalo.
  - Sen conexión ou servidor lento: a sección non bloquea o selector; os proxectos propios seguen dispoñibles.
- Error paths:
  - O `.lua` non se pode traer ou está estragado: mensaxe no idioma do usuario dicindo que o exemplo non se puido abrir e que probe máis tarde ou avise a quen administra a web; non se crea ningún proxecto a medias.
  - Nunca se amosan rutas internas do servidor nin detalles técnicos ao usuario.

## Acceptance criteria
- Given a Lúa web e un cartafol de exemplos con `Clima.lua` e `Matemáticas.lua`, When o usuario abre o selector de proxectos, Then ve a sección «Exemplos» con «Clima» e «Matemáticas».
- Given a mesma Lúa web, When o usuario escolle «Clima», Then queda activo un proxecto seu co contido de `Clima.lua` (os mesmos formularios e datos que daría Trasladar → Meter dese ficheiro).
- Given que o usuario cambiou o proxecto aberto desde «Clima», When recarga a páxina, Then os seus cambios seguen aí.
- Given que o usuario xa abriu «Clima» e o administrador substitúe `Clima.lua` no servidor por outro distinto, When o usuario abre o selector, Then «Clima» leva a marca de versión nova; e When a escolle, Then aparece un proxecto novo coa versión nova e o anterior segue igual.
- Given que o usuario xa abriu «Clima» e o ficheiro do servidor non cambiou, When volve escoller «Clima», Then actívase o proxecto que xa tiña e non se crea outro.
- Given que o administrador pega `Física.lua` no cartafol, When un usuario recarga a Lúa web, Then «Física» aparece en «Exemplos», sen recompilar nin editar ningunha lista.
- Given un cartafol de exemplos baleiro ou inexistente, When o usuario abre o selector, Then non hai sección «Exemplos» e non aparece ningún erro.
- Given un servidor que non lista o cartafol pero ten `indice.json`, When o usuario abre o selector, Then ve os exemplos dese índice.
- Given un `.lua` estragado no cartafol, When o usuario o escolle, Then ve unha mensaxe no seu idioma que di que facer, e non se crea ningún proxecto.
- Given a sección «Exemplos», When o usuario usa só o teclado, Then pode chegar a un exemplo e abrilo.
- Given os textos novos da interface, When se revisan `gl`, `es`, `en` e `pt`, Then os catro teñen as mesmas claves.
- Given a app de escritorio, When se abre o selector de proxectos, Then non hai sección «Exemplos» e o comportamento é o de antes.
- Given o README da web, When o administrador o le, Then explica onde pegar os exemplos, a configuración do servidor que fai falta para listar o cartafol e a alternativa do `indice.json`.

## Points to clarify
- **suposición tomada** — o cartafol é `exemplos/`, ao carón de `index.html` da Lúa web, e un despregamento novo (`dist-web/`) non o borra. *Base:* o usuario pediu «un cartafol determinado» e que os exemplos se cambien sen recompilar. *Riesgo:* se o despregamento habitual borra todo o cartafol de destino, o README ten que dicir como excluílo.
- **suposición tomada** — «versión nova» significa que o ficheiro do servidor non é o mesmo que o usuario abriu (contido ou data de modificación distintos), non que teña un número de versión. *Base:* o administrador só pega ficheiros; non mantén números. *Riesgo:* volver gardar un ficheiro idéntico podería marcar versión nova se se compara pola data.
- **suposición tomada** — a versión nova entra como proxecto novo, co mesmo nome e un sufixo que o distinga, e a copia vella non se toca. *Base:* «sen perder a súa copia» (resposta do usuario). *Riesgo:* proxectos repetidos no selector se o exemplo cambia moito; o usuario pode borrar o vello.
- **pregunta abierta** — o `.lua` de exemplo pode levar a bóveda (por exemplo `buxo.log`) e datos de produción do proxecto orixinal, como fai o `Clima.lua` da raíz do repo. Abonda con que o administrador sexa responsable do que publica (aviso no README), ou Lúa debe meter só formularios e datos de mostra, sen bóveda nin rexistros?
- **pregunta abierta** — en que orde se amosan os exemplos: alfabética polo nome do ficheiro, ou tamén o permite o `indice.json`?
- **decisión diferida** — descrición curta ou icona de cada exemplo no selector.
- **área no formulable** — que pasa cun exemplo que o administrador borra do servidor despois de que os usuarios o abrisen: as copias quedan, pero quizais haxa algo que dicir ao usuario.
