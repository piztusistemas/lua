---
type: spec
title: Spec — Subcapítulos e datos compartidos
description: Estudo de como dar máis fondura ás táboas (capítulo, subcapítulo, apartado…) e como usar un mesmo catálogo en varios proxectos, con custo e recomendación. Sen código.
tags: [sdd, spec, formularios, formulas, datos]
timestamp: 2026-12-23T12:00:00Z
topic: sdd
slug: datos-compartidos
status: proposta (sen aprobar; Fase 5 de ferramentas-profesionais, só estudo)
---

# Spec — Subcapítulos e datos compartidos

> Herda: [constitution](../constitution.md) · Vén de: [ferramentas-profesionais](ferramentas-profesionais.md) · Decisións: [decisions](../decisions.md)

## Problema
1. **Fondura.** Unha táboa admite 3 niveis (`maxNiveisTaboa`). Capítulo → partida → medición xa os gasta: non cabe un subcapítulo. Pasa igual en unidade → bloque → criterio → indicador, ou en edificio → planta → aula → equipo. O conversor BC3 sae do paso xuntando os nomes («Pai › Fillo»), e pérdese o subtotal do pai.
2. **Repetición.** Os prezos, os criterios dunha materia ou o inventario do taller cópianse en cada proxecto. Ao corrixir un, os outros quedan vellos.

## Quen o precisa
| Uso | Xerarquía | Catálogo |
|---|---|---|
| Departamento | bloque → criterio → indicador | criterios e pesos da materia |
| Taller | edificio → aula → armario | ferramenta e provedores |
| Obra (Roque) | capítulo → subcapítulo → partida | prezos básicos |
| Memoria de proxecto | apartado → subapartado | normativa citada |

## Parte 1 · Máis fondura

### Opción A — subir o límite de niveis
Pasar `maxNiveisTaboa` de 3 a 5.
- **Fórmulas:** cada nivel é unha columna distinta, coas súas fórmulas repetidas. Os ámbitos xa son recursivos: non hai que tocar o motor.
- **Informes:** `agrupar` e `despregar` traballan nun nivel. Con 5 hai que encadear nodos, e cada informe queda atado a unha fondura.
- **Editor:** táboas dentro de táboas dentro de táboas. Xa con 3 custa lelo; con 5 non cabe na pantalla.
- **Fallo de fondo:** a fondura é fixa. Un capítulo sen subcapítulos obriga a crear un baleiro.
- **Custo:** pequeno no motor, grande para quen deseña e quen enche.

### Opción B — unha táboa que se contén a si mesma
Unha subtáboa coas mesmas columnas ca a súa táboa.
- **Fórmulas:** o esquema deixa de ser unha árbore finita. Todo o que hoxe percorre `columnas` (validación, ámbitos, traducións, buscas, IA, exportación) ten que saber parar.
- **Informes:** hai que inventar como se despregan filas de fondura descoñecida.
- **Editor:** o mesmo problema visual ca A, e mover unha partida de capítulo é sacala dun sitio e metela noutro.
- **Gardado por cambios:** as rutas alónganse cos niveis, e mover unha rama rescríbea enteira.
- **Custo:** o maior dos tres.

### Opción C — táboa plana con «pai» (recomendada)
As filas seguen nunha soa lista. Unha columna di de que fila colgan.

```json
{"id": "capitulos", "tipo": "taboa", "pai": "dentro_de", "columnas": [
  {"id": "codigo", "tipo": "texto", "etiqueta": "Código"},
  {"id": "dentro_de", "tipo": "referencia", "taboa": "capitulos", "etiqueta": "Dentro de"},
  {"id": "partidas", "tipo": "taboa", "columnas": ["…"]},
  {"id": "propio", "tipo": "numero", "formula": "suma(partidas.importe)"},
  {"id": "importe", "tipo": "numero", "formula": "propio + suma(fillos.importe)"}
]}
```

- **Fórmulas:** unha lista nova no ámbito da fila, `fillos.<columna>`, cos valores dos fillos directos. Valen `suma`, `max`, `contar` e `suma_se` sen cambialos. Calcúlase dos fillos cara ao pai, cunha pasada: custo proporcional ás filas. O total do documento é `suma(capitulos.propio)`, para non contar dúas veces.
- **Validación:** hoxe unha táboa non pode referirse a si mesma (`go.calculo.a_si_mesma`). Permitiríase só na columna de `pai`. Un círculo (A dentro de B, B dentro de A) ou un pai que non existe é un aviso coa fila, e esa fila trátase coma se estivese arriba.
- **Informes:** o destino «táboa» e o nodo «despregar» seguen a orde da árbore, e o título do grupo leva o nivel da fila. Os informes que non usen `pai` non cambian.
- **Editor:** a mesma reixa de sempre, con sangría e catro accións por fila: meter dentro, sacar, subir e baixar (a rama enteira). Quen non use `pai` non ve nada novo.
- **Gardado:** mover unha rama é cambiar un valor nunha fila.
- **Compatibilidade:** capacidade `arbore`. Un formulario actual pásase engadindo dúas columnas; os datos vellos valen (sen pai, todo está arriba).
- **Custo:** medio, repartido entre cálculo, informes e editor. Sen formato novo de datos.
- **Límite:** o pai refírese pola clave (primeira columna). Ao renumerar un código hai que cambialo tamén nos fillos; faino o editor na mesma acción.

### Comparación
| | A: máis niveis | B: recursiva | **C: con pai** |
|---|---|---|---|
| Fondura | fixa | libre | libre |
| Fórmulas | repetidas por nivel | motor novo | unha lista nova |
| Informes | atados á fondura | motor novo | a mesma táboa, en orde |
| Editor | non cabe | non cabe | sangría |
| Mover unha rama | rescríbea | rescríbea | un valor |
| Formularios actuais | igual | igual | igual |
| Custo | pequeno | grande | medio |

**Descartado tamén:** sacar a xerarquía do código («01.02.03»). Non pide columna, pero un código mal escrito cambia un total sen avisar.

## Parte 2 · Catálogos

### Que é
Un catálogo é un formulario da biblioteca que só ten táboas, cos seus datos. Edítase coma calquera outro. Unha referencia pode apuntar a el:

```json
{"id": "recurso", "tipo": "referencia", "taboa": "catalogo:prezos_2026/recursos"}
```

### De onde se le o valor
| | Ligazón viva | Copia ao escoller | **Copia con orixe (recomendada)** |
|---|---|---|---|
| Que garda o documento | só a clave | os valores | clave, valores, catálogo e revisión |
| Se cambia o catálogo | cambian todos os documentos, tamén os entregados | nada, e non se sabe | nada, e Lúa di que hai valores novos |
| Se se leva a outro equipo | rompe | funciona | funciona |

**Regra:** un documento non cambia só. Os valores usados viaxan nel. Cando o catálogo teña outra revisión, Lúa di cantas filas cambiaron, amosa antes e despois, e a persoa decide.

### Conxelar o entregado
«Marcar como entregado» deixa de ofrecer valores novos nese documento. Pódese desfacer. Non é unha sinatura nin impide editar: evita que un orzamento ou unhas notas xa entregadas cambien por accidente.

### Comportamento
- **Gardado no documento:** só as filas usadas, nunha zona `catalogos` aparte dos valores, cunha pegada de contido como revisión (a mesma idea da Fase 2).
- **No `.lua`:** van as filas usadas. O catálogo enteiro, só se quen o saca o marca.
- **Fórmulas:** `recurso.prezo` escríbese igual. O motor le da copia do documento.
- **Se falta o catálogo:** o documento calcula e xérase igual; só non se poden escoller filas novas.
- **Módulos:** un permiso novo para ler catálogos, que se pide ao abrir.
- **Datos persoais:** un catálogo con alumnado ou clientes é datos reais. Segue as regras de produción: non vai á IA nin sae nun `.lua` sen aviso.
- **Peso na web:** lese ao abrir o documento que o usa. Nada na descarga inicial.
- **Capacidade:** `catalogos`.

### Custo
Maior ca a Parte 1: toca referencias, almacén, Trasladar, permisos e unha pantalla de diferenzas. O cálculo case non cambia.

## Recomendación
1. **Opción C** primeiro: resolve os subcapítulos, é a máis barata das que non fixan a fondura e serve para docencia.
2. **Catálogo con copia e orixe** despois, noutra fase. Antes, probar con dous departamentos se de verdade reutilizan táboas: se só o pide un caso, «Traer filas doutro proxecto» (unha copia simple) abonda.
3. Non facer as dúas xuntas: comparten a referencia, e un erro alí afecta aos totais.

## Criterios de aceptación (se se aproba)
1. Tres niveis de capítulo con partidas en todos: o importe do pai é o propio máis o dos fillos, e o total non conta nada dúas veces.
2. Un círculo ou un pai inexistente dá un aviso coa fila; o resto calcúlase.
3. Mover unha rama con 200 filas garda un só cambio.
4. 3.000 partidas en 5 niveis calcúlanse sen pasar do 10 % do tempo da mesma obra plana.
5. Os formularios sen `pai` nin catálogo saen idénticos á referencia, e Roque dá 4.388,53 €.
6. Cambiar un prezo no catálogo non move ningún documento ata que a persoa acepta.
7. Un `.lua` con filas de catálogo ábrese e xérase nun equipo que non o ten.
8. Unha Lúa sen `arbore` ou `catalogos` rexeita o formulario cunha mensaxe clara.

## Fóra
Varias persoas editando á vez, catálogos en liña con subscrición, e importar bases de prezos comerciais.

## Por decidir
- Apróbase a opción C como fase seguinte?
- «Entregado» debe impedir editar, ou abonda con non ofrecer valores novos? Proposta: abonda.
- Un catálogo é da biblioteca ou tamén pode ser dun proxecto? Proposta: só da biblioteca.
