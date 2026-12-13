---
author: Martín Pardiñas
branch: main
status: in-progress
---
# Campo Problemas: que se entenda só

## Intent
Pedido do usuario (2026-12-13): a zona de edición do campo numérico non é intuitiva. Ten que entenderse sen investigar, sen perder funcións nin atallos de teclado.

## Scope
- Dentro: o campo `problemas` dos formularios (enunciado, números, vista, contas, solución, axuda) e o nome de «Iteracións» na barra.
- Fóra: o formato dos datos e o cálculo en Go, que non cambian.

## Checklist
- [x] Os números do enunciado saen en botóns; un clic faino cambiar (`numerosDe`, `numerosAVariables({ so })`).
- [x] «Sempre igual / Cambia», «entre … e …, saltos de …», e aviso se o rango está mal.
- [x] A pastilla da caixa di o seu valor e leva á súa fila.
- [x] Cabeceira nunha liña; «Ampliar / Reducir» (antes «Desanclar / Anclar»); a calculadora, ao pé.
- [x] «+ Fórmula» no canto de `$`; «Ver o código» no canto de «Ver o texto».
- [x] «Así sae no documento», ao momento, con «Probar outros números» (cambia a semente de todo o documento).
- [x] «Número novo» e «Poñer na pregunta»: meten `{nome}` onde está o cursor.
- [x] Contas: o bloque segue aberto ao engadir unha (antes pechábase e a fila nova non se vía).
- [x] Panel estreito (menos de 46rem): a solución vai debaixo da súa pregunta.
- [x] Exemplo na pregunta baleira, axuda con todos os atallos, «Copias» no canto de «Iteracións».
- [x] Textos en gl, es, en e pt.
- [ ] Probar os botóns de IA cun provedor configurado.
- [ ] Probar na app de escritorio.
- [x] Publicar en piztu.org (2026-12-14): ficheiros idénticos aos locais.

## Evidence
- Contrato de funcións e atallos: `problemas-contrato.test.js`. `npx vitest run`: 967 ok. `go test ./...`: ok. `make web`: ok.
- Chrome, web do proxecto: exemplo → clic en «120 km» → 2 copias → Ctrl+Intro; o PDF leva en cada modelo o seu número.
- Nada se corta con paneis de 300, 420, 576 e 980 px.

## Decisións
- Ctrl+Z na caixa, sen nada que desfacer alí, pasa ao programa: desfai tamén o clic nun número.
- «Números → variables» chámase «Pasalos todos á lista» e só se ve se hai números. Quítase o aviso de que non os hai: dío a guía.

## Next
- Probar a IA e a app de escritorio.
