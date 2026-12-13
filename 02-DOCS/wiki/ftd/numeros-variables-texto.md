---
author: Martín Pardiñas
branch: main
status: done
---
# «Números → variables» tamén no texto

## Intent
O usuario avisou de que o botón non funcionaba en piztu.org. Só convertía os números de `$…$`: con «un corpo de 2 kg» non facía nada nin avisaba.

## Scope
- Dentro: o botón de cada pregunta (sen IA). Converte as cantidades do texto e de `\SI`, `\qty`, `\num` e `\ang`, e avisa se non hai ningunha.
- Non converte: listas numeradas, datas, horas, ordinais, miles (1.500), referencias («figura 3», «ano 1905»), código, ligazóns, `H2O` nin ecuacións e debuxos de LaTeX.
- Fóra: o botón do asistente da pregunta (IA), que leva o mesmo nome.

## Checklist
- [x] Conversión (`problemas-modelo.js`). Proba: `problemas-modelo.test.js`.
- [x] Aviso e textos en gl, es, en e pt (`problemas.js`, `idiomas/`). Proba: `problemas.test.js`.
- [x] `make web` e Chrome: de premer o botón ata o PDF.
- [x] Publicar en piztu.org (2026-12-14).

## Evidence
- Reproducido en piztu.org (2026-12-13): «Un corpo de 2 kg move 10 m en 5 s.» quedaba igual.
- Agora: «Un corpo de {a} kg percorre {b} m en {c}s. Ver a figura 3.», e no PDF «2 kg», «7,5 m», «3s».

## Next
- Nada pendente.
