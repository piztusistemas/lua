---
author: Martín Pardiñas
branch: main
status: in-progress
---
# Auditoría de seguridade de Lúa

## Intent
Atopar e arranxar o que poida ser perigoso en Lúa. O risco principal son os ficheiros alleos (`.lua`, plantillas, formularios), as páxinas web e as respostas da IA.

## Scope
- Dentro: `lua/lua`, `edicion/`, `buxo/` e `lua/lua_installer`.
- **Condición do usuario (2026-12-14): ningún arranxo pode quitar unha función.** Onde bloquear rompería un uso lexítimo, avísase.
- Fóra: asinar as publicacións e cambiar a canle de actualización. Quedan como risco residual.

## Checklist
Pedido do usuario (2026-12-14): **loop de 5 voltas con arreglos acumulativos**. Cada volta: test en vermello, arranxo, test en verde e suites completas comparadas coa foto de partida. Cada arranxo leva un test que fallaba antes (constitución 2.3).

**Volta 1. Ficheiros alleos que executan código ou levan a clave**
- [x] O motor de LaTeX dunha plantilla allea só pode ser `pdflatex`, `xelatex` ou `lualatex` (antes lanzábase calquera programa).
- [x] Copia completa allea: non cambia o servidor da IA mentres queda a clave propia, nin o executable de Maxima.
- [x] Copia completa doutro equipo: os proxectos entran «de fóra» (motor illado), coma ao importalos un a un.
- [x] Deseñador: un tipo de campo alleo non se pinta como HTML.
- [x] Opcións: un servidor da IA que non é o do provedor escollido vese sempre (antes quedaba agochado). Atopado nesta volta.

**Volta 2. Segredos e sistema**
- [x] `settings.json` (clave da IA): só o le o usuario, tamén se xa existía.
- [x] Windows: abrir un ficheiro non pasa por `cmd`.
- [x] LaTeX: `shell-escape` restrinxido sempre. Ler ficheiros persoais: aviso, sen bloquear.

**Volta 3. Rede**
- [x] Web do asistente: compróbase o enderezo real ao conectar (DNS rebinding).
- [x] IA: a clave non segue unha redirección a outro servidor, e a resposta ten límite.
- [x] Actualizacións: límite de tamaño ao descomprimir.

**Volta 4. Tempos e dependencias**
- [x] Procesos externos con tempo máximo (5.4).
- [x] Go e módulos con vulnerabilidades coñecidas, actualizados.

**Volta 5. Revisión en contra**
- [x] Releer todos os cambios buscando saltos e funcións perdidas; suites, `vet`, `gofmt`, `govulncheck`.
- [x] Copia completa allea: non pode traer `ubicacions.json` (poñía un proxecto en calquera cartafol do equipo). Atopado nesta volta.
- [x] A marca «de fóra» non se salta cunha clave escrita con outras maiúsculas (fallo do arranxo da volta 1).

## Evidence
- **Foto de partida (2026-12-14):** `go test` en verde nos catro módulos (Lúa: 548 tests) e `npm test` → 967.
- **Volta 1.** En vermello antes: `MotoresParaProbar("malo") = [malo pdflatex xelatex]`; a copia allea deixaba `IABaseURL:https://malo.example/v1` con `IAAPIKey:clave-local`, `MaximaPath:/tmp/malo` e `DeFora:false`; o deseñador creaba o nodo `.inxectado`. Despois, en verde. `npm test` → 970 e ningún test de Go dos de partida perdido, agás `TestFrontendComunSincronizado`, que rompín ao poñer un ficheiro en `comun/`: movido a `asistente/`, volve pasar.
- **Volta 2.** En vermello antes: `settings.json` quedaba en modo 644; `abrirficheiro.go lanza cmd.exe`; con `shell_escape=t` un documento creaba un ficheiro con `\\write18` (proba real con pdflatex). Despois, en verde: Lúa 548 → 553 tests sen perder ningún, `npm test` 970, e compila para Windows. Sen verificar: abrir un ficheiro nun Windows real (só se comprobou que compila).
- **Volta 3.** En vermello antes: a clave de Gemini e a de Anthropic chegaban a outro servidor tras unha redirección 307; `clienteWeb` conectaba cun enderezo local se o nome cambiaba. Despois, en verde, e probado que segue funcionando cun proxy de enderezo privado e cunha páxina real (go.dev).
- **Volta 4.** En vermello antes: 18 chamadas a programas externos sen tempo máximo. Agora levan 1 minuto (consultas) ou 10 (documentos), e o arranque de Maxima, 2. `govulncheck` pasa de 23–26 vulnerabilidades por módulo a «No vulnerabilities found» nos catro: Go 1.26.3 → 1.26.12, `x/net` 0.58 → 0.64, `x/image` 0.43 → 0.45.
- **Volta 5.** En vermello antes: `a copia redirixiu proxectos: map[c_3_eso:…]`. Despois, en verde.
- **Peche:** Lúa 548 → 557 tests de Go sen perder ningún dos de partida; `npm test` 967 → 970; `gofmt` e `go vet` limpos; compila para macOS, Windows e web.
- **Sen verificar:** abrir un ficheiro nun Windows real; LaTeX con MiKTeX e a opción nova `-recorder`; o diálogo de Opcións na app real.

## Descartado ao comprobalo
- Maxima e Python alleos contra o equipo: o escritorio calcula sempre nos motores illados (wasm). Por iso o `MaximaPath` alleo era menos grave do que parecía.
- Inxección de HTML polo Markdown, as fórmulas e os nomes: escápanse. Só fallaba o tipo de campo no deseñador.
- Rutas nos paquetes `.lua`, imaxes de plantillas, adxuntos e bóvedas: limítanse ao seu cartafol.

## Riscos que quedan
- As actualizacións comproban o SHA-256, pero a suma vén da mesma Release de GitHub: quen controle a conta controla as dúas. Solución: asinar as publicacións.
- A clave da IA segue en texto claro no disco (agora só a le o usuario). Solución: o chaveiro do sistema.
- LaTeX pode ler ficheiros do usuario. Avísase, pero non se bloquea, para non romper plantillas con rutas propias. Un documento moi retorcido podería agochar o aviso.
- `web_enviar_formulario` do asistente vai sen confirmación se non está marcado «Confirmar cada cambio». Unha páxina maliciosa podería intentar que a IA mande datos.
- As URL que escribe o usuario (plantillas con IA, Buxo) poden ir á rede local: é útil en centros con intranet.
- KaTeX ten un aviso de gravidade baixa (GHSA-238p-pmpm-9mq7); o arranxo cambia de versión maior.

## Next
O usuario decide se asinar as publicacións e se gardar a clave no chaveiro. Probar nun Windows real antes de publicar.
