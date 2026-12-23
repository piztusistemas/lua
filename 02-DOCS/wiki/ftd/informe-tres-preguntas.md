---
type: ftd
title: O informe de «Crear con IA» pregunta a páxina, os datos e que comprobar
timestamp: 2026-12-23T21:40:00Z
status: feito
---

# O informe de «Crear con IA» pregunta a páxina, os datos e que comprobar

## Intención
Petición do usuario: a pantalla do informe tiña que preguntar de que páxina saen os datos, cales son e, se se quere, que conclusión comprobar. Antes empezaba por pegar unha táboa e só había un «Escribe o que queres».

## Alcance
- Unha pantalla con tres preguntas; só é obrigatoria a dos datos. «Xa teño a táboa» segue.
- Con páxina, a IA só pode sacar os datos de aí. Se non pode, di como copiar a táboa e Lúa ofrece abrir a páxina e pegala.
- A conclusión responde ao que se quere comprobar. Entón o informe leva tamén un gráfico coa liña de tendencia por cada serie.
- Fóra: que Lúa lea a páxina por si mesma. Na web o navegador non o permite sen un servidor propio.

## Decisións
- Se nos datos pedidos hai un intervalo («do 2000 ao 2026»), da táboa só se usan eses anos, e dise.
- Avísase se o ano en curso está na serie.
- No documento vai a fonte que a IA di que usou. Se é outro enderezo, avísase na pantalla.
- Series de escala moi distinta van en gráficos separados.
- `make web` rexenera sempre a ponte con Go: a caché de `task` daba por boa unha vella.

## Lista
- [x] As tres preguntas van na petición, nos catro idiomas — `TestInformePaxinaEComprobacion`, `crear.test.js`.
- [x] A táboa real de datosclima.es (tres anacos, 1984-2026) lese ben e recórtase — `TestTaboaRealDeDatosclima`.
- [x] Respostas reais: con datosclima.es, catro de catro sen datos inventados e cos pasos; con Wikipedia, unha trouxo os 21 anos e a outra pediu a táboa — `testdata/ia/informes`.
- [x] Camiño enteiro no navegador co caso de Vimianzo, ata o documento; PDF de 4 páxinas revisado.
- [x] Go: 593 pasan, 5 saltan. Vitest: 1083 pasan.
- [x] ChatGPT, probado polo usuario co exemplo: non chega aos datos de datosclima.es. Petición do usuario: o exemplo xa non trae táboa; só enche as tres preguntas.
- [ ] Sen probar: Gemini, DeepSeek e Grok; escritorio.
- [ ] Pendente de decidir: ter en Lúa as táboas de datosclima.es, para non copialas a man.
