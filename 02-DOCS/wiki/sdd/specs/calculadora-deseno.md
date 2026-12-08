---
type: spec
title: Spec — Calculadora con deseño propio
description: WHAT e WHY dun deseño e unha estrutura propios para a calculadora de Lúa, que deixe de lembrar a calcme.com sen perder ningunha función.
tags: [sdd, spec, calculadora, deseno]
timestamp: 2026-12-08T19:00:00Z
topic: sdd
slug: calculadora-deseno
status: approved in autopilot, not item by item (usuario, 2026-12-08: «Ata o final só»; referencia de deseño escollida polo axente → review-after)
---

# Spec — Calculadora con deseño propio

> Slug: `calculadora-deseno` · Status: approved in autopilot · Creada: 2026-12-08
> Inherits: [constitution](../constitution.md) (3.2 catro idiomas; 6.1 teclado; 6.2 erros que din que facer; 7.1 non bloquear).
> Relacionadas: [calculadora](calculadora.md) (a función que non se pode perder), [calculadora-variantes](calculadora-variantes.md) (os seus controis viven neste deseño), [plataforma-modulos](plataforma-modulos.md) (a calculadora é un módulo oficial illado).

## Problem & why
A calculadora naceu imitando calcme.com (decisions.md 2026-12-07, «Calculadora ao estilo de CalcMe»). Leva a mesma estrutura:
- barra de accións enriba, que envolve a liña activa;
- paleta lateral de funcións por temas;
- pestanas de follas enriba e liñas de entrada → resultado.

Agora vai incrustada en Lúa e repártese con ela. O usuario non quere que se pareza a un produto comercial alleo. Quere que teña identidade propia e que encaixe con Lúa.

## Cost of not building it
A calculadora segue parecendo unha copia de CalcMe. Isto ten dous custos:
- **Confusión:** quen coñece CalcMe pensa que é unha versión de CalcMe.
- **Risco:** un parecido de aspecto cun produto comercial é un risco pequeno pero evitable para un proxecto que quere vender contido e servizos.

Ademais, as variantes (spec irmá) necesitan sitio na interface, e a estrutura actual non o ten.

## The cheapest alternative
Cambiar só as cores e as iconas. Non abonda: o que fai que se recoñeza é a estrutura (a barra que envolve, a paleta lateral, a disposición). Cunhas cores novas, a estrutura seguiría recoñecéndose.

## Goals
1. Unha **estrutura distinta**: a forma de chegar ás accións, ás funcións e ás follas cambia, non só a pel.
2. **Ningunha función perdida**: todo o do inventario de *What it must respect* segue ao alcance, co rato e co teclado.
3. **Integrada co aspecto de Lúa**: as cores, a tipografía e os botóns son os de Lúa, non os dun produto alleo.
4. **Sitio para as variantes**: o deseño prevé onde van as variables, a «Nova variante» e os PDF de alumno e de profesor (spec irmá).

## Non-goals / out of scope
- Cambiar o que calcula ou como imprime. Iso é a spec `calculadora` e a irmá `calculadora-variantes`.
- Cambiar o formato dos documentos gardados: as follas existentes ábrense igual.
- Un tema escuro propio da calculadora. Segue o que faga Lúa.
- Taboleiro gráfico interactivo, modo proxector ou entrada por voz: quedan para despois.
- Animacións de adorno.

## Users & context
Un profe que prepara exercicios ou fai contas na clase, en pantalla de portátil ou proxectada. Usa sobre todo o teclado mentres escribe e o rato para buscar funcións que non lembra.

## What the user can do
O mesmo ca hoxe, cunha disposición nova:
- escribir liñas de Maxima, Python e texto;
- aplicar accións á liña (aproximar, simplificar, expandir, factorizar, substituír, resolver, derivar, integrar, límite, gráfica 2D, gráfica 3D);
- dar formato (fracción, potencia, cadrado, subíndice, raíz, raíz n, valor absoluto, parénteses, factorial…);
- buscar funcións por tema;
- xestionar as follas (crear, renomear, borrar, moverse);
- cambiar entre o modo visual e o de código;
- calcular e cancelar;
- escoller que se imprime.

## What result they get
A pantalla segue a proposta de deseño escollida entre 2-3 direccións, presentadas coma maquetas. Gárdase a imaxe da escollida en `02-DOCS/wiki/sdd/specs/calculadora-deseno/` como referencia. En autopilot escolle o axente e queda como `review-after` para que o usuario a confirme.

## What it must respect
**Inventario de funcións**, todas ao alcance despois do cambio:
- 11 accións, cos seus atallos `Ctrl+Maiús+<letra>`;
- a barra de formato completa e os atallos visuais (`/` fracción en modo visual…);
- os 12 temas da paleta con todas as súas funcións;
- follas: nova, renomear (dobre clic ou F2), borrar, frechas;
- liñas: engadir, borrar, cambiar o tipo, `Alt+↑/↓`;
- `Intro`, `Maiús+Intro`, `Ctrl+Intro` e `Tab` cos seus comportamentos de hoxe;
- modo visual ou código por liña;
- resultado vello marcado cando cambia a entrada;
- comprobacións `?` (si, non, indeterminado);
- gráficas SVG;
- o estado (calculando, segundos, erros);
- «Imprimir esta folla» ou «Imprimir todas».

**Restricións:**
- Módulo illado: un só HTML, sen rede, menos de 8 MB (plataforma-modulos).
- Textos en catro idiomas.
- Usable só co teclado.
- A mesma calculadora na web e no escritorio.
- Os documentos gardados ábrense sen cambios.

## How it proves it
- **Inventario:** un test automático por cada elemento, que comproba que a función existe e responde (clic e atallo). O informe queda na verificación.
- **Capturas:** antes e despois, na web local, gardadas no cartafol da spec.
- **Comparación con calcme.com:** unha táboa coas diferenzas de estrutura, xunto ás capturas.
- **Probas existentes:** os tests de `calculadora` seguen en verde.

## Behaviour
- Ao abrir a calculadora vese a estrutura nova coas follas existentes, sen recalcular.
- Cada función do inventario está a un ou dous clics, ou cun atallo. Ningunha desaparece.
- As funcións menos usadas poden ir dentro dun buscador ou dun menú, pero ningunha queda sen camiño.
- Se a xanela é estreita, a disposición recolócase e todo segue alcanzable.

## Acceptance criteria
1. Dada a calculadora nova, cada elemento do inventario ten un test que o activa (clic e/ou atallo) e o test pasa.
2. Dado un documento gardado coa versión anterior, ao abrilo vense as mesmas follas, liñas e resultados.
3. A pantalla non ten unha barra de accións que envolva a liña activa enriba das follas nin unha paleta lateral fixa por temas, os dous trazos estruturais de CalcMe, salvo que a proposta escollida os xustifique doutro xeito e o diga.
4. Os textos novos existen en gl, es, en e pt.
5. Todo o inventario é alcanzable só co teclado.
6. O módulo construído pesa menos de 8 MB e funciona na web local e no escritorio.
7. `npm test`, `go test ./...` e a construción da web en verde.

## Points to clarify
- **suposición tomada** — a busca de funcións (escribir «deriv» e atopar `diff`) substitúe a paleta fixa. *Base:* é a forma máis distinta de CalcMe sen perder funcións. *Risco:* se o usuario bota en falta ver todas as funcións dun golpe, cómpre un panel despregable.
- **suposición tomada** — a referencia visual escóllea o axente en autopilot. *Base:* o usuario pediu «ata o final só». *Risco:* que non lle guste; o cambio é só de interface e pódese refacer.
- **decisión diferida** — modo proxector e gráficas con deslizantes (apartados 2 e 3 da proposta).

## Revisions
- 2026-12-08: creada en autopilot.
