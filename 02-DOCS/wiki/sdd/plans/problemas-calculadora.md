---
type: plan
title: Plan — problemas coas pezas da calculadora
description: Como se constrúe a spec problemas-calculadora.
tags: [sdd, plan, calculadora, problemas]
timestamp: 2026-12-08T23:30:00Z
topic: sdd
slug: problemas-calculadora
status: done
---

# Plan — problemas-calculadora

Spec: [problemas-calculadora](../specs/problemas-calculadora.md).

## Arquitectura
- **A. Cálculos coma liñas de Maxima** (`formularios/problemas.js`):
  - **Ctrl+K** no campo da expresión abre un buscador novo e reutilizable, `calculadora/buscador-funcions.js`. Os datos e a busca veñen de `buscarFuncions` (modelo da calculadora); as funcións insírense con `insirir` e as accións con `envolver`. O editor da calculadora segue co seu buscador, porque é o mesmo modelo, e así non se toca código xa verificado.
  - **«∑»** abre `abrirEditorFormulas` con `maximaATex(expr)` e, ao aceptar, escribe `texAMaxima(tex)`.
  - **O valor** sae de `estado.calc.get(p.id).valores[nome]`, en KaTeX, e actualízao `actualizarVistasProblemas` sen repintar as caixas (así non se perde o foco).
- **B. Ida e volta coa calculadora:**
  - `calculadora/problema.js` gaña `follaDeProblema(p, orixe)` e `problemaDeFolla(folla, orixinal)`, que son funcións puras.
  - A folla leva `orixe: {proxecto, formulario, campo, problema, nome}`, e o modelo da calculadora consérvaa en `normalizarDoc`.
  - O botón «Editar na calculadora» do problema chama a unha acción do editor do formulario (`accions.editarNaCalculadora`). En `main.js`:
    1. volca o formulario;
    2. engade a calculadora ao proxecto se non a ten;
    3. mete a folla no documento da calculadora (`substituirPlan`);
    4. cambia a ela.
  - No módulo, unha folla con `orixe` amosa unha barra con «Volver ao formulario». Ao premela:
    1. traduce a folla;
    2. le os datos co SDK;
    3. substitúe o problema polo id e escribe;
    4. pídelle a Lúa que volva ao formulario cunha ruta local nova, `POST /documento/ir`, coma `/documento/xerar`.

    O anfitrión xa volca e volve ler o formulario ao escribir.
- **C. O asistente de datos:**
  - nas instrucións e na descrición de `formulario_datos_cambiar`, permítese `solucion {texto, resultado, calculos}`;
  - unha ferramenta nova, `formulario_problemas_calcular` (frontend), calcula cos mesmos `CalcularProblemas` e devolve os valores e os fallos por problema.

## Tarefas
| T | Que | Criterio | Risco | Comprobación |
|---|---|---|---|---|
| T1 | `buscador-funcions.js` + cálculos con Ctrl+K, «∑» e valor | AC1, AC2 | 1 | vitest |
| T2 | `follaDeProblema` / `problemaDeFolla` | AC3, AC5 | 1 | vitest (ida e volta) |
| T3 | Botón, anfitrión, barra no módulo, «Volver ao formulario» | AC4 | 1 | vitest e web |
| T4 | Asistente de datos: solución e cálculo | AC6 | 1 | vitest e go test |
| T5 | Textos e peche | AC7 | — | gate |
