---
type: spec
title: Spec — O asistente traballa na calculadora
description: WHAT e WHY de que o asistente lea, escriba, calcule e xere o PDF (profesor e alumno, N variantes) dunha folla da calculadora, sen desviarse a crear un formulario.
tags: [sdd, spec, calculadora, asistente, pdf]
timestamp: 2026-12-08T22:00:00Z
topic: sdd
slug: asistente-calculadora
status: approved in autopilot, not item by item (usuario, 2026-12-08: «Ata o final só»; escollidos «Todo, PDF incluído» e «Primeiro o asistente»)
---

# Spec — O asistente traballa na calculadora

> Slug: `asistente-calculadora` · Status: approved in autopilot · Creada: 2026-12-08
> Herda: [constitution](../constitution.md) (3.2 catro idiomas; 3.3 fórmulas en LaTeX; 6.2 erros que din que facer).
> Relacionadas: [calculadora-variantes](calculadora-variantes.md) (variables, marcas, PDF de alumno e profesor), [calculadora-deseno](calculadora-deseno.md). Despois desta vén a spec do campo de problemas cos compoñentes da calculadora.

## Problem & why
O usuario está na Calculadora e pídelle ao asistente un PDF con preguntas e solucións. O asistente non o fai alí: crea un formulario co campo de problemas.

Pasa porque o asistente non ten ningunha ferramenta da calculadora. Pode cambiar a ela, pero non pode ler nin escribir unha folla, nin calcular, nin xerar o seu PDF. As súas instrucións nin a mencionan. O único camiño que coñece para «preguntas con solucións» é un formulario.

A calculadora xa sabe facer ese documento. O PDF do profesor leva os resultados, e o do alumno leva ocos e N variantes (spec calculadora-variantes).

## Cost of not building it
- O usuario acaba nun formulario que non pediu, nun proxecto que non quería tocar. Despois ten que borralo.
- Ou ben escribe a folla á man, liña a liña, e o asistente non lle serve para a parte máis longa: redactar as preguntas e os cálculos.
- A calculadora e o asistente parecen dúas aplicacións distintas, aínda que estean no mesmo programa.

## The cheapest alternative
Engadir unha frase ás instrucións do asistente: «coa calculadora activa, non crees formularios; explica ao usuario como facelo á man». Así deixaría de crear formularios, pero tampouco faría o traballo. O usuario pediu que o asistente faga o PDF desde a calculadora, e iso non se pode facer sen ferramentas.

## Goals
1. **Con a Calculadora activa**, o asistente le as follas: liñas, variables, variante e marcas do alumno.
2. **Escribe nelas:** crea follas, engade, cambia e borra liñas de texto, Maxima e Python, define variables e pon as marcas do alumno.
3. **Calcula unha folla** e ve os resultados e os erros de cada liña, para corrixir o que estea mal antes de entregar.
4. **Xera o PDF** do profesor ou do alumno, en N variantes, dunha folla ou de todas.
5. **Ante unha petición de preguntas con solucións**, cando a calculadora está activa, faino na calculadora e non crea ningún formulario.

## Non-goals / out of scope
- O campo de problemas dos formularios cos compoñentes da calculadora. Vai na seguinte spec.
- Que o asistente use a calculadora estando noutra ferramenta. Primeiro cambia a ela, coma xa fai coas outras.
- Gráficas novas ou un tipo de liña novo.
- Exportar a Moodle ou a outros formatos.
- Ferramentas para os módulos de terceiros: isto é só para a calculadora oficial.
- Que o asistente escolla soa as copias ou a versión cando o usuario non as dixo. Usa as que ten a folla.

## Users & context
O profe que prepara unha folla de exercicios ou un exame. Pídelle ao asistente que a escriba, que a comprobe e que lle saque o PDF para o alumnado e o seu coas solucións.

## What the user can do
Coa Calculadora activa (ou pedíndolle ao asistente que vaia a ela), o usuario pode pedir en linguaxe natural:
- «Faime unha folla de 5 derivadas con coeficientes aleatorios»;
- «Comproba que todas dan resultado»;
- «Saca o PDF do alumno con 3 variantes e o do profesor»;
- «Cambia a pregunta 2 por unha integral», «borra a última», «oculta a solución da 3 no PDF do alumno».

## What result they get
Esta é a referencia comprobable, escrita polo axente en autopilot e marcada `review-after`.

Petición, coa Calculadora activa: «Faime un exame de 3 derivadas con coeficientes aleatorios, e o PDF do alumno con 2 variantes».

Resultado:
- Unha folla nova (ou a activa, se está baleira) con 3 pares «texto co enunciado + liña de Maxima».
- Polo menos unha variable aleatoria, usada nos textos con `{nome}` e nas liñas de Maxima.
- As liñas de Maxima, calculadas e sen erros.
- Un PDF do alumno con 2 copias (variante 1 e 2), cos enunciados e ocos en vez de resultados.
- Na lista de ferramentas que usou o asistente non hai ningunha que cree ou cambie un formulario.
- A folla queda no documento da calculadora. Pódese desfacer con Ctrl+Z, coma calquera cambio do asistente.

## What it must respect
- **Calquera documento da calculadora** ábrese igual despois dos cambios do asistente. As follas que escribe o asistente ábrense igual nunha versión de Lúa que non teña estas ferramentas.
- **As regras de variables** da spec calculadora-variantes: os nomes válidos, os reservados, os rangos e o límite de 50 copias.
- **O cálculo e o PDF** son os mesmos ca os do botón: o mesmo motor illado, os mesmos tempos máximos e a mesma plantilla.
- **O historial:** cada cambio do asistente é un paso que se pode desfacer.
- **As outras ferramentas** non cambian: cronograma, actas, formularios e módulos.
- **As instrucións** dos asistentes de tarefa e de plantilla non cambian.
- **Catro idiomas** nos textos novos que ve o usuario (constitución 3.2).
- **Seguridade:** as ferramentas só tocan o documento da calculadora do proxecto aberto e non executan nada fóra do motor illado.

## How it proves it
- Tests de frontend das ferramentas novas:
  - ler devolve as follas sen os resultados grandes (SVG);
  - escribir valida e rexeita o que estea mal sen cambiar nada;
  - as marcas e as variables quedan no documento.
- Test de Go: as ferramentas da calculadora están no catálogo do asistente principal, e as instrucións do sistema mencionan a calculadora.
- Proba na web local coa petición de *What result they get*. Queda gardado na verificación:
  - a lista de ferramentas chamadas;
  - a captura da folla;
  - o PDF.

## Behaviour
- **Ler:** devolve as follas (nome e número de liñas), e a folla pedida enteira: liñas con id, tipo, entrada, marca do alumno e un resumo do resultado (texto ou erro, sen as gráficas), máis as variables, a variante e as opcións de impresión.
- **Escribir:** recibe cambios sobre unha folla:
  - engadir liñas nunha posición;
  - cambiar a entrada, o tipo ou a marca dunha liña;
  - borrar liñas;
  - mover unha liña;
  - substituír as variables;
  - cambiar a variante;
  - crear, renomear ou activar unha folla.

  Se algo non é válido (un id que non existe, un nome de variable reservado, un rango mal escrito), non cambia nada e di cal é o erro.
- **Calcular:** calcula unha folla na súa variante actual e devolve cada liña co seu resultado curto ou o seu erro. Se xa se está calculando, espera ou avisa.
- **PDF:** fixa a versión (profesor ou alumno), as copias (1–50) e o ámbito (folla ou todas), e xera o documento. Devolve se saíu ben e os avisos.
- **Sen calculadora activa:** as ferramentas din que primeiro hai que cambiar á calculadora.
- **O asistente** recibe nas súas instrucións que, coa calculadora activa, as preguntas con solucións e os exames se fan nunha folla da calculadora, non nun formulario. Se o usuario pide explicitamente un formulario, faino.

## Acceptance criteria
1. Coa calculadora activa, a ferramenta de lectura devolve as follas e, para a folla pedida, as liñas con id, tipo, entrada e marca do alumno, sen ningún SVG.
2. A ferramenta de escritura engade un texto e unha liña de Maxima nunha folla baleira, e o editor amosa as dúas liñas sen recargar.
3. Unha escritura cun nome de variable reservado (`x`) ou cun id de liña inexistente non cambia nada e devolve un erro que o nomea.
4. A ferramenta de cálculo, sobre `diff(a*x^3,x)` con `a` fixa a 3, devolve `9 x^2` (ou o seu LaTeX) para esa liña. Unha liña con erro devolve o erro.
5. A ferramenta de PDF con versión «alumno» e 2 copias deixa o documento con esas opcións e xera o PDF, igual ca o panel «Xerar PDF».
6. Cada escritura do asistente desfaise cun Ctrl+Z.
7. As instrucións do asistente principal mencionan a calculadora e as súas ferramentas. Hai un test que o comproba.
8. Na proba da petición de referencia, o asistente non chama a ningunha ferramenta que cree ou cambie formularios.
9. Textos en gl, es, en e pt. `npm test`, `go test` e a construción da web en verde.

## Points to clarify
- **suposición tomada** — o asistente escribe na folla activa se está baleira e, se non, crea unha folla nova. *Base:* non pisar o traballo do usuario. *Risco:* se o usuario quere engadir á folla que ten, teno que dicir.
- **suposición tomada** — as ferramentas fan o seu traballo no navegador, sobre o documento que ten aberto o editor, coma as do cronograma. *Base:* así o editor, o historial e o gardado xa funcionan.
- **suposición tomada** — o resumo do resultado para o asistente é o texto ou o LaTeX curto, cortado se é longo, e as gráficas só se anuncian («gráfica»). *Base:* aforrar contexto.
- **decisión diferida** — un asistente que corrixa só as liñas con erro, en bucle. Pódeo facer o usuario pedíndoo.
- **área no formulable** — se a IA escribe ben Maxima sen axuda. Medirase coa proba. Se falla moito, haberá que darlle unha axuda curta de Maxima nas instrucións.

## Revisions
- 2026-12-08 — creada en autopilot.
