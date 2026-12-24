---
type: decisions
title: lua_yang — Rexistro de decisións
description: Decisións significativas do proxecto, con data, opcións e porqué. Só engadir.
tags: [sdd, decisions]
topic: sdd
---

# Rexistro de decisións

## 2026-10-10 — Constitución v1.0.0 ratificada
- Decisión: `02-DOCS/wiki/sdd/constitution.md` pasa a v1.0.0.
- Porqué: o SDD necesita regras comprobables antes da primeira funcionalidade grande.

## 2026-10-10 — O produto é Lua
- Opcións: app LuaYang separada · Lua absorbe Yang.
- Decisión: Lua absorbe Yang; o produto é Lua máis `edicion/` e `buxo/`.
- Porqué: o usuario quere un programa único, e o traballo do 2026-10-09 xa vai dentro de Lua.

## 2026-10-10 — Autoría só humana
- Opcións: só o usuario · coautoría da IA nos commits.
- Decisión: só Martín Pardiñas Fondo; sen `Co-Authored-By` da IA.
- Porqué: decisión explícita do usuario.

## 2026-10-10 — Repositorio git na raíz
- Opcións: un repositorio que englobe todo · un repositorio na raíz que deixa fóra os que xa existen · submódulos.
- Decisión: o repositorio da raíz rastrexa o harness, `edicion/` e `buxo/`; `lua/`, `yang/` e `markitdown/` conservan o seu propio `.git` e quedan ignorados.
- Porqué: non se perde nin se mestura a historia dos repositorios que xa existen, e `edicion/` e `buxo/` pasan a ter control de versións.
- Pendente: `lua/.git` apunta a `github.com/piztutao/yang-src` (o mesmo remoto que `yang/`). O usuario indica `github.com/piztusistemas/lua`, que hoxe é público e só ten ficheiros de exemplo e de release. Falta decidir que se sobe alí.

## 2026-10-10 — Versión de Lua 26.10.3
- Decisión: Lua pasa a 26.10.3 en todos os ficheiros de versión do código (non nos binarios xa construídos).

## 2026-10-10 — Un só repositorio en GitHub
- Opcións: repositorio só de Lua · un repositorio con Lua, `edicion` e `buxo`.
- Decisión: un só repositorio, `github.com/piztusistemas/lua`, que une a historia local cos ficheiros que xa había publicados alí.
- Porqué: `lua/lua/go.mod` usa `../../edicion`, e por separado Lua non compila.
- A historia antiga de `lua/.git`, que apuntaba a `yang-src`, gárdase fóra do proxecto en `../lua-git-respaldo`.

## 2026-10-10 — Instalador en Wails v3
- Decisión: o instalador pasa de Wails v2 a v3, coma Lua e Buxo.
- Porqué: unha soa CLI (`wails3` + `task`) para todo o produto.
- Coidado: `wails3 task common:update:build-assets` reescribe o manifesto de Windows e quita `requireAdministrator`.

## 2026-10-10 — markitdown dentro do repositorio
- Opcións: submódulo git de microsoft/markitdown · copia dentro do repositorio.
- Decisión: copia dentro do repositorio, desde o commit `d9cae89`.
- Porqué: o submódulo perdería o plugin propio `markitdown-math` e obrigaría a un paso extra ao clonar. A historia anterior está en `../markitdown-git-respaldo`.

## 2026-10-10 — Alcance das traducións pendentes
- Opcións: traducir os 341 erros do Go · só os frecuentes · ningún; Buxo co idioma de Lua · con selector propio.
- Decisión: dúas specs (`buxo-idiomas`, `mensaxes-go-idiomas`). Só as mensaxes frecuentes do Go; Buxo segue o idioma de Lua; as respostas para a IA e os rexistros quedan en galego.
- Porqué: o custo de traducir erros raros que case ninguén ve non compensa; os frecuentes din como arranxar un problema.

## 2026-10-10 — Deseño das traducións do Go e de Buxo
- Decisión: un tradutor común novo, `edicion/idioma`, que usan Lua e Buxo. Os erros tradúcense ao lelos (`Error()`), non no frontend.
- Opcións descartadas: códigos de erro traducidos en JS (habería que tocar ~40 bindings); un tradutor propio en Buxo (duplicaría código, contra a regra 1.3).
- Lua pásalle o idioma a Buxo coa variable de entorno `BUXO_IDIOMA`, non cun argumento: un Buxo vello péchase cun argumento descoñecido.
- O rexistro de Buxo garda clave + argumentos: así o panel sae traducido e `buxo.log` en galego.

## 2026-10-10 — Traducir en cada situación, non ao final  (feature: mensaxes-go-idiomas, task: T006)
Context   — O test de idiomas exixe que cada clave estea nos catro JSON; engadir só o galego en T006-T012 e traducir en T013 deixaría os tests en vermello entre medias (constitución 2.2).
Options    — (a) traducir cada situación na súa tarefa; (b) relaxar o test ata T013.
Decision   — (a). T013 queda como comprobación final (74 claves en cada idioma).
Why        — Non se debilita un test para avanzar, e cada commit queda verde.

## 2026-10-10 — Nome visible «Lúa», nome técnico «lua»
- Decisión do usuario: na interface o aplicativo chámase «Lúa» (nome galego) e no apartado Sobre «Piztu Lúa». Cartafoles, rutas, ligazóns e identificadores seguen sendo «lua».
- Cambia a «Lúa»: textos dos catro idiomas (Lua, Buxo e instalador), título da xanela, CFBundleName de macOS, ProductName de Windows, textos de reserva no código e descricións para a IA.
- Queda «Lua»: `/Applications/Lua.app`, `Piztu/Lua`, `<config>/Lua/informes`, os accesos directos (`Lua.lnk`, `Name=Lua` do .desktop), `Options.Name` de Wails (identificador en Linux), a marca LaTeX `% --- engadido por Lua …`, o User-Agent e o repositorio.

## 2026-10-10 — Accesos directos e documentación tamén «Lúa»
- Decisión do usuario: corrixe a entrada anterior. Os accesos directos levan o nome visible «Lúa» (`Lúa.lnk` en Windows, `Name=Lúa` no .desktop de Linux) e o nome que ve Piztu no selector de módulos (`modulo.json` → "nome") tamén. A documentación viva (README, wiki, blog, constitución v1.2.1) di «Lúa».
- Seguen «lua»: rutas, cartafoles, executables, `lua.desktop`, `"id": "lua"` e os rexistros históricos do método SDD (specs, plans, análises, progreso, decisións), que describen o traballo tal como se fixo.
- Detalle técnico: ao instalar e desinstalar bórranse tamén os `Lua.lnk` de instalacións anteriores; o atallo créase con PowerShell `-EncodedCommand` (UTF-16) para que o til chegue intacto.

## 2026-10-10 — Deseñador de formularios: tubaxes e iconas
- «Tuberías» pasa a «Tubaxes» en galego (interface, textos para a IA e documentación viva). Claves e identificadores (`fluxo`, `tuberias`) non cambian; castelán, inglés e portugués seguen igual.
- A pestana Tubaxes amosa directamente o deseño, sen texto explicativo nin botón. O deseño do cableado automático é unha vista previa: o formulario segue en automático ata o primeiro cambio, que o personaliza. Por que: se se personalizase só por abrir a pestana, todo formulario que se mirase deixaría de seguir os campos novos sen que a persoa o decidise. «Volver ao cableado automático» só sae cando xa está personalizado.
- As iconas saen do deseñador. Cámbianse co botón dereito sobre o formulario na columna esquerda (ou no «⋯» da biblioteca) → «Cambiar icona…», nunha xanela propia. Novo método Go `GardarIconaFormulario(id, icona)`, que só toca a icona e vale tamén en produción (coma a descrición).

## 2026-10-10 — Título «Piztu Lúa» e cores dos formularios
- Decisión do usuario: o título das xanelas é «Piztu Lúa» (a principal) e «Piztu Lúa — …» (deseñador, plantilla, resultado, tarefa). A barra superior xa non repite o nome: só leva a mascota, sen recadro e a 48 px. O resto do nome visible segue sendo «Lúa».
- Cada formulario ten icona e cor propias (8 cores, ningunha vermella nin verde); o modo vai nun punto na esquina do botón. `GardarIconaFormulario(id, icona, cor)` garda as dúas. Os formularios sen cor gardada reparten as libres por orde de id, de xeito estable.

## 2026-10-11 — Trasladar: modelo de gardado, exportación e importación (spec `trasladar`)
- Decisións do usuario: (1) os datos pertencen sempre a un proxecto (fóra o traballo solto; migra só a «O meu traballo» con copia previa); (2) fóra o ficheiro vinculado con Ctrl+S, pero un documento pódese sacar como `.json` editable e volver meter ofrecendo «Actualizar»; (3) formato propio `.lua` que pode levar calquera combinación, sen deixar de ler os `.json` vellos.
- Un documento viaxa autosuficiente: datos, estrutura do formulario e plantilla. Ficheiros con varios cursos: lista marcada, un proxecto por curso.
- Opcións descartadas: só renomear botóns (non dá copia de proxecto nin bóveda); un tipo de ficheiro por contido (obriga ao usuario a saber que ficheiro é cada un).
- Risco anotado: a migración do traballo solto é o punto con máis perigo de perda de datos.

## 2026-10-11 — Trasladar: decisións de implementación (plan `trasladar`)
- Formato `.lua` = zip coa biblioteca estándar de Go (sen dependencias novas) e `manifest.json` (`formato: lua-paquete`, `version: 1`). Ao lelo rexéitanse rutas absolutas, con `..`, con `\` ou `:` e ligazóns; límites: 50 000 entradas, 1 GiB por entrada, 4 GiB en total.
- O `.json` editable dun documento (`formato: lua-documento`) leva `orixe.instalacion`, un identificador aleatorio novo en `Settings.Instalacion`: serve só para recoñecer a «volta» e ofrecer «Actualizar».
- Toda importación garda antes unha versión (máx. 5, en `<config>/lua/versions/`) do que pode cambiar e das rutas novas; se falla, restáurase (todo ou nada) e, se sae ben, a mesma versión é o «Desfacer».
- A plantilla de cada documento lémbrase pola ruta do seu ficheiro dentro do proxecto (`EscollerPlantillaDocumento`/`PlantillaDoDocumento`) e viaxa no paquete (`plantillaDocumento`).
- A copia completa restaura proxectos, biblioteca, plantillas e opcións, pero non a clave da IA, a instalación nin as bóvedas de Obsidian conectadas (son deste equipo).
- Quitáronse os bindings sen uso `AbrirInformeDialog`, `GardarInformeDialog`, `SaveFile`, `ExportarFormulario`, `ImportarFormulario`, `ExportarPlantilla` e `ImportarPlantilla`; as funcións puras dos formatos vellos quedan porque Trasladar segue léndoos.
- «Novo» xa non bota man dun ficheiro: baleira o documento do proxecto, con confirmación e Desfacer.

## 2026-10-11 — Proxectos lixeiros e catálogo común de formularios (spec `reutilizar-formularios`)
- Decisións do usuario: os proxectos crean baleiros; a ventá «Deseñar formulario» é a única porta para engadir ferramentas (tamén cronograma e actas); todo formulario gardado nun proxecto entra no catálogo común; quitar dun proxecto vai no botón dereito da columna; dúas opcións novas de solucións (só o resultado, debaixo ou ao final).
- Os cartafoles do catálogo gárdanse no `biblioteca_formularios.json` de fóra dos proxectos: así os cartafoles que xa existían seguen. Os cartafoles internos de cada proxecto non se ven nesta ventá.
- Na columna, «Quitar do proxecto…» substitúe a «Eliminar formulario…» (dentro dun proxecto, eliminar só borraba a copia sen sacala da ficha do proxecto).

## 2026-10-11 — Traballos na bóveda (spec `traballos-boveda`)
- Decisións do usuario: nota Markdown + PDF; en `wiki/traballos/`; botón e marca opcional «engadir sempre» (desmarcada por defecto); produción bloqueada.
- A bóveda é a que xa usa o asistente para ese documento (`bovedaDe`); se non hai ningunha, créase a do proxecto. Volver engadir substitúe.
- A marca vive no proxecto (`proxecto.json` → `bovedaAutomatica`), non no esquema do formulario: así non cambia o formulario (que en produción está conxelado) e cada proxecto decide.

## 2026-10-14 — Proxectos en cartafoles do equipo
- Decisións do usuario: «Crear» só crea o proxecto e abre o paso «Configurar» (cartafol, fontes de coñecemento, «Abrir proxecto» / «Agora non»); o proxecto novo sae despregado; os cartafoles son cartafoles reais do equipo e substitúen as etiquetas temáticas; o proxecto vai nun subcartafol co seu nome (`<cartafol>/<Nome>`, «Nome (2)» se se repite).
- Os proxectos gardados fóra anótanse en `<proxectos>/ubicacions.json` (id → ruta absoluta); `dirProxecto` consúltao e o resto de Lúa non cambia. Mover entre discos copia e despois borra. Un proxecto aberto non se move.
- Retíranse `ListarCarpetasProxectos`, `CrearCarpetaProxectos`, `RenomearCarpetaProxectos`, `EliminarCarpetaProxectos` e o campo `carpeta` do proxecto; `carpetas.json` xa non viaxa na copia completa (as copias vellas que o levan lense igual).
- Risco anotado: «Restaurar copia» volve deixar todos os proxectos no cartafol de Lúa; os que estaban fóra quedan no disco pero Lúa deixa de velos.

## 2026-10-14 — Inicio nos dous paneis e cor de cada proxecto
- Decisións do usuario: Lúa arrinca nunha pantalla de inicio que ocupa os dous paneis: no da esquerda, «Novo proxecto» e debaixo os proxectos creados ou metidos con Trasladar; os que non caben seguen no da dereita. Os paneis énchense co editor e o resultado ao abrir un proxecto. Cada proxecto ten a cor que escolla o usuario.
- Ao arrincar xa non se reabre o último proxecto nin se crea «O meu traballo» se non hai ningún (substitúe a suposición da spec `trasladar` «sempre hai un proxecto aberto» só para o arranque: no inicio non hai editor á vista, así que tampouco hai traballo solto). Desaparece a clave `lua.proxecto` de `localStorage`.
- A ventá flotante de Proxectos desaparece: o botón Proxectos da columna leva ao inicio e, se hai un proxecto aberto, volve a el (o proxecto non se pecha).
- O reparto entre paneis mídese no DOM (`cantasCaben` con alturas reais) e recalcúlase ao cambiar o tamaño. Se o panel da dereita non se ve (resultado noutra xanela), todo queda á esquerda con scroll. Opción descartada: CSS multicolumna, porque os dous paneis son elementos distintos co divisor no medio.
- A cor gárdase en `proxecto.json` → `cor` (`#rrggbb`, ou baleira = a de por defecto, que sae dunha paleta de oito segundo o id e non cambia cando nacen outros). Escóllese co selector de cor do sistema (accesible co teclado); viaxa cos paquetes porque vai na ficha. Novo binding `FixarCorProxecto`.

## 2026-10-16 — Deseño dos documentos coma datos (spec `deseno-documentos`)
- Decisión do usuario: automatizar o deseño do PDF para o profesorado sen perder o control; facer todas as fases en autopiloto.
- O deseño do PDF pasa a ser **datos** na plantilla (`deseno`, `edicion/plantilla/deseno.go`, versión 1) e Lúa xera o LaTeX (`lua/deseno_latex.go`). Opcións descartadas: seguir co LaTeX libre como única vía (é o problema de partida) e un editor WYSIWYG en HTML (non sería o PDF real).
- Prioridade: `estilo` (LaTeX libre) > `deseno` > Axustes do texto > deseño de Lúa. As plantillas existentes non cambian: as que teñen `estilo` seguen igual e o editor ofrece pasar ao visual.
- **Letra por papeis** (`edicion/latex/letras.go`): corpo (`\setmainfont`), títulos (`\setsansfont`), etiquetas (`\fontchip`) e fórmulas (`unicode-math`). Causa do erro «a letra non se reflicte»: só se cambiaba o corpo, os títulos quedaban en Latin Modern Sans, as etiquetas en Open Sans, «Sans» era igual ca o por defecto e o tamaño non chegaba a `\normalsize`. As fontes cárganse por ficheiro (TeX Live / `fonts/` de Lúa), con substituta se faltan.
- O tamaño vai con `scrextend` (`fontsize=`) e os títulos escalan co corpo. Sen `scrextend` ou `unicode-math` (TeX Live mínimo) o documento segue compilando: o tamaño vai tras `\begin{document}` e as fórmulas na letra de sempre.
- Unha plantilla completa que xa fixa a súa letra consérvaa e o resultado avisa; se non a fixa, recibe a do deseño.
- Interruptores do mundo real (branco e negro, aforrar papel, lectura fácil) aplícanse ao xerar e non tocan os valores gardados.
- Inspector: cada elemento escribe a súa posición (`\pdfsavepos`) en `doc.lpos`; vai sempre, non só na vista previa, para que a vista previa e o PDF final sexan idénticos.
- IA: o asistente cambia `deseno` (parche validado no frontend e normalizado no backend; respecta `fixados`). Para outras IA, `lua/skills/deseno-documentos/SKILL.md` + `EsquemaDeseno` (JSON Schema).
- Sen dependencias novas de execución (Go nin npm). Os paquetes de LaTeX novos (`scrextend`, `unicode-math`, fontes TeX Gyre Math, Fira, Libertinus, Source Serif) son opcionais e engadíronse á táboa de instalación baixo demanda.
- Fóra do alcance desta entrega (ver análise): PDF accesible etiquetado, catálogo de fontes descargable, deseño de Word/ODT desde o editor visual, e os exames de Yang (só reciben a letra por papeis).

## 2026-10-16 — Melloras do deseño (plan `deseno-melloras`)
- Decisión do usuario: executar en autopiloto o proxecto de melloras da análise crítica.
- **Estudio de deseño**: o deseño vai nunha columna propia, primeira e ancha; de primeiras só está aberto o deseño (unha plantilla nova abre tamén Identidade porque precisa nome). A vista previa faise ao abrir, é máis grande e salta á páxina da parte que se cambiou.
- **Tempo máximo e cancelación** (constitución 5.4 e 7.1): todas as pasadas de LaTeX dos informes van con `exec.CommandContext` e un máximo de 3 min; a vista previa do editor rexistra o seu cartafol e `CancelarVistaPrevia` mata o proceso. Unha compilación cancelada ou parada non proba outro motor.
- **Inspector visible**: resalte e nome da parte baixo o rato, a partir das marcas `doc.lpos`.
- **Portada por modelos** (`deseno.portada`: de cor, sobria, oficial, sen) e posición do logotipo; a portada en LaTeX da plantilla segue mandando. A portada de cor usa as cores do deseño.
- **Cabeceira e pé sen LaTeX** (`deseno.cabeceira`, `deseno.pe`, tres zonas con texto, variables, `@logo`, `@imaxe`; `deseno.numeroPaxina`). Van ao principio do corpo, despois da maqueta, para mandar sobre ela só cando se enchen. Word/ODT toman as zonas se o seu bloque está baleiro (unha caixa cun aliñamento: perde a distribución en tres zonas).
- **Letras embebidas**: Fira Sans e Fira Math, Libertinus Serif e Libertinus Math (OFL), como xa se facía con Open Sans; só se escriben ao carón do .tex as que usa o documento. Atkinson Hyperlegible descartouse (licenza propia, non OFL). A interface usa as mesmas fontes (e as TeX Gyre, GUST Font License) para as mostras «Aa». O binario medra uns 4 MB e o frontend 1,4 MB.
- **Kit do centro**: ficheiro `.luadeseno` (`formato: lua-deseno`, versión 1, só o deseño) e «Aplicar a todas as miñas plantillas» (as de exemplo non se tocan).
- **Barras reversibles**: lembran os valores de partida (`barras.base`) e restáuranos ao volver ao medio.
- **LaTeX dunha parte**: compróbase nun documento mínimo antes de usalo (`ComprobarElementoDeseno`); se falla, non se aplica salvo «Usar igualmente».
- **Nomes**: as barras chámanse «Carácter do documento»; «Letra de cada parte».
- `task dev` arranxado (script `build:dev` en `package.json`).


## 2026-10-17 — Números decimais nos documentos de problemas
- Informe do usuario: no PDF desaparecía a coma (ou o punto) decimal e o número de decimais disparábase (`0.30000000000000004`, `54.00000000000001`).
- Catro causas, catro arranxos:
  - **PDF**: babel-galician con `shorthands=off` deixa o «.» activo en modo matemático e sen definición, e `$12.75$` saía «1275». `latex.BabelLine` devolve o «.» ao código que garda o propio babel (vale tamén coa letra de unicode-math) e o «<»/«>» a carácter normal, ao empezar o documento e ao volver escoller o idioma. Descartado: fixar `\mathcode` a `"013A`, que rompe o punto das letras OpenType MATH; e quitar `shorthands=off`, que volvería romper os «<» dos TikZ.
  - **Rangos aleatorios**: calcúlanse en enteiros escalados ao número de decimais do rango (`rangoDecimal`), en Go e na liña de Maxima (`float((A + P*random(N))/10^d)`). Así `0,1 + 2·0,1` dá `0,3` e o extremo «ata» entra sempre (antes `floor((0.5-0.1)/0.1) = 3` deixaba fóra o 0,5). Os rangos enteiros sacan os mesmos números coa mesma semente ca antes.
  - **Resultados de Maxima**: o TeX de Maxima pasa por `numerosTex`, que quita o ruído do coma flotante (12 cifras significativas), os ceros de máis («80.0» → «80») e pon a coma decimal (`{,}`), coma xa facía o camiño en Go.
  - **Decimais**: a opción «Decimais nos resultados dos problemas» (xa existía para Maxima, con 0 = sen redondear) aplícase tamén ás contas en Go.

## 2026-10-29 — Editor visual de fórmulas nos problemas
- Petición do usuario: escribir as fórmulas dos enunciados de forma visual, coma en MathType ou CalcMe (referencias: Math-Editor, wiris.com/mathtype, calcme.com), con atallos coma Maiús+7 para as fraccións.
- Opcións: Math-Editor (aplicación WPF de C#, non se pode incrustar nunha web) · MathType/CalcMe (de pago e en liña) · paleta propia sobre o textarea con KaTeX (non é WYSIWYG) · **MathLive** (`mathlive` 0.111.1, MIT, `<math-field>` WYSIWYG, funciona sen rede).
- Decisión: MathLive como **dependencia npm nova de execución** (constitución 1.2). Cárgase con `import()` só a primeira vez que se abre o editor (anaco de 823 kB, 228 kB comprimido) e usa as letras de KaTeX que xa carga a vista (`fontsDirectory = null`, sen sons).
- O enunciado segue sendo Markdown con `$…$` (constitución 3.3): o editor le unha fórmula e devolve LaTeX. As variables van no editor coma a macro `\variable{m}` (unha pastilla) e volven coma ` {m} ` con espazo (regra 3.4); a tradución está en `formulas-modelo.js`, con tests.
- Atallos: `/` (Maiús+7 nos teclados galego e castelán) fai fracción co que hai antes; Ctrl+F fracción, Ctrl+R raíz, Ctrl+H potencia, Ctrl+L subíndice (os de MathType), Ctrl+K variable nova, Ctrl+Intro inserir, Ctrl+M no enunciado abre o editor.


## 2026-11-11 — O asistente de datos consulta a web, envía formularios de consulta e debuxa gráficos
- Petición do usuario: o *Asistente datos* respondía que non tiña acceso á web cando se lle pedían gráficos das temperaturas de Vimianzo (2000-2026) sacados de datosclima.es.
- Revógase en parte a decisión de privacidade do ámbito `formulario_datos` («aquí non hai web»). Ten agora `web_buscar`, `web_consultar` e `web_enviar_formulario`. O motivo da decisión segue en pé: en modo produción non hai asistente e as súas ferramentas néganse. En modo deseño os datos son ficticios ou públicos.
- datosclima.es só dá os datos tras enviar formularios POST encadeados (provincia → estación → datas, e a acción final, `Tempestad.php`, ponse con JavaScript). Opcións: (a) que o docente descargue os datos e os achegue, sen código; (b) un navegador sen cabeceira, que executa JavaScript, pero é unha dependencia pesada; (c) **unha ferramenta de envío de formularios sen JavaScript**. Escollida a (c): `web_consultar(formularios=true)` describe os formularios (campos, opcións dos select, accións que poñen os scripts) e `web_enviar_formulario` envíaos coas mesmas proteccións ca `web_consultar` (só enderezos públicos, 4 MB, 25 s). É de tipo `escritura`, polo que con «confirmar todo» pide permiso. Tamén a ve o asistente xeral, que xa tiña a web.
- Gráficos: **pgfplots dentro dos bloques ```tikz** e non un tipo de campo novo. Reutiliza a compilación, a caché e os avisos dos circuítos, e vale en PDF, Word e OpenDocument. `preambuloPgfplots` fixa `compat=1.18`, coma decimal e sen separador de miles (para os anos). Sen dependencias novas: pgfplots vén no mesmo paquete de TeX Live ca tikz (`texlive-pictures`).
- Calquera fonte, non só datosclima.es (petición do usuario): nada do código é propio dun sitio. `textoDeHTML` separa agora as celas das táboas con « | » (antes saían pegadas: «200513,435,0»). CSV e JSON lense tal cal. Un ficheiro binario (Excel, ZIP) dá un erro que pide achegalo coma adxunto, en vez de pasarlle lixo á IA. Fóra: páxinas que debuxan os datos con JavaScript (saen baleiras; o asistente dío e pide o ficheiro).

## 2026-11-29 — Lúa no navegador (WebAssembly, páxina estática)
- Petición do usuario: que Lúa funcione tamén coma páxina estática en piztu.org, todo no navegador, co mesmo código ca o escritorio. Spec e plan: [specs/lua-web.md](specs/lua-web.md), [plans/lua-web.md](plans/lua-web.md); proba previa do LaTeX: [FTD lua-web-tex-wasm](../ftd/lua-web-tex-wasm.md).
- **Ponte reflexiva** (`edicion/ponte`) en vez de escribir os 143 métodos á man: chama os métodos de `App` polo nome, co mesmo contrato ca os bindings de Wails. O frontend non cambia: en `vite --mode web`, `@wailsio/runtime` substitúese por `frontend/src/plataforma/web/runtime.js` (táboa número → nome sacada de `bindings/lua-wails/app.ts` ao compilar). Descartado: un adaptador que reexporte nome a nome (desincronízase cos bindings).
- **Etiquetas de compilación** no canto de dous programas: o que usa Wails vai en ficheiros `!js` (`plataforma_escritorio.go`, `xanela*.go`, `main.go`); o equivalente web en `*_web.go`. As xanelas separadas devolven «non se pode», o camiño que o frontend xa tiña para o navegador.
- **Ganchos en `edicion/plataforma`** (`MotorLatex`, `PaxinasPDF`, `ExisteFicheiroTeX`) para os programas externos (LaTeX, pdftoppm, kpsewhich). nil no escritorio: alí non cambia nada.
- **Ficheiros**: sistema de ficheiros en memoria coa API de `fs` de Node (o que usa `wasm_exec.js`) e instantánea de `/home/lua` en IndexedDB. Escolleuse IndexedDB e non localStorage: as plantillas levan imaxes e localStorage limita a uns 5 MB.
- **Dependencias novas de execución** (constitución 1.2), só na build web e cargadas baixo demanda: `texlyre-busytex` 1.4.1 (LaTeX en WebAssembly, **AGPL-3.0**: quen publique a web debe ofrecer o código, que é este repositorio) e `pdfjs-dist` 6.4.299 (Apache-2.0, páxinas da vista previa). Descartados: SwiftLaTeX (servidor TeX Live propio, sen mantemento claro).
- **TeX Live baixo demanda**: paquete base de 57 MB sen comprimir (configuración, formatos, Computer Modern/AMS/Latin Modern, galego) e o resto en `tl/<formato>/<nome>` estático. As letras base van no paquete porque LuaTeX e xdvipdfmx non atopan algunhas letras baixadas (fallo de BusyTeX). O `.data` vai sen LZ4 e precomprimido con brotli (20,8 MB fronte a 37 MB). Primeira visita medida: 39,5 MB.
- Fóra da web: Maxima, LibreOffice, Poppler, Buxo, actualizacións; a IA só se o provedor admite CORS.

## 2026-11-29 — Maxima dentro da Lúa web (WebAssembly)
- Petición do usuario: que a Lúa web leve Maxima (as comprobacións fallaban: «a función «ratsimp» non existe») e que Opcións non teña sección de Maxima nin a súa instalación. Spec e plan: [specs/maxima-web.md](specs/maxima-web.md), [plans/maxima-web.md](plans/maxima-web.md); proba previa: [FTD maxima-wasm](../ftd/maxima-wasm.md) (10 065 comandos reais, 9 004 idénticos e o resto explicado).
- Alcance, escollido polo usuario: **só na web**. O escritorio segue co Maxima do sistema e a súa sección (sen os decimais, que pasan a un bloque propio «Problemas de matemáticas» nas dúas). Descartados por agora: o mesmo wasm na xanela de Wails (sen probar en WebKit e WebView2) e empaquetar un Maxima nativo (uns 100 MB).
- **Dependencias novas de execución** (constitución 1.2), só na web e baixadas ao primeiro problema: o port de Maxima a WebAssembly de Marius Gerbershagen (`gitlab.com/mgerbershagen/maxima`, commit `81ab11a`, Maxima 5.50post sobre ECL; GPL/LGPL), gnuplot do mesmo autor (GPL) e **Lua 5.4.7** (MIT) dentro de gnuplot para o terminal `tikz`. Compílanse con `web/maxima/compilar.sh` (Docker); nada binario vai ao repositorio.
- **Un só protocolo**: Go segue falando texto con Maxima (`(%oN)`, sentinela). O gancho `plataforma.AbrirCAS` dá un `ProcesoCAS` (Write/Read/Pechar/Matar) e o específico do port mándao `edicion/cas` ao abrir: sen os ganchos de visualización do navegador, a lectura de ficheiros con `read-char` e `lua-ler-ficheiro`. JS (`maxima.js`) só move bytes e reutiliza workers (máx. 2 libres): `Close` non manda `quit()`.
- **Lectura de ficheiros**: no port, `read-char-no-hang` nun ficheiro custa 0,6 ms por carácter e `load(vect)` levaba 8 s (0,04 s no escritorio). Redefínese `tyi-raw` para ler os ficheiros con `read-char` (nun ficheiro a lectura non queda á espera): `load(vect)` 0,5 s, `load(functs)` 0,05 s. Descartado: `translate_file` (falla con vect.mac tamén no nativo) e cambiar o `reset();kill(all)` de cada variante.
- **Gráficas**: o sistema de ficheiros de Maxima (o do worker) non é o de Go; `plot()` fai escribir a gnuplot en `/tmp/lua_img_N.*` e trae o texto con `lua-ler-ficheiro`. `draw2d/draw3d` saen tamén en TikZ na web (no escritorio en PDF: no navegador non hai cairo). Reserva, se gnuplot con Lua deixase de compilar: o terminal `pict2e` (probado).
- **Illamento**: Maxima le a entrada con `Atomics.wait` sobre `SharedArrayBuffer`, que precisa `crossOriginIsolated`. O servidor manda COOP `same-origin` e COEP `require-corp`; Google Fonts cárgase con `crossorigin` (manda `Access-Control-Allow-Origin: *`). Sen illamento, Lúa segue funcionando e os problemas explican que Maxima non cargou.
- Tempo máximo e cancelación coma no escritorio: 20 s e reinicio (o worker mátase; o mecanismo de interrupción do port depende do recolector de lixo e non para un bucle que non reserva memoria).

## 2026-11-29 — Maxima: estado base no canto de repetir o arranque en cada variante
- Cada variante facía `reset();kill(all)` e volvía cargar `codeini.ini` (load(vect), load(functs), funcións): 0,5 s por problema na web. Agora o arranque faise unha vez por sesión e as variantes volven a ese estado (`cas/estadobase.go`): opcións co mecanismo de `reset()` apuntando aos valores gardados, `kill` só dos nomes novos, propiedades e valores dos nomes do arranque restaurados, e `forget`/`assume` dos feitos. Tamén no escritorio.
- Descartado `kill(allbut(...))`: borra os operadores dos paquetes (o `~` de vect) e non desfai unha función do arranque redefinida. O test `xerar/estadobase_test.go` compara co arranque completo usando o Maxima nativo, e se restaurar falla faise o arranque completo. Resultado na web: recalcular 7 problemas, de 3,7 s a 0,21 s. [FTD](../ftd/maxima-estado-base.md).

## 2026-11-29 — Lúa web: debuxos TikZ, BusyTeX na caché e compilacións en fila
- Atopados ao probar a web con Maxima (o usuario, no seu Chrome):
  - **Vistas dos debuxos TikZ**: `compilarRecortes` esixía `pdftoppm`; na web as páxinas debúxanse co gancho `plataforma.PaxinasPDF` (pdf.js), coma o resto. Test: `lua/lua/debuxos_web_test.go`.
  - **Worker de BusyTeX vello na caché**: coas cabeceiras COOP/COEP, Chrome bloquea un worker gardado de antes sen elas («BusyTeX worker failed to initialize»); Cmd+Maiús+R non o arranxa. O cartafol de BusyTeX leva agora unha pegada do contido (`busytex-<hash>/`, Makefile → Vite): unha versión nova é outra ruta. Descartado: pedirlle ao usuario que borre a caché (en piztu.org o README recomenda 30 días de caché).
  - **Reintento**: un fallo ao arrincar BusyTeX quedaba gardado e todas as compilacións seguintes fallaban ata recargar; agora a seguinte volve tentalo.
  - **Compilacións en fila**: o documento e as vistas dos debuxos compilábanse á vez no único worker de BusyTeX; non remataban ou o documento recibía o PDF dos debuxos (só as figuras). `crearCompilador` pon as compilacións en fila. Medido: as dúas á vez, antes sen remate; agora 2,9 s e cada unha co seu PDF.

## 2026-11-29 — Buxo dentro da Lúa web, coma módulo independente
- Petición do usuario: Buxo na Lúa web; durante a especificación pediu que **siga sendo un módulo independente** integrado en Lúa e que as licenzas de Buxo (MIT) e Lúa (AGPLv3) se poidan consultar por separado. Spec e plan: [specs/buxo-web.md](specs/buxo-web.md), [plans/buxo-web.md](plans/buxo-web.md).
- **Dous programas**: Buxo compílase á parte (`buxo/Makefile` → `buxo.wasm` e a súa interface) e Lúa abre `dist-web/buxo/` nun marco. Descartado: meter o código de Buxo en `lua.wasm` (o primeiro plan), que mesturaría os dous programas e as súas licenzas. Comprobado: as cadeas propias de cada un só están no seu `.wasm`.
- **A mesma API sen rede**: `edicion/api` ten `Servidor.Atender` e `TransporteFunc`; as peticións internas van marcadas no contexto (a rede non pode poñelo) e seguen pasando por tokens e permisos. Na web Lúa non abre porto. De paso arranxouse unha carreira en `Servidor.Iniciar` (a goroutine lía `s.srv` despois de `Parar`).
- **Mesma bóveda**: o marco é da mesma orixe e usa `parent.fs`; Lúa garda o sistema de ficheiros.
- **Sen copias** (constitución 1.3): `edicion/ponte/js.go` (Agardar, Promesa, Expor) e `edicion/web/estatico/wails-web.js` (runtime web e `idsDosBindings`), sincronizado a Lúa e a Buxo co test de manifesto en cada un.
- **Conversión na web**: ganchos de Buxo (`conversorPDF`, `infoPDF`, `plataforma.PaxinasPDF`) con pdf.js de Lúa; os acentos soltos dos PDF de LaTeX sen T1 xúntanse. Word/PowerPoint/Excel/HTML/EPUB non entran (escollido: só PDF, imaxes e Markdown). URL: descarga só se o sitio o permite; se non, mensaxe para descargar e subir. Descartado: intermediario (a web é estática) e Python no navegador.
- Arranxo de paso, tamén do escritorio: `Rexistro.Historial` dunha bóveda nova devolvía `null` e a interface de Buxo fallaba ao percorrelo.

## 2026-12-01 — Lúa web: polyfill de Map para pdf.js en Firefox
- En Firefox a vista previa das páxinas fallaba («getOrInsertComputed is not a function»): pdfjs-dist 6 usa `Map/WeakMap.prototype.getOrInsert(Computed)`, que algúns Firefox aínda non teñen. `src/plataforma/web/polyfill-mapas.js` defíneos só se faltan. Execútase antes de pdf.js no fío principal (`pdfjs.js`, único punto de entrada) e no worker (`pdf-worker.js`, Vite `?worker&url`, `worker.format: 'es'`). Comprobado no bundle: nos dous ficheiros a instalación vai antes do primeiro uso. Test: `polyfill-mapas.test.js`.
- Descartado: baixar a pdfjs-dist 5. Perderíanse as correccións da 6, e calquera actualización futura volvería traer o fallo. O polyfill retírase cando os Firefox que se usen xa traian os métodos.

## 2026-12-01 — Lúa web: proxectos de exemplo (spec en borrador)
- Petición do usuario: exemplos `.lua` na Lúa web que o administrador cambia pegando ficheiros nun cartafol do servidor. Escollido polo usuario: a lista sae de ler o cartafol (autoindex do servidor, con `indice.json` de reserva); abrir un exemplo mete unha copia propia e avisa de versións novas; aparecen no selector de proxectos. Descartado: índice a man (un paso máis cada vez) e lista xerada en `make web` (obriga a recompilar). Escritorio sen cambios. [Spec](specs/exemplos-web.md).
- Revisión do mesmo día, pedida polo usuario: sen interface nova. Os exemplos entran sós ao arrincar a Lúa web, coma proxectos, sen a bóveda; un rexistro lembra os recibidos (un borrado non volve; unha versión nova entra ao carón). Descartado: a sección «Exemplos» e o seu chip (máis complicación da que fai falta). [Plan](plans/exemplos-web.md).

## 2026-12-02 — Formularios: columnas calculadas, subtáboas e referencias (Roque en Lúa)
- Petición do usuario: que os formularios de Lúa poidan ser tan elaborados coma o orzamento de obra de Roque, para facer ferramentas metodolóxicas ou técnicas de calquera tipo e levalas en `.lua`. Escollido polo usuario: estender o motor (opción B), non meter un tipo «orzamento» propio nin un formulario plano sen contas.
- **Tres capacidades xenéricas** (`formulario_calculo.go`): un `numero` (campo ou columna) con `formula` calcúlase e non se escribe; unha columna `taboa` é unha subtáboa (ata 3 niveis: capítulos → partidas → medicións); o tipo `referencia` escolle unha fila doutra táboa pola súa primeira columna e `referencia.columna` trae os seus valores (un `texto` con fórmula só pode copiar así). Fórmulas co avaliador dos nodos, ampliado con nomes con punto, listas dunha subtáboa en `suma/media/min/max/contar`, `ou(x, defecto)` e baleiros que se propagan (NaN).
- **O calculado non se garda**: Go calcúlao sempre ao xerar, nas tubaxes e cando o editor o pide (`App.CalcularFormulario`, con pausa ao teclear). Así un CSV, a IA ou un `.lua` de fóra saen ben sumados. Mesmo criterio ca Roque (`RecalcularOrzamento`). Descartado: un avaliador en JS (dúas implementacións da matemática).
- **Saída sen tocar os escritores**: o destino Táboa pode agrupar por unha subtáboa (títulos + táboas + ficha ao pé) e o nodo novo «Despregar subtáboa» xunta as filas das subtáboas. Saen bloques que xa existían, así que LaTeX, Markdown, Word e ODT non cambian. As columnas `agochado` enchen as contas pero non saen nas táboas.
- Comprobado con `testdata/formulario_orzamento_obra.json`: o mesmo orzamento dá os mesmos importes co `orzamento.go` de Roque e co motor de Lúa (test `TestFormularioOrzamentoCalculaComaRoque`). Tamén se comprobou na Lúa web cun orzamento dun baño de 6 m² (18 partidas, PEM 3.989,57 €).
- Compatibilidade: un `.lua` con estes formularios métese nunha Lúa anterior, pero alí as subtáboas saen coma texto («[object Object]») e non hai contas. Hai que publicar a versión nova antes de repartir formularios así.

## 2026-12-02 — Formularios avanzados: orde, módulos abertos e capacidades declaradas
- Estudo e decisións en [spec formularios-avanzados](specs/formularios-avanzados.md) e [plan](plans/formularios-avanzados.md). O usuario deixou a orde e o BC3 en man de Claude, e pediu que **o construtor sexa aberto**, para que cada quen use Lúa para o que precise.
- Orde: capacidades (P0) → varios informes → API e porta aberta → construtor. Os informes van antes porque cambian o esquema, e o esquema ten que estar asentado antes de abrilo.
- Módulos de terceiros: **módulos web nun marco illado** (`sandbox` sen `allow-same-origin`) que falan por `postMessage` coa mesma API `/v1` e permisos que concede o usuario. Igual no escritorio e na web. Descartado: a mesma orixe coma Buxo (o módulo vería todo, `parent.fs` incluído), executables de terceiros (sen illamento) e a API HTTP para eles (a web é estática e no escritorio expón un porto).
- BC3 fóra do núcleo: primeiro módulo conversor sobre a API.
- **P0 feito**: cada formulario declara as súas `capacidades` (calculadas ao gardar) e o paquete xúntaas no manifesto. Ao meter, un Lúa que non coñece algunha recusa o formulario e di que actualizar. Motivo: na proba, piztu.org (motor vello) meteu `roque.lua` sen aviso e amosou as subtáboas coma «[object Object]», co risco de estragar datos se se editaban. As versións xa publicadas non len o campo: hai que publicar esta.

## 2026-12-02 — Informes por pestana (fase 1 de formularios avanzados)
- Petición do usuario: as pestanas de Roque (Medicións, Prezos unitarios, Descompostos, Presuposto, Presuposto sen valorar, Cálculos), cada unha co seu informe ao premer Xerar, tamén na Lúa web.
- `Formulario.Informes` (`formulario_informes.go`): cada informe ten nome, **os campos que amosa a súa pestana** e a **súa tubaxe** (ou o cableado automático só cos seus campos). O editor de datos amosa unha pestana por informe, e Xerar saca o da pestana activa (`PedidoFormulario.Informe`). A pestana lémbrase por formulario no navegador e non marca o documento como cambiado.
- Resólvese nun só sitio, `conMotorProblemas`, polo que pasan PDF, TeX, MD, Word, ODT e bóveda: os escritores non saben nada dos informes. O título do documento leva «— <informe>».
- O destino Táboa agrupa tamén por unha **columna simple** (filas seguidas co mesmo valor). Facía falta para o presuposto sen valorar: despregar → escoller columnas → agrupar por capítulo.
- Capacidade nova `informes`. O deseñador xestiona os informes na pestana Tubaxes (escoller, crear, renomear, eliminar e campos da pestana).
- Diferenzas con Roque: «Cálculos» de Roque é unha táboa de variables con nome que se usan nas medicións; en Lúa é «Resumo e cálculos» (os campos calculados do formulario). O «Presuposto sen valorar» de Roque leva ao final o resumo co PEM, IVE e total; o de Lúa non leva importes. Pendentes: parámetros do informe e «Xerar varios».
- (O mesmo día) Petición do usuario: que ao premer cada pestana o panel da esquerda amose só a información desa pestana, coma Roque (alternativa que propuxo: un formulario por pestana). Escollido: **unha vista por informe** dentro do mesmo formulario: `columnas` (por cada táboa ou subtáboa, pola súa ruta de ids, as columnas que se ven e en que orde) e `despregar` (as subtáboas que a pestana abre xa despregadas). Descartado: un formulario por pestana (os datos duplicaríanse e deixarían de coincidir). Os datos das columnas que non se ven quedan intactos; o usuario pode pechar unha subtáboa que a pestana abre. Sen tubaxe propia, o documento do informe tamén leva só esas columnas. O deseñador configúraa en Tubaxes → informe → «Columnas das táboas».
- (O mesmo día) Peticións do usuario: quitar «Datos do documento» do orzamento e os informes coma botóns. Principio que lembrou o usuario: **o que é dun formulario vai no `.lua`**, e o programa só dá soporte xenérico. Por iso son opcións do formulario: `senContexto` (o editor non pide centro, curso, quen asina nin logotipo) e `presentacionInformes` («pestanas», por defecto, ou «botons»). As dúas configúranse no deseñador. Revisado: o código de Lúa non ten nada atado aos orzamentos, só exemplos en comentarios e na axuda da IA. A axuda do botón «+ Informe», que citaba Roque, pasou a ser xenérica.

## 2026-12-02 — Os formularios dun .lua son do paquete, non do programa
- O usuario viu o formulario de orzamentos coma se fose parte de Lúa e pediu que **toda a información estea no .lua e non no programa**: que os formularios dun .lua existan mentres exista o que se meteu e desaparezan con el.
- Causa: Lúa copia ao catálogo común (biblioteca global, para reutilizar noutros proxectos) todo formulario que se garda dentro dun proxecto (`sincronizarSeHaiProxecto`). Na proba, ademais, actualizouse o formulario chamando a «Gardar formulario» por dentro, e quedou unha copia na biblioteca.
- Arranxo: ao meter un .lua, os formularios dos seus proxectos márcanse con `paquete` (o nome do ficheiro). Un formulario cun paquete **nunca se copia ao catálogo común**, nin ao editalo e gardalo, e o campo mantense aínda que o editor non o mande. Vive só no seu proxecto e desaparece ao eliminalo. O editor amosa unha etiqueta co nome do .lua. Os formularios creados no propio Lúa seguen indo ao catálogo coma sempre. Tests: `formulario_paquete_test.go`.
- Aclaración: «Datos da obra», «Cadro de prezos básicos», «Presuposto» ou «Recursos» non son tipos de campo de Lúa. Son seccións e táboas do formulario que trae o .lua. Os tipos que se engadiron son xenéricos: subtáboa, referencia e fórmula.

## 2026-12-02 — Fase 2: API de formularios e módulos web abertos
- Rutas `/v1` (`api_formularios.go`) sobre `edicion/api`: catálogo do motor, formularios (listar, ler, gardar, validar, calcular, avaliar e xerar md/tex), proxectos, datos dun documento e paquetes `.lua`. Chaman as mesmas funcións ca a interface. Os datos dun formulario en produción piden o permiso `datos.produccion` (`Peticion.TenScope`, engadido en `edicion/api`).
- **Módulo web = un HTML dun só ficheiro coa súa ficha JSON** (`id="piztu-modulo"`). Lúa gárdao en `<config>/lua/modulos_web/` cos permisos que decidiu o usuario (os denegados lémbranse; unha versión que pide máis volve preguntar).
- **Illamento**: o módulo corre nun `iframe sandbox="allow-scripts allow-forms allow-downloads"` (sen `allow-same-origin`, desde `srcdoc`) e fala por un `MessageChannel` privado que só se lle dá ao propio marco. O token créao Go (`TokenModulo`) só cos permisos concedidos, e o anfitrión gárdao sen pasarllo ao módulo. A mesma porta no escritorio e na web (`ChamarAPIModulo` → `Servidor.Atender`, sen rede). Descartado: a mesma orixe coma Buxo (vería todo) e a API HTTP en loopback para terceiros (porto aberto no escritorio, imposible na web).
- `piztu-modulo.js` (MIT) é a biblioteca para autores; o exemplo leva unha copia literal e un test comproba que coincide. Atopado ao probar: un peche de script nun comentario da biblioteca pechaba o bloque dentro do HTML. Arranxado, e cun test.
- Pendente: módulos dentro dun `.lua`, eventos de cambios e PDF pola API.
- (O mesmo día) **Coherencia editor ↔ módulo**: antes de abrir un módulo, Lúa garda os documentos abertos; ao pechalo, se o módulo escribiu algo (un PUT que saíu ben, sen contar validar, calcular, avaliar, xerar nin paquetes), volve ler o proxecto. Sen isto, o editor gardaría por riba a súa copia vella. Exemplo e proba: `modulos_exemplo/axuste-porcentaxe.html`, módulo xenérico que sobe ou baixa nunha porcentaxe unha columna numérica (con filtro) e simula co motor antes de escribir. No navegador, +5 % aos materiais do orzamento do baño deu PEM 4.105,48, IVE 410,55 e total 4.516,03, o mesmo ca `orzamento.go` de Roque cos mesmos prezos.

## 2026-12-02 — O construtor de formularios avanzados vai dentro de «Deseñar formulario»
- O usuario pediu que o construtor non fose unha ferramenta aparte e que resultase moi intuitivo, para usuarios con pouca formación e pouca paciencia. Descartado o módulo «Forxa» da fase 3: abrir outra ferramenta para facer un formulario profesional é unha volta de máis.
- O deseñador ten pestanas: **Campos · Informes · Probar · Formulario · Tubaxes**. Tubaxes vai en cursiva porque é para usuarios avanzados.
- **Fórmulas** (antes «cálculo»): o campo suxire ao escribir os nomes da propia fila, os das subtáboas e referencias e os campos do formulario, en por esa orde e co seu rótulo, ademais das funcións cun exemplo. Debaixo di se a fórmula está ben ou que lle pasa, con «Querías dicir «x»?». Mentres se escribe a medias («cantidade *») non marca erro. As regras dío Go (`AxudaFormulaCampo`), non se duplican no JS. A lista de suxestións flota (`position: fixed`) para que a xanela non a recorte.
- **Columnas dunha táboa**: unha grella propia (`editor-taboa.js`) con miga de pan para entrar nas subtáboas. Unha columna de texto só ofrece «copiar dunha referencia» se a táboa ten unha referencia.
- **Identificadores**: nos campos e columnas novos seguen o nome. Cambiar un identificador xa gardado pide confirmación e renomea en todas partes: fórmulas, referencias, vistas e tubaxes (`renomearIdentificador`).
- **Informes**: unha tarxeta por informe (campos, columnas, tubaxe e «Ver como queda» co motor real). **Probar** mostra o formulario tal como o verá quen o use, con datos de proba que non se gardan. **Formulario** recolle os datos xerais e explica como repartilo nun `.lua`.
- Comprobado no navegador co orzamento do baño: os informes saen ben na vista previa, e en Probar, con GG ao 13 %, os importes recalcúlanse ao momento (PEM 4.105,48, GG 533,71, total 5.103,11).

## 2026-12-02 — Actualizar un formulario dun .lua conservando os datos
- O problema: unha versión nova dun `.lua` entraba sempre como un proxecto novo e baleiro, así que quen xa o usaba perdía os seus datos.
- Ao meter un `.lua` cun proxecto, Lúa busca os proxectos que xa teñen algún dos seus formularios **vindo dun .lua** (campo `paquete`). Se os hai, ofrece **«Actualizar «X» e conservar os datos» (recomendado)** ou metelo á parte. Os formularios propios de Lúa nunca se actualizan desde un `.lua`.
- Ao actualizar (`trasladar_actualizar.go`):
  - substitúese o formulario (estrutura, fórmulas, informes e tubaxes) e o campo `paquete` pasa a ser o ficheiro novo;
  - mantense o modo (deseño ou produción) que escolleu quen o usa;
  - os datos non se tocan;
  - os formularios novos do paquete engádense ao proxecto, baleiros;
  - todo vai dentro dunha versión: se algo falla volve como estaba, e despois pódese desfacer.
- **Campos que desaparecen:** se un campo ou columna con datos xa non está na versión nova, avísase. Os seus datos quedan no ficheiro, pero non se ven nin saen nos informes; se unha versión futura o volve ter, reaparecen. Descartado borralos: sería perder datos por un cambio de quen fai o formulario.
- Non se actualizan as plantillas: un `.lua` cun formulario actualizado non toca a plantilla que escolleu o usuario.
- Tests: `trasladar_actualizar_test.go` e `trasladar.test.js`. Probado no navegador con `roque.lua`: ofrece actualizar e o orzamento segue igual (PEM 4.105,48).

## 2026-12-02 — Conversor BC3 coma módulo, non dentro de Lúa
- O BC3 é cousa dos orzamentos, e Lúa non pode levar nada dun uso concreto (principio do usuario). Por iso é un **módulo web** (`modulos_exemplo/conversor-bc3.html`) que só usa a API pública: ler o formulario, ler e escribir os datos, e calcular.
- **Meter:** amosa antes o que trae (capítulos, partidas, prezos básicos) e o total que calcula Lúa xunto ao do BC3.
  - Substitúe o cadro de prezos e o presuposto.
  - Os datos da obra e as porcentaxes que xa escribiu o usuario mandan sobre os do BC3.
  - Mentres o módulo está aberto, pódese desfacer.
- **Sacar:** FIEBDC-3/2016 en ANSI, coas cantidades, prezos e importes que calcula Lúa.
- **Conversións** (as que o formulario de Roque non pode representar tal cal):
  - os subcapítulos pasan a ser capítulos «Pai › Fillo»;
  - os auxiliares con descomposto pasan a ser un prezo básico co seu prezo;
  - as porcentaxes pasan a euros en cada partida;
  - as medicións con expresións pasan a ser unha liña co total, e avísase.
- **Redondeo:** o motor de Lúa redondea o prezo da partida aos decimais da columna, coma Roque e coma os programas de BC3, e por iso os totais coinciden. Comprobado no navegador cun BC3 de proba: 392,13 € en Lúa e no BC3.
- Non se puido ver o `.bc3` descargado no navegador de proba (o contexto illado de DevTools non garda descargas). A escritura próbase en vitest: a ida e volta co BC3 de proba e cos datos de exemplo do formulario dan o mesmo.

## 2026-12-03 — O asistente é a man dereita do usuario cos formularios
- O problema: o asistente xeral non tiña ferramentas para os datos dun formulario. Respondía que non podía baleiralo nin enchelo, e non podía axustar un orzamento a un límite.
- **Asistente xeral:** ten `formulario_datos_ler` e `formulario_datos_cambiar` sobre o formulario activo, en calquera formulario e proxecto. Son as mesmas ferramentas e a mesma validación ca o «Asistente datos». Pode baleirar, encher, cambiar celas, quitar filas e cambiar prezos e medicións sen límites, a petición do usuario.
- **Cálculos:** ao ler, a IA ve os valores calculados (importes e totais, desde `CalcularFormulario`) e que campos son fórmulas. Ao cambiar, recibe os `totais` novos, e así pode axustar un orzamento a un límite e comprobalo. Nunca escribe nunha fórmula: nunha táboa ignórase e nunha cela ou campo dá erro.
- **Produción:** decisión do usuario, «só deseño». En modo produción segue sen haber acceso. A decisión de privacidade non cambia.
- **Deseñador:** `formularios_listar`, `formulario_outro_ler` e `formulario_outro_cambiar` (este último de tipo confirmar). Decisión do usuario: o aberto segue como borrador, e os outros gárdanse no disco despois de confirmar. Non hai Desfacer. Non se tocan os que están en produción nin os abertos noutra xanela do deseñador. A xanela principal entérase co evento `lua:formulario-gardado`.
- Tests: `formulario_ia_test.go`, `formulario_outros_ia_test.go`, `ferramentas.test.js` e `ferramentas-formulario.test.js`.
- **Ampliación (mesmo día): proxectos e formularios desde o asistente xeral.** O asistente respondía «crear un proxecto ou un formulario faise na interface». Principio do usuario: o programa adáptase ás súas peticións e o asistente é a súa man dereita.
  - Proxectos: `proxectos_listar` (Go), `proxecto_crear` e `proxecto_abrir` (frontend, porque hai que volcar os borradores e recargar as ferramentas, coma no inicio).
  - Formularios: o xeral ten agora `formulario_axuda`, `formulario_crear` (créao en deseño no proxecto aberto e ábreo), `formularios_listar`, `formulario_outro_ler` e `formulario_outro_cambiar` (confirmar). O deseñador tamén ten `formulario_crear`.
  - `ferramenta_activa` acepta calquera ferramenta da columna esquerda, incluídos os formularios (`form:<id>`).
  - O prompt di que non responda «faise na interface» cando ten unha ferramenta para facelo.
  - Segue igual: en produción non hai acceso aos datos, e un formulario en produción non se cambia.
  - Tests: `asistente_proxectos_test.go` e `ferramentas.test.js`.

## 2026-12-03 — O asistente chega ao resultado en menos pasos
- O problema: crear unha plantilla levaba 30-40 pasos (idas e voltas á IA). Cada paso reenvía a conversa enteira coas imaxes, así que custa tempo e cartos.
- Causas: a vista previa amosaba unha páxina por chamada e recompilaba en cada unha; cambiar e ver eran dous pasos; nada pedía agrupar; non había tope de correccións; un erro de LaTeX custaba 3 pasos.
- Cambios:
  - `plantilla_previsualizar` e `formulario_probar` aceptan `paxinas` (-1 = a última) e `formatos`: unha compilación por formato e ata 6 imaxes nunha chamada.
  - `plantilla_editor_cambiar` acepta `ver` e `formulario_cambiar` acepta `probar`: cambio e vista no mesmo paso.
  - Se non compila, o erro trae xa o anaco do log e o .tex arredor (`detalleUltimoErro`), sen chamar a `rexistro_ler`.
  - Regras «POUCOS PASOS» en todos os asistentes (`regrasPasos`): ler unha vez, agrupar, chamadas en paralelo, como moito 2 roldas de corrección e despois preguntar.
  - O borrador dunha plantilla pequena (≤ 6000 caracteres) vai no estado inicial.
  - Ao rematar, o panel amosa unha liña cos pasos e as ferramentas usadas (`asistente.resumo`, nos catro idiomas).
- Descartado: subir `MAX_PASOS`. Non reduce os pasos; só fai que haxa que dicir «continúa» menos veces.

## 2026-12-03 — Plantillas como cartafol de texto editable
- O problema: o `.lua` é un ZIP, así que un editor non o pode abrir para mellorar a plantilla. O UTF-8 xa estaba dentro.
- Decisión: un formato propio de edición, `piztu-plantilla-cartafol` (v1). Cada texto longo vai no seu ficheiro, o resto en `plantilla.json` e as imaxes en `imaxes/`. Leva un `LEME.md` para persoas e para IA. O bundle `.json` e o `.lua` seguen sendo os formatos para compartir.
- Ao volver, se o `id` corresponde cunha plantilla existente, pregúntase se se substitúe ou se entra como nova.
- Na web descárgase en `.zip`, porque o navegador non escribe cartafoles; impórtase escollendo o cartafol descomprimido.
- `edicion/plantilla.ImportarBundleDe` sae de `ImportarBundle` para reutilizar a alta dunha plantilla nova. O comportamento de antes non cambia.

## 2026-12-03 — A web leva o seu `.htaccess` para Apache
- O problema: en piztu.org/lua, Maxima dicía «a páxina non está illada». Apache non mandaba `Cross-Origin-Opener-Policy` nin `Cross-Origin-Embedder-Policy`, e sen elas o navegador non dá `SharedArrayBuffer`. O servidor de proba (`web/servir`) si as manda, e por iso en local funcionaba.
- Decisión: `web/apache/.htaccess`, que `make web` copia a `dist-web/`. Replica `web/servir`: as cabeceiras, `application/wasm`, os `.br`/`.gz` xa feitos (nunca en HEAD nin con rangos), compresión ao voo agás `maxima/`, e caché longa para `tl/`, `busytex-*` e `assets/`.
- Probado cun Apache 2.4 local: cabeceiras, tipos, br/gzip, HEAD e rangos de Maxima co tamaño real.
- Require que o servidor permita `.htaccess`. Se non o permite, as mesmas liñas van no VirtualHost.


## 2026-12-07 — Calculadora ao estilo de CalcMe, con Maxima e Python
- O que se pediu: emular calcme.com (revisada co navegador: follas, liñas entrada→resultado, barra de accións, paleta por temas e gráficas) con Maxima para calcular e debuxar, e facela multipropósito: tamén para programar. O usuario engadiu: «non quero que perda a capacidade de imprimir».
- Escollas do usuario (pregunta a pregunta): **ferramenta propia** (non módulo aberto), **Maxima + Python**, gráficas **Maxima → SVG** (e TikZ no PDF), **núcleo completo**.
- **Forma:** terceira ferramenta integrada (`calculadora`), co controlador das outras: borrador no proxecto, desfacer, Xerar, `.tex`, Markdown e Trasladar sen código novo. Word e ODT non (erro que o di).
- **Cálculo:** cada Calcular recalcula a folla de arriba abaixo nunha sesión limpa (estado base de Maxima). Descartado manter o estado entre liñas editadas: o resultado dependería da orde de edición, coma nun caderno desordenado.
- **Maxima:** sesión propia (non a dos problemas), aberta só cando unha folla ten liñas de Maxima. Cancelar mátaa e reábrese no seguinte cálculo. `edicion/cas` gaña `TeXCru`, `SVGPreferido` e, no escritorio, o estilo TikZ de gnuplot canda o documento (en macOS non vén en TeX Live).
- **Python:** un só controlador (`calculadora_python.py`) para o escritorio (`python3 -I` do sistema, exec sen shell, 30 s) e a web (Pyodide 314.0.8 nun Web Worker). **Dependencia nova (constitución 1.2):** Pyodide, só na web, descargado por `make web` (núcleo + numpy, matplotlib e sympy coas súas dependencias, comprobados co sha256 de `pyodide-lock.json`; 35 MB que só se baixan se se usan). Descartado: Pyodide desde a CDN en tempo de execución (a web é autosuficiente, coma Maxima) e JavaScript coma linguaxe (menos material para o alumnado). A decisión de 2026-11 de non levar Python ao navegador era para Buxo e segue igual.
- **Imprimir:** Xerar recalcula en modo impresión: Maxima en LaTeX (gráficas TikZ coas letras do documento) e matplotlib en PDF. Entradas en caixa monoespazada, resultados en `\[…\]`, erros en vermello.
- Tests: `edicion/cas/calculadora_test.go`, `calculadora_test.go`, `calculadora_escritorio_test.go` (Maxima, gnuplot, Python e LaTeX reais; sáltase se faltan), `frontend/src/calculadora/modelo.test.js` e `plataforma/web/python.test.js`.

## 2026-12-07 — Calculadora: notación matemática e comprobar con «?»
- O que se pediu: que a fórmula se vexa en notación matemática ao escribila (non `1/2+1/2=1`), comprobar coma CalcMe (`1/2+1/2=1?` di se é correcto) e atallos de teclado (Maiús+7 fai a fracción).
- **Notación:** as liñas de Maxima escríbense nun campo MathLive (xa era dependencia, do editor de fórmulas). Gárdase o escrito (`tex`) e a súa tradución a Maxima (`entrada`), que é o que se calcula; `tex` manda e tradúcese de novo ao abrir. Tradutor propio nas dúas direccións (`frontend/src/calculadora/maxima-latex.js`): os conversores de MathLive (AsciiMath) perden información para Maxima (`diff` → `d i f f`, `%pi`, raíces n-ésimas). Convención de CalcMe: letras seguidas multiplícanse (`xy`), salvo diante de paréntese (función). O que non é unha fórmula (programas, varias sentenzas, cadeas) queda en código; cada liña pódese pasar a código e volver (Ctrl+Maiús+K; M xa era Límite).
- **Teclas:** `/` e `?` decídense polo carácter escrito (`e.key`), non pola tecla física: MathLive confundía o `?` do teclado galego/castelán (Maiús+') co `/` inglés e facía unha fracción.
- **Comprobar:** unha liña de Maxima que remata en `?` avalía `is(equal(lhs, rhs))` (igualdades: identidades simbólicas incluídas) ou `is(expr)` (desigualdades) e dá «si», «non» ou «indeterminado». O `?` quítase antes de mandalo: en Maxima é o escape de Lisp.
- **Imprimir:** a entrada en notación sae coma fórmula (sen as macros propias de MathLive) e a comprobación coma texto; as liñas en código seguen en caixa monoespazada.
- Tests: `maxima-latex.test.js` (ida, volta e ida e volta), `modelo.test.js`, `calculadora_test.go` e `TestCalculadoraComprobaReal` co Maxima real.

## 2026-12-08 — Plataforma de módulos: illados, portables e con documento; a calculadora coma módulo
- O que se pediu: módulos que funcionen na web e no escritorio só con trasladar o proxecto, que a comunidade poida facer, sen que o código de fóra poña en risco o equipo, a páxina nin o servidor. Spec: [specs/plataforma-modulos.md](specs/plataforma-modulos.md).
- **Atopado:** no escritorio `system("touch F")` de Maxima crea F (comprobado o 2026-12-08 co Maxima de Homebrew). Calquera Maxima que chega de fóra (un módulo que chama ao cálculo de formularios, un `.lua` alleo con problemas) executa ordes do sistema. Python é igual.
- Escollas do usuario (aceptou as cinco recomendacións): **motor illado** (Maxima e Python wasm) para todo o que pide un módulo e para os proxectos «de fóra» ata confiar, tamén no escritorio; a **calculadora substitúe** a ferramenta interna e pasa a ser un módulo oficial; os **oficiais veñen instalados** e viaxan no `.lua`; **sinatura e catálogo** para outro ciclo. Modo: autopiloto.
- Descartado: filtrar `system` (Maxima chega a Lisp con `:lisp` e `?run-shell-command`; Python non se pode filtrar); illamento do sistema operativo (tres implementacións, a de macOS obsoleta); cartafoles de proxectos externos (o usuario prefire unha solución igual en todos os navegadores; Firefox e Safari non teñen `showDirectoryPicker`).
- (O mesmo día, implementación) **O LaTeX do equipo non se pode illar.** Con TeX Live 2026, `\input{/ruta/absoluta}`, `\input{../x}` e `\openin` len o ficheiro aínda con `openin_any=p` (e `TEXMFOUTPUT`). Por iso no escritorio o PDF pedido por un módulo alleo rexéitase cun erro que manda á Lúa web (alí compila o LaTeX do navegador); os oficiais compilan co TeX do equipo. LaTeX illado no escritorio (BusyTeX na xanela, coma Maxima): ciclo seguinte. Descartado filtrar o LaTeX (`\csname`, catcodes, `\IfFileExists`, imaxes con ruta absoluta…).
- (O mesmo día) **Motor illado no escritorio:** a xanela de Wails non ten `crossOriginIsolated` (sen `SharedArrayBuffer`), así que o worker de Maxima wasm pide a entrada a Go cun XMLHttpRequest síncrono ao manexador de recursos (`/motor-illado/`), sen porto. Os ficheiros dos motores sérvense en `/motores/` desde a caché do usuario, descargados da Lúa web oficial e comprobados co sha256 dun manifesto embebido (`web/motores-manifesto.mjs`). Probado en macOS cun arnés real: arranque 1 s, `system()` e `ext:run-program` fallan. Sen probar en Windows e Linux.
- (O mesmo día) **CSP nos módulos** (`frontend/src/modulos/csp.js`): `default-src 'none'`, só código en liña e `data:`/`blob:`. WebRTC non o para a CSP en todos os navegadores: quítase antes do código do módulo e dos marcos que cree (medida de máis; un módulo moi decidido podería recuperalo nun marco creado e lido no mesmo instante: risco residual coñecido).
- (O mesmo día) **A web descarga os módulos oficiais ao abrilos** (AC17). Coa calculadora dentro do `lua.wasm`, a descarga inicial da web subía un 8,5 % (o límite era un 5 %). Agora o `lua.wasm` leva só `modulos_oficiais/oficiais.json` (ficha e sha256 de cada oficial) e descarga `modulos/<id>.html?v=<pegada>` cando se abre, comprobando a pegada antes de usalo: un HTML que non coincide non se carga. O escritorio segue levándoos dentro. Resultado: +0,38 % na carga inicial. `TestCatalogoOficiaisAXogo` comproba que catálogo e HTML van a xogo.
- (O mesmo día) **Modo proba para autores** (AC15): o módulo dun ficheiro corre sen instalarse cun token `modulo:proba:<id>`, que nunca é o dun oficial: calcula sempre no motor illado, aínda que a ficha diga `"id": "calculadora"`. O documento vive só na memoria do visor. Os erros do marco chegan por un script que só se mete en modo proba (`SHIM_DEPURAR`). «Recargar» usa `showOpenFilePicker` se existe (Chrome, Edge); se non, o `File` do `<input>` e, se o navegador non o deixa reler, volve pedir o ficheiro.

## 2026-12-08 — gnuplot á parte de Maxima na web e no motor illado
- O que se pediu: revisar se Lúa infrinxe algunha licenza. **Atopado:** o Maxima wasm do port leva un gnuplot modificado (fork, `-DLIBGNUPLOT`) enlazado no mesmo programa. A licenza de gnuplot é libre pero non compatible coa GPL de Maxima (FSF), e distribuíamos un gnuplot modificado. Ademais: falta a ligazón ao código fonte (AGPL §13) e os avisos de licenza de terceiros (MIT/Apache) nas compilacións (tarefa seguinte).
- Opcións vistas: substituír gnuplot por JSXGraph (pantalla) + pgfplots (PDF) — pecha a licenza pero perde 3D, implícitas, curvas de nivel e `draw` ata refacelos en fases; manter gnuplot e engadir JSXGraph — non pecha nada. **Escolla do usuario: separar gnuplot de Maxima** (todas as gráficas iguais, licenza pechada).
- Feito: `libgnuplot.so` é agora unha ponte de Lúa (`web/maxima/libgnuplot-ponte.c`, 346 bytes, sen código de gnuplot) e o worker executa o **gnuplot oficial 6.0.6 sen modificar** (`gnuplot-programa.sh`, sha256 fixado) nunha instancia wasm nova por gráfica: programas separados que se falan por ficheiros e argumentos, coma no escritorio. Maxima non se recompila. Ficha: [../ftd/gnuplot-separado.md](../ftd/gnuplot-separado.md).
- Caché: o worker de Maxima, gnuplot.js e gnuplot.wasm cárganse con `?v=<hash do contido>`: ningún navegador colle unha versión vella. Risco: o escritorio descarga os motores da Lúa web oficial, así que esta ten que publicarse antes de distribuír un escritorio co manifesto novo.

## 2026-12-08 — O escritorio calcula sempre cos motores illados
- **Pedido.** Q15 da plataforma de módulos: a orixe dos ficheiros é falsificable e un ficheiro alterado podía calcular co Maxima e o Python do equipo. O usuario preguntou que custaría usar sempre os motores illados.
- **Medido** (`ftd/comparar-motores-illados.md`): 21 problemas reais e a calculadora dan o mesmo resultado no nativo e no wasm.
  - Só cambia a forma do TeX: `\over` fronte a `\frac`.
  - O Python do equipo non tiña sympy, numpy nin matplotlib.
  - Tempos co motor arrancado: o wasm é 7-9 veces máis lento, pero un exame calcúlase en menos de 1 s. O primeiro cálculo leva 10-15 s, mentres carga.
- **Decisión do usuario.** Maxima e Python sempre illados no escritorio (`usarMotoresIllados` en main), para que ninguén teña que instalar nada.
- **Consecuencias.**
  - A Q15 deixa de ser un risco de execución no equipo; queda só como confianza nos datos.
  - Isto substitúe a Q6 (os módulos oficiais usaban o Maxima nativo).
  - «Confiar» nun proxecto xa non cambia o motor.
  - O escritorio descarga os motores da web oficial, así que hai que publicala (con Pyodide e gnuplot) antes de repartir esta versión.
  - O PDF segue usando o TeX do equipo.

## 2026-12-08 — Calculadora v2: deseño propio e variantes
- **Pedido.** Que a calculadora deixe de parecerse a calcme.com sen perder funcións. Engadir variables aleatorias, PDF de alumno e de profesor en N variantes, paso a problemas e aviso de carga.
- **Obxección exposta.** Os problemas dos formularios xa teñen variantes. Un segundo sistema podería contradicilos.
  - **Resposta:** a calculadora usa o mesmo modelo de variables e o mesmo sorteo ca os problemas.
- **Escollas do usuario.**
  - Variables igual ca os problemas.
  - Marca por liña no PDF do alumno (por defecto, sen resultados).
  - 2-3 propostas de deseño con imaxes.
  - Autopilot («Ata o final só»).
- **Reparto.**
  - FTD `calculadora-progreso-carga`: feito, `6b283a71`.
  - Spec `calculadora-deseno`.
  - Spec `calculadora-variantes`.
- **Consecuencia.** Supera a decisión do 2026-12-07 («ao estilo de CalcMe») no que respecta á estrutura.

## 2026-12-08 — Asistente na calculadora e problemas coas pezas da calculadora
- **Pedido do usuario:**
  - que o asistente faga desde a Calculadora o PDF de preguntas e solucións, sen crear un formulario;
  - que o campo «Problemas» dos formularios use as pezas da calculadora e teña un botón «Editar na calculadora».
- **Escollas** (AskUserQuestion): o asistente pode facer todo, PDF incluído; as pezas e o botón van as dúas cousas; primeiro o asistente; autopilot.
- **Por que fuxía aos formularios:** o asistente non tiña ferramentas da calculadora, e as súas instrucións non a mencionaban.
- **Reparto:** spec `asistente-calculadora` (esta). Despois, unha spec para o campo de problemas coas pezas da calculadora.

## 2026-12-08 — Problemas ⇄ folla da calculadora: como se reparte o texto e os cálculos
- **Decisión.** Na folla dun problema, o texto antes do primeiro cálculo é o enunciado e o de despois, a resolución.
- **Cálculos.** Un cálculo vai ao enunciado se o enunciado o usa ou se xa estaba alí; vai á solución se estaba alí ou se só o usa a resolución.
- **Reabrir.** Se a folla xa ten cambios sen volver, non se pisa: ábrese tal cal e avísase.
- **Asistente de datos.** Xa pode escribir a solución, con cálculos de Maxima, e comprobala con `formulario_problemas_calcular`.
- **Onde:** spec `problemas-calculadora`.

## 2026-12-09 — Enunciado WYSIWYG: texto e fórmulas na mesma caixa
- **Pedido do usuario:** o enunciado non se ve con notación matemática; quere as iconas e os atallos da calculadora e escribir texto ou fórmulas indistintamente.
- **Escollas** (AskUserQuestion): WYSIWYG na mesma caixa (non só barra sobre o textarea); só o enunciado; negriña e cursiva reais; a vista de debaixo queda sempre; autopilot.
- **Como:** a caixa é `contenteditable` e le o DOM de volta a Markdown en cada cambio (constitución 3.3). As fórmulas en repouso son KaTeX; ao entrar nelas pasan a MathLive (un só vivo por caixa). Unha fórmula sen tocar garda o seu texto orixinal, así que abrir e gardar non cambia nada.
- **Desfacer propio** (Markdown + cursor), porque o do navegador rompe ao tocar o DOM á man. «Ver o texto» devolve o textarea de antes.
- **Onde:** spec e plan `enunciado-wysiwyg`; `formularios/enunciado-modelo.js` e `enunciado-editor.js`.

## 2026-12-09 — Formularios con Markdown e LaTeX
- **Pedido do usuario:** que se poida encher un formulario con código LaTeX ou Markdown e que Lúa o compile ben ao xerar.
- **Escollas** (AskUserQuestion): o LaTeX cru detéctase só; todos os campos de texto (longo, curto e celas), completo; se un anaco non compila, sae coma texto e avísase; autopilot.
- **Como:** `parseMarkdownFormulario` (só formularios) engade táboas, código e LaTeX cru ao analizador de sempre; o cronograma e as actas non cambian. Cada anaco cru vai entre marcas `%LUACRU n`; se o PDF non compila, búscase o anaco no log, sae coma texto e vólvese compilar (máx. 4 + 1).
- **Seguridade (constitución 5.3):** os comandos que len ou escriben ficheiros ou cambian os catcodes (`\input`, `\write`, `\catcode`, `\usepackage`…) nunca van crus: saen coma texto cun aviso.
- **Fóra:** DOCX, ODT e MD quedan coma estaban; os enunciados dos problemas seguen co seu camiño.
- **Onde:** spec e plan `formularios-latex-markdown`; `lua/lua/formulario_marcado.go`.
- **Engadido (mesmo día):** un documento LaTeX enteiro pegado nun campo compílase co corpo e o preámbulo de Lúa; o seu preámbulo ignórase cun aviso (gárdanse `\title`, `\author` e `\date`).
- **Engadido (2026-12-10):** do preámbulo dun documento enteiro gárdanse tamén as definicións (`\newcommand`, `\renewcommand`, `\providecommand`, `\newenvironment`; `\DeclareMathOperator` e `\def` simple reescríbense con `\DeclareRobustCommand`) e quítanse os comentarios. Cada fórmula `$…$` é un anaco con volta atrás (antes unha fórmula mala tumbaba o PDF), e unha orde descoñecida desactiva nun intento todos os anacos que a usan. Lúa define `\tg`, `\cotg`, `\arctg`, `\sech`, `\csch`… con `\providecommand`. Os paquetes do documento seguen ignorados (pendente: lista branca).

## 2026-12-13 — Formularios: compilación do dato ao PDF
- **Pedido do usuario:** mellorar o paso da ventá de datos á de resultados cun loop de 10 voltas, e probar en galego, español, inglés e portugués.
- **Escollas do usuario:** entran todas as melloras propostas; ` ```latex ` segue coma código. Compílanse só ` ```{=latex} ` (marca de Pandoc) e ` ```math `.
- **Lingua:** a do documento sácase do texto dos campos; se non está clara, a da interface. Cambia babel, os textos fixos, a data e o separador decimal. Os textos da plantilla mandan sobre todo.
- **Paquetes:** cárganse só os que usa o texto e están instalados. Substitúe o «pendente: lista branca» do 2026-12-10.
- **Intentos:** ata 25 (antes 4 + 1); só se desactiva o anaco que falla.
- **Web:** BusyTeX dá por boa unha compilación fallada se xa saíra algunha páxina. Lúa mira o log (liña `! …`) e rexéitaa.
- **Onde:** `ftd/formularios-compilacion-loop.md`.

## 2026-12-14 — Campo Problemas: linguaxe llana e un só clic
- **Pedido do usuario:** que o entenda calquera sen investigar, sen perder funcións nin atallos. Loop de 10 pasadas nunha copia; aceptou todas as melloras.
- **Variables:** na pantalla xa non se chaman «variables». Son os números da pregunta: «Sempre igual» ou «Cambia». Os datos gardados non cambian (`fixa` / `variable`).
- **Columnas:** en paralelo só se o campo ten máis de 46rem; se non, a solución vai debaixo.
- **Nomes:** «Iteracións» pasa a «Copias»; «Desanclar», a «Ampliar».
- **Atallos:** `problemas-contrato.test.js` comproba que seguen todos.
- **Onde:** `ftd/problemas-usabilidade.md`.

## 2026-12-14 — Auditoría de seguridade
- **Pedido do usuario:** auditar Lúa e arranxar o perigoso nun loop de 5 voltas acumulativas, sen perder ningunha función.
- **Motor das plantillas:** só `pdflatex`, `xelatex` e `lualatex`. Antes lanzábase calquera programa que puxese unha plantilla allea.
- **Copia completa:** con clave da IA posta, o servidor e o provedor non cambian pola copia. A ruta de Maxima nunca vén dela. Os proxectos doutro equipo entran «de fóra», coma ao importalos soltos.
- **LaTeX que le ficheiros persoais:** avisar, non bloquear, para non romper plantillas con rutas propias.
- **Web do asistente:** compróbase a IP ao conectar, agás a través dun proxy (nos centros adoita ter enderezo privado).
- **Dependencias:** `go 1.26.0` e `toolchain go1.26.12` nos `go.mod` (pídeo `x/net` 0.64, que pecha vulnerabilidades). Ningunha dependencia nova. A constitución 1.1 aínda di «hoxe 1.25».
- **Onde:** `ftd/auditoria-seguridade.md`.

## 2026-12-23 — Ferramentas profesionais: fases e criterios
- **Pedido do usuario:** que Lúa soporte ferramentas con moita información (Roque, orzamentos, é o exemplo) sen meter nada dese oficio no núcleo nin complicar o uso docente. Fases 0 a 5, unha por rama local, sen push. Autopilot ata o final.
- **Referencia de partida:** problemas (mesma semente, 3 copias), os 8 informes de Roque, tempos con 3.000 partidas e descarga inicial da web (8,32 MB comprimida). Compróbase en cada fase.
- **Onde:** spec `ferramentas-profesionais`; caso de proba en `proba-roque/`.

### Fase 0 — o editor de columnas perdía cambios
- **Causa real:** «+ Engadir columna», mover e quitar escribían a lista de cando se pintou a reixa. Non era a sincronización das tubaxes nin o cambio de tipo.
- **Arranxo:** esas accións len as columnas no momento do clic. Tamén se repintan as pestanas Informes, Formulario e Probar cando a IA cambia o borrador (mesmo tipo de perda).

### Fase 1 — idiomas dentro do formulario
- **Formato:** `idioma` (o base), `traducions` (`idioma → ruta → texto`) e `idiomaDocumento`. As rutas levan ids, non posicións: reordenar campos non rompe nada. Descartado meter as traducións en cada campo: habería que tocar todos os tipos e o esquema base cambiaría.
- **O valor dunha opción non se traduce:** o texto de `opcions` é o valor estable que se garda e se compara; tradúcese só como se le. Se un dato antigo trae a opción traducida («Labour»), lese como o seu valor; ao disco non se toca nada.
- **Lingua do documento:** nun formulario con idiomas manda a da interface (babel, data e decimais), salvo que o formulario fixe outra ou pida detectala polo contido. Nun formulario sen idiomas, todo segue coma antes: detéctase polo contido. Así os exercicios non cambian.
- **A copia traducida só existe para amosar ou xerar.** Nunca se garda.
- **Web:** só se descarga o dicionario do idioma en uso, o wasm leva só os textos do Go e a Calculadora descárgase ao abrila. Descarga inicial: 8.321.572 → 7.696.472 bytes (−7,5 %).
- **Queda fóra:** varios erros de validación do deseñador seguen só en galego.

### Fase 2 — pechar un módulo sen perder nada, e gardar só o que cambia
- **Peche:** Lúa manda `gardar`, agarda a confirmación ata 5 s e, se falla ou non chega, pregunta. Un módulo antigo non confirma: ten 1,2 s e agárdase polo que estea a escribir.
- **Revisión = pegada do contido**, non un contador. Un contador obrigaría a que todos os que escriben (editor, asistente, importación) o levasen; coa pegada, calquera cambio nótase só.
- **`POST …/datos/{f}/cambios`:** cambios por ruta, todos ou ningún, e 409 se os datos cambiaron.
- **O `PUT` de sempre segue sen revisión obrigatoria**, e a que veña no corpo ignórase: os módulos antigos devolven o que leron, con ela dentro, e deixarían de gardar.
- **Kit versión 3:** `datos.abrir()` calcula as diferenzas, así un módulo non ten que facer nada para gardar só o que cambia.

### Fase 3 — un formulario di co que módulo se edita
- **`moduloEditor`** (o id do módulo) e capacidade `modulo_editor`. O formulario segue sendo o dono dos datos: sen o módulo úsase coma sempre.
- **Contexto:** Lúa pásalle ao módulo `abrir` (proxecto e formulario). Os módulos antigos seguen valendo, porque a lista de proxectos di cal é o activo.
- **Viaxa no `.lua`**, tamén se o formulario vai só ou nun `.json`. Instálase só se quen o recibe acepta.
- **Datos reais:** un módulo que pide `datos.produccion` queda instalado sen permisos ata que se abre. Antes, aceptar un `.lua` concedíaos todos.
- **Arranxo:** ao actualizar un formulario co seu `.lua` novo, os módulos marcados non se instalaban.
- **O deseñador non medra:** «Editor propio» só sae se hai algún módulo instalado que poida selo.

### Fase 4 — sumar con condición e números en letra
- **`suma_se(columna, columna, "valor")`** compara co valor estable da opción, así que dá o mesmo nos catro idiomas. Un texto que non está entre as opcións é un erro ao deseñar, non un cero calado.
- **`letras(n[, "euros"][, lingua])` e `maiusculas(…)`** só en campos e columnas de texto. Descartado un tipo de campo novo: abonda con que un texto poida levar fórmula, e no deseñador só se ve un «Calcular…» discreto.
- **As contas e as letras do documento fainas Go.** No formulario de Roque con idiomas xa non dependen do módulo: énchense soas.
- **Lingua das letras:** a fixada na fórmula; se non, a do documento.
- **Capacidades `suma_se` e `letras`:** unha Lúa antiga rexeita o formulario cunha mensaxe clara.
- **Arranxo:** ao cambiar o idioma da interface, os valores calculados na pantalla quedaban no anterior.

### Fase 5 — subcapítulos e datos compartidos (só estudo)
- **Spec:** [datos-compartidos](specs/datos-compartidos.md), en estado de proposta. Sen código.
- **Recomendación para a fondura:** táboa plana cunha columna «pai» e a lista `fillos.<columna>`. Descartado subir o límite de niveis (fondura fixa, editor ilexible) e unha táboa recursiva (obriga a cambiar todo o que percorre o esquema).
- **Recomendación para os catálogos:** o documento garda copia das filas usadas coa súa orixe, e nunca cambia só.

### Versión 26.12.1
- **«Sobre Lúa»** di que é Lúa, a versión e o novo dela; a licenza vai pregada. As liñas de «Novo nesta versión» (`about.novo.*`) cámbianse en cada publicación.
- **Arranxo:** a versión amósase tamén antes de comprobar se hai outra, e na web.
- **Rexistro do traballo:** `02-DOCS/raw/worklog/2026-12-23-ferramentas-profesionais.md`.

## 2026-12-23 — Documentos con IA gratuíta, sen API (spec en borrador)
- **Spec:** [documentos-ia-gratis](specs/documentos-ia-gratis.md). Sen código.
- **Proposta:** copiar unha petición, pegala en calquera chat e pegar a resposta en Lúa. Descartados un `.lua` modelo (é un ficheiro comprimido), un `.html` modelo (a IA tería que programar) e un aplicativo á parte.
- **Alcance pedido polo usuario:** non só exercicios; tamén apuntamentos, documentación e informes con datos públicos.
- **Informes con datos:** primeiro os datos, despois as contas de Lúa e ao final o texto da IA. Unha IA gratuíta pode inventar cifras.
- **Fontes desde a web:** o INE e Eurostat permiten lectura directa; datosclima.es non.
- **Manda a sinxeleza** (petición do usuario: mestres e primeiros cursos da ESO). Unha pregunta e un botón por pantalla, sen opcións previas. En 1.º e 2.º o docente crea e comparte; o alumnado non precisa conta. Dáse por bo se 4 de 5 persoas sen soltura o rematan en 5 minutos e sen axuda.
- **O PDF non menciona a IA nin leva avisos** (decisión do usuario). As advertencias quedan na pantalla.
- **Entrega 0:** `proba-ia/proba-ia.html`, unha páxina solta coas nove peticións e un comprobador. Seguimos se 33 das 36 probas valen; se non, elimínase.
- **A resposta pídese en texto con títulos, non en JSON:** o LaTeX leva barras invertidas e en JSON rompe con facilidade. Os números con nome van coma `[[a]]`, para non confundilos coas chaves de LaTeX. A liña `=== FIN` di se a resposta chegou enteira.

## 2026-12-23 — Crear con IA gratis, feito (Lúa 26.12.2)
- **Un botón na lista de proxectos, non un módulo:** un módulo corre illado, sen portapapeis nin ligazóns, e habería que instalalo antes.
- **O motor é Go e a pantalla só pregunta:** as contas da IA pasan por un avaliador propio (aritmética, raíz, mcd, mcm e fraccións). Nunca chegan a Maxima.
- **Un nome repetido en NÚMEROS e en CONTAS:** vale a conta.
- **As IA sen busca dan cifras «de memoria».** A petición pídelles que o digan en AVISO. Sae na pantalla, nunca no documento.
- **Fraccións a tamaño completo nestes documentos,** e con aire entre liñas se hai algunha. Os demais documentos non cambian de interliñado.
- **Efectos nos documentos que xa había:** os negativos van entre parénteses nas fórmulas; en inglés, punto decimal; os gráficos de liñas con moitos puntos saltan etiquetas.
- **O botón vai na barra da esquerda, debaixo de Módulos** (petición do usuario: na lista de proxectos tiña demasiado protagonismo). Sen texto; o nome sae ao pasar por riba.
- **Debuxos da IA en LaTeX:** van soltos no texto, entre `\begin{tikzpicture}` e `\end{tikzpicture}`. Descartado un bloque con comiñas dentro da resposta: partiría o cadro que se copia. Lúa revísaos antes: fóra o que le ficheiros, chama a programas ou define ordes.
- **Un esquema en cada exercicio que o admita:** a petición pídeo por defecto, cos datos e un «?» no que se busca, nunca coa solución. Onde non achega nada (unha ecuación solta, gramática), non se pon. O modelo da petición xa leva un debuxo, porque a IA imita o modelo.

## 2026-12-23 — Interface para quen abre Lúa por primeira vez
- **Dúas entradas de IA, separadas:** o Asistente (con clave) edita o proxecto aberto; «Crear con IA» (sen clave) crea contido novo. A segunda pasa ao comezo da barra de arriba, cun botón neutro coma os demais. Substitúe o sitio debaixo de Módulos.
- **Sen proxectos,** o panel dereito ofrece as tres tarxetas de «Crear con IA»; son as mesmas do paso 1.
- **Semente, Copias e Solucións** van nunha franxa propia: na barra non collían nunha soa fila.
- **A barra non se parte:** nas xanelas estreitas quedan as iconas. Cun proxecto aberto pasa antes, porque hai máis botóns. A menos de 640 px agóchase o estado.
- **Trasladar chámase «Importar / Exportar»,** coas lapelas «Exportar» e «Importar». Por dentro (código, claves e ficheiros) segue sendo `trasladar`.
- **Biblioteca baleira:** «Crear formulario» só cun proxecto aberto, porque un formulario vai sempre dentro dun.
- **«Crear con IA» ten altura fixa** e só se despraza o contido: cunha altura mínima, o gráfico dos datos aínda movía os botóns.
- **O Rexistro** sae con erros ou avisos. Velo sempre é unha opción do equipo (`localStorage`), non dos proxectos.
- **Verificación:** [interface-primeira-vez](verifications/interface-primeira-vez-2026-12-23.md).

## 2026-12-24 — Oito melloras para facer follas
- **Un erro de LaTeX para a xeración,** di campo e liña e suxire `\newcommand`. «Xerar igualmente» mantén o de antes: hai documentos nos que ese código impreso non molesta. Unha ruta de Windows non para.
- **As contas sinxelas van en Go, con números exactos.** Só se a conta enteira se entende; se non, vai a Maxima coma sempre. Os números ao chou son os mesmos ca con Maxima, para que unha semente vella dea a mesma folla.
- **As condicións avalíanse sempre en Go** e só valen con rangos escritos en cifras. Se non hai números que as cumpran, dise; non se ignoran.
- **Folla resolta:** `\sesolucion{resolta}{baleira}` e `{solucion}` (1 ou 0). Resólvense antes de calcular, así que os números son os mesmos nas dúas follas.
- **`?abrir=` nunca importa só:** abre «Importar» e di de que sitio vén. Por defecto entra á parte, aínda que xa se use ese formulario: quen abre unha ligazón quere ver esa folla.
- **Imprimir .lua a .pdf** non importa nada nin pisa ficheiros. Os `.lua` doutro equipo calculan no motor illado.
- **`____` é un oco para escribir,** non unha negriña baleira. Antes desaparecía do PDF.
- **Detalle:** [melloras-follas](../ftd/melloras-follas.md).
