---
type: spec
title: Spec — Calculadora con variantes, PDF de alumno e de profesor, e paso a problemas
description: WHAT e WHY de variables aleatorias nas follas da calculadora (co mesmo modelo ca os problemas dos formularios), N variantes en PDF de alumno e de profesor, e levar unha liña a un problema dun formulario.
tags: [sdd, spec, calculadora, variantes, problemas, pdf]
timestamp: 2026-12-08T19:00:00Z
topic: sdd
slug: calculadora-variantes
status: approved in autopilot, not item by item (usuario, 2026-12-08: «Ata o final só»; escollidas «Igual ca os problemas» e «Marca por liña»)
---

# Spec — Calculadora con variantes

> Slug: `calculadora-variantes` · Status: approved in autopilot · Creada: 2026-12-08
> Inherits: [constitution](../constitution.md) (3.2 catro idiomas; 3.3 fórmulas en LaTeX; 5.4 tempo máximo; 6.2 erros que din que facer).
> Relacionadas: [calculadora](calculadora.md), [calculadora-deseno](calculadora-deseno.md) (onde van os controis), os problemas dos formularios (`formulario_problemas.go`, `edicion/xerar/problemas.go`).

## Problem & why
Un profe quere darlle a cada alumno, ou a cada grupo, o mesmo exercicio con números distintos, e ter as solucións de cada versión. Hoxe hai dúas formas:
- **Na calculadora:** cambia os números a man e calcula outra vez, copia a copia.
- **Nos problemas dos formularios:** xa teñen variantes, pero alí non se tantea. Primeiro hai que pensar o problema na calculadora e despois pasalo a man.

## Cost of not building it
- Os exames con variantes fanse a man, ou non se fan.
- A calculadora queda para contas soltas e non serve para preparar material.
- Pasar dunha folla a un problema segue sendo copiar e pegar, con erros.

## The cheapest alternative
Usar só os problemas dos formularios, que xa fan variantes. Non abonda:
- Alí non se ve o cálculo paso a paso mentres se prepara. A calculadora é onde o profe proba.
- Non hai un PDF de traballo en follas, con gráficas e celas de Python.

A alternativa queda en parte: os problemas seguen sendo o sitio dos exames con formulario. Esta spec fai que se poida pasar dun ao outro sen copiar.

## Goals
1. **Variables na folla**, co mesmo modelo ca os problemas: nome, fixa (valor) ou aleatoria (de, ata, paso). Úsanse en Maxima, en Python e nos textos.
2. **«Nova variante»**: cambia a sorte e recalcula a folla.
3. **PDF de alumno e de profesor en N variantes**, dunha folla ou de todas. Cada liña ten unha marca para o alumno: completa, só o enunciado cun oco, ou oculta.
4. **Pasar a problema**: unha liña da folla convértese nun problema novo nun formulario do proxecto, coas súas variables.

## Non-goals / out of scope
- Un solucionario separado ao final do PDF. Os problemas dos formularios xa o fan (`solucions: final`).
- Variables que dependen doutras (por exemplo `b` entre `a` e `2a`). Os cálculos auxiliares fanse en liñas de Maxima.
- Bancos de datos (táboas) coma os de Yang.
- Exportar a Moodle (apartado 4 da proposta).
- Volver da folla ao problema: o paso é só de ida.
- Comprobacións automáticas de que a variante ten solución.

## Users & context
O profe que prepara unha folla de exercicios ou un exame. Despois imprime as copias para o alumnado e o seu PDF coas solucións.

## What the user can do
- Definir, cambiar e borrar variables nunha folla, coma nos problemas.
- Premer «Nova variante» e ver os resultados cos números novos.
- Volver a unha variante concreta escribindo o seu número.
- Marcar cada liña para o PDF do alumno: completa, só o enunciado cun oco, ou oculta.
- Xerar o PDF do alumno ou o do profesor con N copias (1-50), desta folla ou de todas.
- Levar unha liña de Maxima a un problema novo dun formulario do proxecto que teña problemas.

## What result they get
Esta é a referencia comprobable, escrita polo axente en autopilot e marcada `review-after`. Exemplo: unha folla coas variables `a` (de 2 ata 9) e `b` (de 1 ata 5), un texto «Deriva $f(x)={a}x^{b}$» e unha liña Maxima `diff(a*x^b, x)`:
- «Nova variante» cambia `a` e `b` dentro dos seus rangos, e o resultado cambia con eles.
- Variante N, PDF do alumno: o texto cos números desa variante e, debaixo, un oco en branco. Non hai resultado de Maxima.
- Variante N, PDF do profesor: o mesmo texto, os mesmos números e o resultado.
- O mesmo número de variante dá sempre os mesmos valores.
- «Pasar a problema» crea un problema co enunciado do texto, as variables `a` e `b` co seu rango e a solución calculada con Maxima. No formulario, o problema calcula igual ca na folla.

## What it must respect
- **O modelo de variables dos problemas** (`VariableProblema`: fixa ou variable, valor, de, ata, paso) e a súa forma de sortear. Cunha mesma semente enteira, as mesmas variables dan os mesmos valores na folla e no motor dos problemas.
- **As follas sen variables** compórtanse e imprimen exactamente coma hoxe.
- **O formato dos documentos:** as follas vellas ábrense, e as novas, abertas nunha versión vella, non perden as liñas.
- **Os límites de sempre:** ata 50 variantes, coma os problemas, e os mesmos tempos máximos de Maxima e Python por cálculo.
- **O módulo illado:** a calculadora só fai o que lle permiten os seus permisos. Escribir nun formulario é un permiso.
- **O PDF:** a mesma plantilla e as mesmas gráficas en TikZ ca o PDF de hoxe.

## How it proves it
- Tests de Go:
  - sorteo de valores igual ao dos problemas para a mesma semente;
  - PDF do alumno sen os resultados ocultos e PDF do profesor con eles;
  - N copias;
  - o problema creado calcula igual ca a folla.
- Tests de frontend: panel de variables, marca por liña e «Nova variante».
- Proba manual na web local co exemplo de *What result they get*. O PDF xerado (alumno e profesor, 3 variantes) queda xunto á verificación.

## Behaviour
- **Sen variables**, a folla é coma hoxe.
- **Coas variables definidas**, Maxima e Python as ven antes da primeira liña. Nos textos, `{a}` amosa o valor.
- **«Nova variante»** cambia o número de variante, sortea outra vez as variables aleatorias e recalcula a folla. Ese número gárdase coa folla.
- **Rango baleiro ou mal escrito:** a variable sinálase co erro, e as liñas que a usan din que falta.
- **PDF de N copias:** cada copia usa o seu número de variante a partir do actual, e o PDF do profesor usa os mesmos números ca o do alumno.
- **O oco do PDF do alumno** é un espazo en branco proporcionado.
- **«Pasar a problema» sen ningún formulario de problemas no proxecto:** dio e explica como crear un.
- **«Pasar a problema» sen permiso para escribir formularios:** pídeo.

## Acceptance criteria
1. Dada unha folla con `a` aleatoria de 2 a 9, cando se preme «Nova variante» 20 veces, entón `a` sempre cae entre 2 e 9 e sae polo menos dous valores distintos.
2. Dada unha variante N, cando se volve a ela, entón os valores e os resultados son os mesmos.
3. Para unha semente enteira e unhas variables, a folla e o motor dos problemas dan os mesmos valores.
4. `{a}` nun texto amosa o valor da variante actual. `a` nunha liña de Maxima e nunha de Python vale o mesmo.
5. O PDF do alumno, con 3 copias, non contén o resultado das liñas marcadas «só enunciado» ou «ocultas». O do profesor si os contén, e as copias coinciden en números coas do alumno.
6. Unha folla sen variables xera o mesmo PDF ca antes deste cambio (comparación de `.tex`).
7. «Pasar a problema» crea un problema no formulario escollido con enunciado, variables e solución. Ese problema, calculado na mesma semente, dá o mesmo resultado ca a folla.
8. Textos en gl, es, en e pt. `npm test`, `go test ./...` e a construción da web en verde.

## Points to clarify
- **suposición tomada** — o enunciado do problema é o texto máis próximo enriba da liña. *Base:* a forma habitual dunha folla (texto e despois o cálculo). *Risco:* se non hai texto, o enunciado queda baleiro para escribilo no formulario.
- **suposición tomada** — no PDF do alumno, por defecto, os textos van completos e as liñas de Maxima e de Python van «só enunciado cun oco». *Base:* a resposta do usuario («por defecto, ocúltanse os resultados»). Unha liña de cálculo «só enunciado» amosa a súa entrada? Non: a entrada pode dar a solución. O oco substitúe entrada e resultado.
- **suposición tomada** — o número de variante comeza en 1, e a variante 1 da folla corresponde á semente 1 do sorteo.
- **área no formulable** — como encaixan as variantes coas gráficas 3D pesadas en N copias (tempo do PDF). Medirase.

## Revisions
- 2026-12-08: creada en autopilot.
