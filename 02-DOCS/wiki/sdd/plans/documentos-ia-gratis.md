---
type: plan
title: Plan — Documentos con calquera IA gratuíta
description: Contrato entre o motor Go e as pantallas de «Crear con IA gratis», reparto do traballo e probas.
tags: [sdd, plan, ia, formularios]
timestamp: 2026-12-23T18:00:00Z
topic: sdd
slug: documentos-ia-gratis
status: aprobado en piloto automático (2026-12-23), non punto por punto
---

# Plan — Documentos con calquera IA gratuíta

Spec: [documentos-ia-gratis](../specs/documentos-ia-gratis.md).

## Decisións
- **Botón no inicio, non módulo.** Un módulo corre illado, sen rede nin portapapeis, e hai que instalalo.
- Todo o que entende, calcula ou crea é Go. O JavaScript só pinta, copia, abre e pega.
- Cada documento é un **proxecto novo** cun formulario. Nunca toca outro.
- As fraccións simplifícaas Lúa, non a IA.
- Sen dependencias novas.

## Contrato (métodos de `App`, en `documento_ia.go`)
```go
type PedidoIA struct {
	Tipo     string `json:"tipo"`     // "exercicios" | "apuntamentos" | "informe"
	Que      string `json:"que"`      // a frase do usuario
	Idioma   string `json:"idioma"`   // gl | es | en | pt
	Datos    string `json:"datos"`    // só informe: a táboa pegada, tal cal
	Fonte    string `json:"fonte"`    // só informe, opcional
	SenDatos bool   `json:"senDatos"` // só informe: que os busque a IA
}
type ContaIA struct { Nome, Valor string }               // json: nome, valor (xa no idioma)
type DatosIA struct {                                     // json en minúscula inicial
	Columnas []string; Filas [][]string                  // como se len
	Contas []ContaIA; Faltan []string                    // Faltan: anos que non están
	Grafico string                                       // data:image/png;base64,…
	Aviso string                                         // baleiro se todo vai ben
}
type LecturaIA struct {
	Estado string     // "ben" | "cortada" | "erro" | "peticion" | "baleira"
	Titulo string
	Erros []string    // en linguaxe da xente, sen palabras técnicas
	Cifras []string   // informe: cifras que non saen dos datos
	Correccion string // texto para copiar e pegar no mesmo chat
	Texto string      // o acumulado (unidas as partes): vai no seguinte paso
	Aproveitable bool // con erros, pero pódese crear co que se entende
}
type DocumentoIA struct { Proxecto, Ferramenta, Nome string; Avisos []string } // Ferramenta = "form:<id>"

func (a *App) ExemploIA(tipo, idioma string) PedidoIA
func (a *App) AnalizarDatosIA(datos, idioma string) (DatosIA, error)
func (a *App) PeticionIA(p PedidoIA) (string, error)
func (a *App) LerRespostaIA(p PedidoIA, anterior, texto string) (LecturaIA, error)
func (a *App) CrearDocumentoIA(p PedidoIA, texto string) (DocumentoIA, error)
```
`CrearDocumentoIA` deixa o proxecto creado e **non** aberto: ábreo o frontend.

## Reparto
| Quen | Ficheiros |
|---|---|
| Motor | `lua/lua/documento_ia*.go`, `lua/lua/idiomas/go/*.json` |
| Pantallas | `frontend/src/crear/*`, `frontend/src/formularios/proxectos.js`, `main.js`, `style.css` se cómpre, `idiomas/{gl,es,en,pt}.json` |
| Integración | bindings, compilación web, proba no navegador, axuda, docs |

## Probas
- Go: petición, lectura (ben, cortada en dous, arredor, sen formato, petición pegada, ordes), datos de Vimianzo (+0,66 °C/década, 26 puntos), creación, seguridade.
- vitest: as catro pantallas, teclado, reanudar, sen portapapeis.
- Respostas reais de IA gardadas en `lua/lua/testdata/ia/`.
