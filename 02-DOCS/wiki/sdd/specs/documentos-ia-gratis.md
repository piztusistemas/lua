---
type: spec
title: Spec — Documentos con calquera IA gratuíta, sen API
description: WHAT e WHY de crear en Lúa boletíns, apuntamentos, informes con datos e formularios copiando unha petición a calquera chat de IA e pegando a resposta, sen clave nin pagamento.
tags: [sdd, spec, ia, formularios, datos, web]
timestamp: 2026-12-23T14:30:00Z
topic: sdd
slug: documentos-ia-gratis
status: aprobada en piloto automático (2026-12-23), non punto por punto · entregas 1 e 2 feitas na web; faltan as probas con persoas e nos chats reais
---

# Spec — Documentos con calquera IA gratuíta, sen API

> Slug: `documentos-ia-gratis` · Status: aprobada en piloto automático · Creada: 2026-12-23
> Inherits: [constitution](../constitution.md) v1.2.1 (3.2 catro idiomas; 5.2 datos no equipo; 6.1 teclado; 6.2 erros que din que facer; 7.1 nada bloquea; 8.2 axuda)
> Relacionadas: [asistente de datos con web e gráficos](../../ftd/asistente-datos-web-graficos.md), [trasladar](trasladar.md), [exemplos-web](exemplos-web.md)

## Problem & why
O asistente de Lúa precisa unha clave de API, que se paga. Moitos usuarios son estudantes e non poden. En cambio, case todos teñen á man un chat de IA gratuíto (ChatGPT, Gemini, Claude, DeepSeek). Hoxe o que lles responde ese chat queda no chat: para levalo a Lúa hai que copialo anaco a anaco, e pérdense as fórmulas, as solucións e as táboas.

## Cost of not building it
Quen non paga queda sen a parte de Lúa que máis tempo aforra. Os exercicios do blog, coma o informe do clima de Vimianzo, só os pode repetir quen teña clave: nunha aula, normalmente só o docente.

## The cheapest alternative
Publicar no blog unha petición xa escrita e pegar a resposta á man nun campo de texto longo. Non custa nada e vale para apuntamentos simples. Non abonda porque os exercicios non quedan coma problemas de Lúa (sen variantes nin solucións calculadas), un erro de formato déixao todo na man do estudante, e nun informe ninguén comproba as cifras.

Descartadas tamén:
- **Un `.lua` modelo:** é un ficheiro comprimido, e moitos chats gratuítos non saben abrilo nin devolvelo ben. Segue sendo o xeito de *compartir* un documento feito.
- **Un `.html` modelo (módulo):** a IA tería que programar. Falla máis, o estudante non o pode corrixir e é código alleo no seu equipo.
- **Un aplicativo á parte:** máis difícil de atopar e de manter.

## Regra que manda: sinxeleza
Prioridade fixada polo usuario: isto é para mestres e alumnado dos primeiros cursos da ESO, con pouca soltura coas TIC. Se unha función choca con esta regra, sae a función.

- **Unha pregunta por pantalla e un só botón grande.** O demais vai en pequeno, ou non está.
- **Frases de 12 palabras como máximo.** Sen «prompt», «JSON», «API», «formato», «importar» nin «esquema».
- **Lúa decide e o usuario corrixe despois.** Nada de opcións previas: nivel, cantidade ou tipo de gráfico dinse na frase ou escólleos Lúa.
- **Sempre hai un exemplo** que funciona premendo un botón, sen escribir nada.
- **Nunca se queda atrapado:** cada pantalla ten «Atrás», e ningún erro perde o escrito.

## Goals
- Sen clave nin pagamento, un estudante consegue un PDF feito con Lúa a partir dunha frase súa.
- Vale o mesmo camiño para tres cousas: **exercicios**, **apuntamentos** (ou documentación) e **informe con datos**.
- Unha persoa sen soltura coas TIC remátao á primeira e sen axuda.
- O usuario non ve nunca formatos técnicos nin ten que entender un erro da IA.
- Nun informe con datos, as contas e os gráficos fainos Lúa.
- Funciona igual no escritorio e na web.

## Non-goals / out of scope
- Substituír o asistente con API: segue igual para quen teña clave.
- Conectarse aos chats pola conta do usuario ou manexar as súas páxinas: Lúa só copia, abre e recibe texto.
- Pedirlle á IA módulos `.html`.
- Garantir que o que explica a IA é certo: Lúa comproba o formato, as contas e a orixe das cifras, non o contido.
- Datos reais de alumnado: isto é para material, non para boletíns de notas con nomes.

## Users & context
- **Mestre ou profesora con pouca soltura coas TIC** (o usuario principal): quere unha ficha para mañá. Faina, imprímea ou repártea.
- **Alumnado de 1.º e 2.º da ESO:** recibe o documento feito e resólveo ou complétao. Se o crea, faino cunha persoa adulta diante: con 12-14 anos moitos non poden ter conta nestes servizos.
- **Alumnado maior, FP e calquera persoa** sen clave: fan o camiño enteiro sós.

## Behaviour

### Camiño principal
Na lista de proxectos hai un botón: **«Crear con IA gratis»**.

| Pantalla | O que se le | O que se fai |
|---|---|---|
| **1** | «Que queres facer?» | Tres debuxos: **Exercicios · Apuntamentos · Informe con datos** |
| **2** | «Escribe o que queres» | Unha caixa e o botón «Seguinte». Debaixo: «Usar un exemplo» |
| **3** | «Pega isto no chat e copia a resposta» | Un botón: **«Copiar e abrir ChatGPT»**. En pequeno: «Usar outra IA» |
| **4** | «Xa tes a resposta? Pégaa aquí» | Un botón: **«Pegar»**. O documento ábrese só |

- Lúa lembra a IA que se usou a última vez.
- A pantalla 3 ensina cun debuxo os tres xestos: pegar, enviar, copiar.
- Ao volver de fóra, Lúa xa está na pantalla 4.
- Co documento aberto hai dous botóns á vista: **«Ver o PDF»** e **«Compartir coa clase»**.
- Se se pecha a metade, ao volver segue onde estaba.

### Que sae de cada tipo
| Tipo | O que escribe a IA | O que pon Lúa |
|---|---|---|
| **Exercicios** | enunciados e a forma de resolvelos | contas, variantes, solucións e o PDF con ou sen elas |
| **Apuntamentos** | texto con títulos, táboas, fórmulas e esquemas | índice, numeración e deseño |
| **Informe con datos** | a interpretación, a conclusión e as precaucións | datos, contas, gráficos e a fonte |

Se a persoa pide algo que non é ningunha das tres (unha rúbrica, unha ficha de laboratorio), Lúa crea o formulario coas táboas e subtáboas que fagan falta. Non hai unha cuarta opción na pantalla: nótao pola resposta.

### Informe con datos: primeiro os datos, despois a IA
Unha IA gratuíta pode inventar cifras. Por iso a orde é: **datos → contas de Lúa → texto da IA**.

1. **Pega a táboa.** Copiada dunha páxina web ou dunha folla de cálculo. Non se pregunta nada máis.
2. **Lúa fai o resto soa:** recoñece as columnas, calcula media, máximo, mínimo e tendencia, e debuxa o gráfico. Ensina o gráfico e pregunta só: «É isto?». Se faltan anos, dío.
3. **A petición á IA xa leva esas cifras** e pídelle só que as explique.
4. **Ao pegar a resposta, Lúa revisa os números.** Os que non saen dos datos quedan marcados en amarelo: «Esta cifra non sae dos teus datos».
5. O informe leva o que a persoa pediu, os gráficos e a táboa. Se dixo de onde saen os datos, tamén a fonte.

**O PDF non leva avisos nin mencións á IA** (decisión do usuario). Todo o que Lúa teña que advertir dío na pantalla, antes de crear o documento.

Quen non teña datos preme «Non teño datos»: a IA búscaos, e a pantalla di: «Datos traídos por unha IA: compróbaos».

**O exercicio de Vimianzo** é o exemplo desta opción: ao premer «Usar un exemplo», a táboa de 2000–2025 xa está posta. A clase pode facelo enteiro sen buscar nada. Despois, cada grupo repíteo pegando a táboa doutra estación.

### Compartir coa clase
O docente fai o documento unha vez e repárteo. O alumnado ábreo en Lúa sen usar ningunha IA nin ter conta. É o camiño recomendado en 1.º e 2.º da ESO.

### Casos límite
- **Resposta con texto arredor, comiñas raras ou unha coma de máis:** entra igual, sen dicir nada.
- **Resposta cortada:** Lúa dío e dá a frase para pedir o que falta. O seguinte anaco xúntase co anterior.
- **Resposta mal feita:** primeiro Lúa arranxa o que pode, sen dicir nada. Se non chega: «A IA equivocouse. Pídelle que o corrixa», cun só botón que copia a mensaxe e abre o chat. Se falla outra vez, créase o documento co que si se entende.
- **Pega a petición no canto da resposta:** avísao e di cal é o paso que falta.
- **Pega un texto normal, sen o formato pedido:** gárdase coma apuntamentos.
- **O navegador non deixa copiar ou abrir a páxina:** a petición queda á vista, seleccionada, coa ligazón ao lado.
- **Petición demasiado longa** (moitos datos): vai o resumo calculado, non a táboa enteira.

### Seguridade e privacidade
- Lúa non envía nada: é a persoa quen pega a petición no chat.
- Na pantalla 3, unha liña sobre a idade: «Menores: usádeo cunha persoa adulta».
- Aviso fixo na pantalla 3: «Non poñas nomes nin datos persoais».
- A opción non se ofrece dentro dun formulario con datos reais (modo produción).
- O texto pegado é contido, nunca ordes: non pode cambiar opcións, borrar nada nin instalar módulos.
- Crear sempre fai un documento novo. Nunca pisa outro.

## Feitos comprobados (2026-12-23)
- Lúa xa ten o mesmo xesto no deseño das plantillas: copiar instrucións para outra IA e pegar o resultado.
- Lúa xa le un formulario con datos nun só ficheiro de texto, con validación e subtáboas, e xa importa CSV.
- O informe do artigo (`Clima.lua`) é un só campo de texto longo con gráficos escritos pola IA: as cifras non quedan gardadas coma datos.
- Desde o navegador, o **INE** e **Eurostat** permiten a lectura directa. **datosclima.es** non a permite. No **IGE** a proba non foi concluínte.
- O asistente con API si consultou datosclima.es desde o escritorio, enviando os formularios da páxina.

## Acceptance criteria
**Sinxeleza**
- Given 5 persoas con pouca soltura coas TIC (docentes e alumnado) que non viron isto antes, When se lles pide «fai unha ficha de fraccións», Then polo menos 4 teñen o PDF en menos de 5 minutos e sen axuda.
- Given calquera pantalla do camiño, When se mira, Then ten unha pregunta, un só botón principal e ningunha frase de máis de 12 palabras.
- Given os textos nos catro idiomas, When se revisan, Then non sae ningunha palabra da lista prohibida.
- Given calquera dos tres tipos, When se preme «Usar un exemplo», Then chégase ao documento sen escribir nada.
- Given un documento compartido polo docente, When un alumno o abre, Then pode completalo e sacar o PDF sen conta nin IA.

**Camiño común**
- Given unha Lúa sen ningunha clave, When o usuario abre «Crear con IA gratis», Then pode chegar á pantalla 4 sen que se lle pida clave, conta de Lúa nin pagamento.
- Given a pantalla 3, When preme o botón, Then a petición está no portapapeis e ábrese a páxina dese servizo.
- Given unha resposta válida rodeada de texto, con comiñas tipográficas ou cunha coma final de máis, When a pega, Then créase o documento sen ningún aviso.
- Given unha resposta cortada, When a pega, Then ve a frase para pedir o resto, e ao pegar o segundo anaco créase o documento completo.
- Given unha resposta con erros, When preme o botón de corrixir, Then o portapapeis leva unha mensaxe que nomea cada erro.
- Given calquera erro, When se amosa, Then o texto non contén palabras técnicas de formato e di o seguinte paso.
- Given un texto pegado con ordes ou cun módulo, When se crea o documento, Then non cambia ningunha opción nin se instala nada.
- Given un proxecto con documentos, When se crea outro así, Then os anteriores seguen idénticos.
- Given o camiño pechado na pantalla 3, When se volve abrir, Then segue alí coa mesma petición.
- Given só o teclado, When se percorren as catro pantallas, Then todo se pode facer.
- Given gl, es, en ou pt, When se usa a pantalla, Then os textos e a petición están nese idioma.

**Tipos**
- Given unha resposta con 10 exercicios numéricos, When se xera con dúas variantes, Then saen dúas versións con números distintos e as súas solucións calculadas por Lúa.
- Given uns apuntamentos con títulos, unha táboa e unha fórmula, When se xera o PDF, Then os tres saen con formato.
- Given unha petición dunha rúbrica con subtáboa, When se crea, Then o formulario ten a subtáboa, os datos de mostra e os totais calculados.

**Datos**
- Given a serie anual de Vimianzo 2000–2025 de `Clima.lua` pegada coma táboa, When Lúa calcula, Then a tendencia é +0,66 °C por década (±0,01) e o gráfico ten 26 puntos.
- Given unha táboa con coma decimal, When se pega, Then os números lense ben.
- Given unha táboa cun ano que falta, When se analiza, Then Lúa nomea ese ano e non o inventa.
- Given unha resposta cunha cifra que non está nos datos nin nas contas, When se pega, Then esa cifra sae marcada antes de crear o informe.
- Given datos traídos pola IA, When se pega a resposta, Then a pantalla pide comprobalos.
- Given calquera documento creado así, When se xera o PDF, Then non leva ningún aviso nin mención á IA que a persoa non pedise.
- Given un informe con datos do que se dixo a fonte, When se xera, Then a fonte aparece.

**Antes de construír a pantalla**
- Given as peticións dos tres tipos, When se proban en ChatGPT, Gemini, Claude e DeepSeek gratuítos con tres temas cada unha (36 probas), Then polo menos 33 entran á primeira ou cunha soa corrección. Se non chega, revísase a petición antes de seguir.

## Entregas propostas
| Entrega | Contido | Por que nesta orde |
|---|---|---|
| **0** | As tres peticións e as 36 probas a man | Se isto falla, o resto non serve |
| **1** | As catro pantallas con exercicios e apuntamentos, compartir e a proba con 5 persoas | O que máis se usa |
| **2** | Informe con datos, co exemplo de Vimianzo | Vale para calquera fonte |
| **3** | Rúbricas e fichas con subtáboas; fontes públicas directas (INE) | O máis variable |

## Points to clarify
- **pregunta abierta** — ¿Que IA sae no botón grande a primeira vez? Recomendación: a que mellor saia nas 36 probas.
- **suposición tomada** — unha parte do alumnado de 1.º e 2.º non pode ter conta por idade. *Base:* estes servizos poñen idade mínima e cambia entre eles; hai que ler as condicións vixentes antes de publicar. *Riesgo:* se un permite o uso sen conta, podería ir no botón grande.
- **suposición tomada** — os servizos son ChatGPT, Gemini, Claude e DeepSeek («DeepSearch» na petición orixinal). *Base:* o nome máis parecido. *Riesgo:* só cambia un botón.
- **suposición tomada** — na versión de escritorio tamén se pegan os datos de datosclima.es, para que as instrucións da aula sexan iguais. *Base:* un só camiño é máis doado de explicar. *Riesgo:* no escritorio podería ser automático e o usuario botalo en falta.
- **suposición tomada** — a tendencia é unha recta de mínimos cadrados. *Base:* é a do artigo. *Riesgo:* en series curtas ou con saltos engana; o texto debe dicilo.
- **decisión diferida** — ler o INE directamente desde Lúa (entrega 3).
- **decisión diferida** — lectura automática de datosclima.es e do IGE desde a web: precisaría un servidor propio de por medio.
- **decisión diferida** — unha colección de boletíns feitos para quen non poida usar ningunha IA (idade mínima, centro sen acceso). Xa se pode cubrir con [exemplos-web](exemplos-web.md).
- **área no formulable** — como cambiarán os límites e as páxinas dos servizos gratuítos. O deseño só depende de poder copiar e pegar.

## Revisions
- **2026-12-23** — O usuario fixa a sinxeleza como prioridade (mestres e primeiros cursos da ESO, pouca soltura coas TIC). Cambios: catro pantallas cunha soa pregunta; «Á medida» deixa de ser unha opción visible; fóra os campos de nivel, materia e cantidade, a escolla da fonte e a das columnas; exemplo listo en cada tipo; «Compartir coa clase»; proba con 5 persoas como criterio.
- **2026-12-23** — Respostas do usuario: as 36 probas pásaas el, aos poucos, e se a idea falla elimínase. O PDF non di nada da IA nin leva avisos: só o informe pedido. As probas fanse con [`proba-ia/proba-ia.html`](../../../../proba-ia/proba-ia.html).
- **2026-12-23** — Feitas as entregas 1 e 2. Cambios: o botón é da lista de proxectos, non un módulo (un módulo corre illado, sen portapapeis, e habería que instalalo). ChatGPT vai no botón grande a primeira vez: deixa usar o chat sen conta. A corrección cópiase para pegar no mesmo chat, sen abrir outro. Se a IA non atopa os datos, Lúa propón pegar unha táboa. A IA ten un sitio (AVISO) para dicir as súas dúbidas: sae na pantalla, nunca no PDF. «Compartir coa clase» garda o `.lua` cun só clic. As respostas de proba pasaron de 36 feitas a man a 59 reais (58 de Claude, 1 de Gemini); ChatGPT e DeepSeek seguen sen probar.
- **2026-12-23** — Petición do usuario: o botón pasa á barra da esquerda, debaixo de Módulos, coma un logo de cor. A petición pide a resposta nun só cadro para copiar, e os debuxos e esquemas en LaTeX (TikZ ou circuitikz).
- **2026-12-23** — Petición do usuario: os exercicios levan un esquema sinxelo do enunciado sempre que axude, sen pedilo. Os exemplos de «Usar un exemplo» son máis completos e piden debuxos.
- **2026-12-23** — Petición do usuario: o botón pasa ao comezo da barra de arriba, co texto «Crear con IA». Sen proxectos, as tres tarxetas saen no inicio. No paso 3 vense os catro chats e a petición enteira («Ver o texto»).
- **2026-12-23** — Petición do usuario: o informe pregunta a páxina, os datos e que comprobar ([detalle](../../ftd/informe-tres-preguntas.md)). Substitúe o paso que empezaba por pegar a táboa.
- **2026-12-23** — Petición do usuario: o exemplo do informe xa non trae unha táboa (só enche as tres preguntas) e Grok súmase aos chats.
