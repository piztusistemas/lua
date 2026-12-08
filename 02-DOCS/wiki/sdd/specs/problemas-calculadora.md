---
type: spec
title: Spec — Os problemas dos formularios coas pezas da calculadora
description: WHAT e WHY de escribir os cálculos dos problemas coma na calculadora (notación visual, buscador de funcións, valor ao momento), dun botón «Editar na calculadora» con volta ao formulario, e de que o asistente de datos escriba e comprobe solucións.
tags: [sdd, spec, calculadora, problemas, formularios, asistente]
timestamp: 2026-12-08T23:20:00Z
topic: sdd
slug: problemas-calculadora
status: approved in autopilot, not item by item (usuario, 2026-12-08: «Ata o final só»; escollido «As dúas cousas»)
---

# Spec — Os problemas dos formularios coas pezas da calculadora

> Slug: `problemas-calculadora` · Status: approved in autopilot · Creada: 2026-12-08
> Herda: [constitution](../constitution.md) (3.2 catro idiomas; 3.3 o texto con $LaTeX$ é a fonte da verdade).
> Relacionadas: [asistente-calculadora](asistente-calculadora.md), [calculadora-variantes](calculadora-variantes.md) («Pasar a problema»), o campo de problemas (`formularios/problemas.js`).

## Problem & why
O usuario di que crear un formulario co campo de problemas «resulta moi hostil e incómodo». Na calculadora, en cambio, é sinxelo poñer fórmulas.

No campo de problemas:
- os cálculos son dúas caixas de texto («nome = expresión») en Maxima, sen axuda;
- non se ve o valor que dá cada cálculo ata despois, na vista;
- non hai buscador de funcións;
- a solución escríbese en caixas de texto.

A calculadora xa ten esas pezas: o buscador Ctrl+K, a notación visual e o resultado ao momento.

O usuario tamén quere que o asistente de datos dos formularios aproveite isto. Hoxe ten prohibido escribir solucións («faina o docente co botón Resolver»).

## Cost of not building it
- Escribir un exame no formulario segue sendo lento e propenso a erros de Maxima, que se ven tarde.
- O usuario prepara os problemas na calculadora e despois pásaos un a un, ou deixa os formularios de problemas.
- O asistente de datos non pode entregar problemas con solución: só enunciados.

## The cheapest alternative
Usar «Pasar a problema», que xa existe, desde a calculadora. Iso só vai nun sentido e crea problemas novos: non serve para cambiar un problema que xa está no formulario. Tampouco fai máis cómodos os cálculos dentro do formulario, que é a queixa.

## Goals
1. **Os cálculos** (do enunciado e da solución) escríbense coma unha liña de Maxima da calculadora:
   - Ctrl+K abre o buscador de funcións e accións da calculadora;
   - un botón abre a notación visual e traduce a Maxima;
   - cada cálculo amosa ao lado o seu valor na semente actual, ou o seu erro.
2. **Botón «Editar na calculadora»** en cada problema:
   - abre o problema coma unha folla da calculadora (enunciado, variables, cálculos e solución);
   - desde a folla, «Volver ao formulario» garda os cambios no mesmo problema.
3. **O asistente de datos** pode escribir a solución dun problema (texto con {nome} e cálculos de Maxima) e comprobala: calcula os problemas e ve os valores ou os erros.

## Non-goals / out of scope
- Cambiar o modelo de datos dos problemas ou o seu PDF.
- Substituír o editor visual de fórmulas dos enunciados, que xa existe.
- Volver dunha folla que non saíu dun problema. Para iso está «Pasar a problema».
- Imaxes dos problemas na calculadora: a imaxe queda no formulario tal e como está.
- As comprobacións (`is(...)`) na folla: consérvanse sen tocalas.
- Os formularios en modo produción: o asistente segue sen tocalos.

## Users & context
O profe que fai un exame ou unha folla de problemas nun formulario: o enunciado, as variables, os cálculos e a solución. Tamén quen lle pide ao asistente de datos que encha os problemas.

## What the user can do
- **Nun cálculo do problema:** premer Ctrl+K e escoller, por exemplo, «Derivar»; ou premer «∑» e escribir a expresión en notación matemática; e ver «= 27 x²» ao lado.
- **Nun problema:** premer «Editar na calculadora», cambiar o que queira na folla, calcular e premer «Volver ao formulario».
- **No asistente de datos:** pedir «enche 5 problemas de derivadas coas súas solucións».

## What result they get
Esta é a referencia comprobable, escrita polo axente en autopilot e marcada `review-after`.
- **Problema** co enunciado «Deriva $f(x)={a}x^3$», a variable `a` fixa en 3 e un cálculo da solución `d = diff(a*x^3,x)`:
  - xunto ao cálculo vese o seu valor, 9x²;
  - Ctrl+K no campo da expresión abre o buscador. «Derivar» deixa `diff(…, x)` coa selección dentro.
- **«Editar na calculadora»** dese problema dá unha folla con:
  - o texto do enunciado;
  - a variable `a`;
  - unha liña `d: diff(a*x^3,x)`;
  - un texto coa resolución.

  Se cambias a liña a `d: diff(a*x^4,x)` e premes «Volver ao formulario», o problema queda con `d = diff(a*x^4,x)`. O resto do problema (id, puntos, imaxe, resultado, comprobacións) non cambia.
- **No asistente de datos**, «pon a solución do problema 1» escribe `solucion` con texto e cálculos, e despois calcula o problema e ve o valor de `d`.

## What it must respect
- **O formato** dos problemas (`ProblemaFormulario`) e o seu cálculo (semente, Maxima). Un problema gardado antes ábrese igual.
- **O texto** é a fonte da verdade (constitución 3.3). A notación visual escribe Maxima no campo, e o campo garda texto.
- **O historial** do formulario (Ctrl+Z) e o gardado automático.
- **A privacidade:** en modo produción, o asistente non toca os datos.
- **O módulo illado da calculadora:** escribe no formulario só cos permisos que xa ten (`formularios.ler`, `datos.*`). O anfitrión volca o formulario antes e volve lelo despois.
- **Catro idiomas** nos textos novos.

## How it proves it
- **vitest:**
  - a tradución problema → folla → problema non perde nada (ida e volta);
  - un cálculo amosa o seu valor ou o seu erro;
  - Ctrl+K nun cálculo insire a función;
  - as ferramentas do asistente de datos aceptan a solución e calculan.
- **Go:** se se toca, o asistente de datos ten a ferramenta de cálculo e as instrucións xa non prohiben a solución.
- **Na web local**, cun formulario con campo de problemas:
  - captura dun cálculo co seu valor;
  - ida e volta á calculadora.

## Behaviour
- **Cálculo:** o valor ao lado sae do último cálculo do formulario. Mentres se escribe dise «calculando…», e despois vese o valor. Se o nome falta ou está repetido, ou se a expresión ten un erro de Maxima, vese o erro.
- **Ctrl+K nun cálculo:** abre o buscador da calculadora. As funcións insiren o seu modelo na posición do cursor ou envolven a selección. As accións (simplificar, factorizar…) envolven a expresión enteira.
- **«∑»** abre o editor visual coa expresión traducida a notación. Ao aceptar, escribe a súa tradución a Maxima. Se non se pode traducir, avisa e non cambia nada.
- **«Editar na calculadora»:** crea na calculadora do proxecto unha folla nova, chamada «Problema N · <formulario>», cunha marca de onde vén, e cambia á calculadora.
  - Se o proxecto non ten calculadora, engádea.
  - A folla leva unha barra «Este é o problema N de <formulario> · Volver ao formulario».
  - «Volver ao formulario» traduce a folla, garda o problema polo seu id e volve ao formulario.
  - Se o problema xa non existe, avisa e ofrece crealo coma novo.
  - Se unha liña de Maxima non ten a forma `nome: expresión`, avisa e non garda.
- **O asistente de datos:**
  - pode poñer `solucion: {texto, calculos, resultado}` nos problemas;
  - ten unha ferramenta que calcula os problemas do campo e devolve, por problema, os valores e os fallos;
  - as instrucións dinlle que comprobe as súas solucións con ela.

## Acceptance criteria
1. Dado un cálculo `d = diff(a*x^3,x)` con `a` fixa en 3, xunto a el vese o valor de `d` despois de calcular. Se a expresión é `diff(`, vese un erro.
2. Ctrl+K nun campo de cálculo abre o buscador, e escoller «Derivar» deixa no campo unha expresión con `diff(`.
3. A ida e volta problema → folla → problema, sen cambios, dá o mesmo problema: id, enunciado, variables, cálculos, solución, puntos e imaxe.
4. Cambiar unha liña de cálculo na folla e volver deixa o cambio no problema, e non toca os outros problemas nin os outros campos.
5. Unha folla cunha liña de Maxima sen `nome:` non volve: dá un erro que nomea a liña.
6. O asistente de datos pode escribir unha solución con cálculos. A súa ferramenta de cálculo devolve o valor de `d` para o problema 1.
7. Textos en gl, es, en e pt. `npm test`, `go test` e a web, en verde.

## Points to clarify
- **suposición tomada** — na folla, os cálculos do enunciado van antes do texto da resolución e os da solución despois. Cada liña é `nome: expresión`. Ao volver, un cálculo vai ao enunciado se o enunciado usa `{nome}`; se non, vai á solución. *Base:* así se separan hoxe. *Risco:* un cálculo usado nos dous sitios vai ao enunciado, e iso non cambia o resultado.
- **suposición tomada** — o resultado e as comprobacións non saen na folla e consérvanse tal cal. *Base:* a folla é para escribir e calcular. *Risco:* se o usuario quere editalos, faino no formulario.
- **suposición tomada** — o valor ao lado de cada cálculo é o do cálculo xeral do formulario, que xa se fai ao cambiar. Non hai un cálculo propio por fila. *Base:* evitar dúas fontes de verdade.
- **decisión diferida** — botóns de formato (fracción, potencia) nos cálculos: Ctrl+K e «∑» cobren iso.
- **área no formulable** — se o asistente de datos resolve ben sen a IA de «Resolver». Medirase.

## Revisions
- 2026-12-08 — creada en autopilot.
- 2026-12-08 — tras a revisión: o texto antes do primeiro cálculo é o enunciado e o de despois, a resolución. Un cálculo novo vai á solución só se a resolución o usa; se non, ao enunciado. Reabrir un problema con cambios sen volver non pisa a folla.
