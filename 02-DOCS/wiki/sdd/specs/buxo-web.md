---
type: spec
title: Spec — Buxo dentro da Lúa web
description: WHAT e WHY de ter Buxo (a bóveda de coñecemento a partir de PDF) na versión web de Lúa, sen programas externos.
tags: [sdd, spec, web, wasm, buxo]
timestamp: 2026-11-29T00:00:00Z
topic: sdd
slug: buxo-web
status: verified — approved in autopilot («Autopiloto», 2026-11-29; formatos e URL escollidos pregunta a pregunta)
---

# Spec — Buxo dentro da Lúa web

> Slug: `buxo-web` · Status: approved in autopilot · Creada: 2026-11-29
> Inherits: [constitution](../constitution.md) v1.2.1 (1.3 lóxica común sen copias; 1.4 ferramentas opcionais que explican que falta; 2.1-2.5 calidade; 3.2 catro idiomas; 5.1 a clave da IA nunca sae de Lúa; 5.2 datos no equipo; 5.4 tempo máximo; 6.2 erros que din que facer; 7.1 operacións longas con progreso e cancelables)
> Antecedentes: [spec lua-web](lua-web.md) (Buxo quedou fóra), [spec maxima-web](maxima-web.md) (mesmo patrón: o que era un programa externo pasa a ir dentro da web).

## Problem & why
Na Lúa web non hai Buxo: o botón «Fontes de coñecemento» dun proxecto non pode abrilo, porque
no escritorio Buxo é un programa á parte que Lúa lanza, con xanela propia, e que converte os
documentos con ferramentas externas (markitdown en Python e poppler). Sen Buxo, quen usa a web
non pode construír a bóveda dun proxecto a partir dos seus PDF, e o asistente non ten esa
fonte de coñecemento.

## Cost of not building it
A web segue sen bóvedas: o asistente responde sen os materiais do docente e as funcións que se
apoian na bóveda (crear preguntas a partir dos exames propios, por exemplo) non teñen de onde
tirar. Quen proba Lúa na web non ve unha das súas funcións máis distintivas.

## The cheapest alternative
Construír a bóveda no escritorio e levala á web con «Trasladar». Funciona hoxe, pero esixe ter
Lúa instalada, que é xusto o que a web quere evitar. Outra: sen bóveda, achegar os PDF ao
asistente en cada conversa; sen memoria entre conversas nin wiki, e custa máis IA cada vez.

## Goals
1. Na web, «Fontes de coñecemento» abre Buxo **dentro da páxina de Lúa** para a bóveda do proxecto.
2. Buxo na web fai o mesmo ca no escritorio con **PDF, imaxes e Markdown**: engadir, converter a
   Markdown (texto e, cando fai falta, a IA lendo as páxinas), construír a wiki coa IA, parar, ver
   a cola e o historial.
3. **Engadir URL** tamén na web: descarga o PDF se o sitio o permite; se non, explica como
   descargalo a man e subilo.
4. O que constrúe Buxo é **a mesma bóveda** que usa o asistente de Lúa nese proxecto.
5. O **escritorio segue igual**: Buxo coma programa á parte, coa súa descarga e xanela.
6. Buxo segue sendo **un módulo independente** tamén na web: o seu propio programa, a súa propia
   interface e a súa versión, que Lúa carga cando fai falta e co que fala pola mesma API ca no
   escritorio. Non se mestura co código de Lúa.
7. O usuario pode consultar **as dúas licenzas por separado**: a de Buxo (MIT, cos avisos de
   terceiros) dende Buxo, e a de Lúa (AGPLv3) dende «Sobre Lúa».

## Non-goals / out of scope
- Word, PowerPoint, Excel, HTML e EPUB na web (escollido: só PDF, imaxes e Markdown). Na web
  Buxo dío e pide convertelos a PDF.
- Un servidor intermediario para descargar de calquera sitio: a web é unha páxina estática.
- Buxo na web sen IA: coma no escritorio, sen IA configurada non se ofrece.
- Sincronizar a bóveda entre navegadores ou co escritorio (para iso está «Trasladar»).
- Cambiar o que fai Buxo ou a súa interface no escritorio.

## Users & context
Docente que usa Lúa no navegador, cun proxecto (unha materia) e unha IA configurada que admite
chamadas desde o navegador. Ten os seus exames, boletíns e apuntamentos en PDF (ás veces
escaneados ou con fórmulas) e quere que o asistente os coñeza.

## Behaviour
- **Abrir:** no proxecto, «Fontes de coñecemento» abre Buxo dentro de Lúa (non noutra xanela),
  coa materia do proxecto. Pódese pechar e volver a el sen perder o que está a facer.
- **Engadir ficheiros:** escóllense do equipo (PDF, imaxes, Markdown); entran na cola e
  convértense sen intervención, igual ca no escritorio (modos Automático, Sempre coa IA, Só texto).
- **Formatos que non:** se se escolle un Word, PowerPoint, Excel, HTML ou EPUB, ese ficheiro non
  entra e Buxo explica no idioma do usuario que na web hai que convertelo a PDF; o resto si entra.
- **Engadir URL:** igual ca no escritorio. Se o sitio non deixa descargar desde o navegador, ese
  elemento queda co erro e a explicación (descargalo e subilo); os demais seguen.
- **Construír:** a IA le cada fonte e escribe a wiki, coma no escritorio, con progreso e «Parar».
- **Despois:** a bóveda do proxecto queda gardada no navegador e o asistente de Lúa úsaa.
- **Sen IA** (ou provedor que non admite o navegador): Buxo non se abre e Lúa di por que.
- **Escritorio:** sen cambios observables.

## Acceptance criteria
1. Given a Lúa web cunha IA configurada e un proxecto, When se preme «Fontes de coñecemento»,
   Then Buxo aparece dentro da páxina de Lúa coa materia do proxecto.
2. Given Buxo na web, When se engade un PDF con texto, Then aparece en `raw/` da bóveda coma
   Markdown e a cola dío convertido.
3. Given un PDF escaneado ou con fórmulas en modo Automático, When se engade, Then a IA le as
   páxinas coma imaxes e o Markdown leva o texto transcrito.
4. Given unha imaxe ou un Markdown, When se engade, Then convértese igual ca no escritorio.
5. Given un .docx, When se escolle, Then non entra na cola e sae unha mensaxe que di que se
   converta a PDF; os PDF escollidos á vez si entran.
6. Given unha URL dun PDF dun sitio que non permite descargas desde o navegador, When se engade,
   Then ese elemento remata con erro e unha mensaxe que di que se descargue e se suba.
7. Given unha bóveda con fontes, When se preme «Construír», Then a IA escribe `wiki/index.md` e
   as páxinas, e «Parar» detén a construción.
8. Given a bóveda construída, When se pregunta ao asistente de Lúa nese proxecto, Then pode usar
   as ferramentas da bóveda (ler as súas páxinas).
9. Given o escritorio, Then Buxo ábrese coma sempre (programa á parte) e `go test ./...` e
   `npm test` seguen en verde en `buxo`, `edicion` e `lua/lua`.
10. Given os textos novos, Then teñen clave en gl, es, en e pt (Lúa e Buxo).
11. Given Buxo aberto na web, When se preme «Licenza», Then aparece a licenza MIT de Buxo e os seus
    avisos de terceiros; e Given Lúa web, When se abre «Sobre Lúa», Then aparece a AGPLv3 de Lúa.
12. Given a Lúa web servida, Then Buxo é un programa á parte (o seu ficheiro e a súa interface) que
    só se descarga ao abrilo, e o programa de Lúa non leva código de Buxo.

## Points to clarify
- **suposición tomada** — «tanto ficheiros como URL»: URL na web coma no escritorio, coa
  limitación do navegador (só sitios que o permiten). *Base:* resposta do usuario e que a web é
  estática. *Risco:* se o usuario esperaba URL de calquera sitio, fai falta un intermediario
  (decisión diferida).
- **suposición tomada** (era outra, cambiada polo usuario) — Buxo é un módulo independente
  tamén na web: un programa propio que Lúa carga dentro da súa páxina, non código metido en Lúa.
  O mesmo código de Buxo serve ao escritorio e á web (constitución 1.3).
- **suposición tomada** — Buxo e Lúa seguen falando pola mesma API (IA e ferramentas
  `boveda_*`), dentro do navegador e sen rede: a clave da IA segue sen saír de Lúa (5.1).
- **suposición tomada** — na web o texto dos PDF sácase no navegador (sen markitdown); a calidade
  do Markdown dun PDF de texto pode diferir algo do escritorio (táboas, columnas). As fórmulas e
  escaneados van pola IA, igual ca no escritorio.
- **decisión diferida** — intermediario para descargar URL de calquera sitio.
- **decisión diferida** — Word/PowerPoint/Excel/EPUB na web (Python no navegador).

## Revisions
- 2026-11-29 — o usuario pide (durante a especificación) que Buxo siga sendo un módulo
  independente integrado en Lúa e que as licenzas de Buxo (MIT) e Lúa (AGPLv3) se poidan consultar
  por separado: obxectivos 6-7, criterios 11-12, suposición do módulo cambiada.
- 2026-11-29 — creada. Formatos «PDF, imaxes e Markdown», URL «tanto ficheiros como URL»,
  modo autopiloto: respostas do usuario.
