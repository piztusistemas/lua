// Datos de mostra das maquetas (unha folla real de 1.º de Bacharelato).
// As variables e os resultados casan: a = 7, b = 3, c = 3 na variante 3.
const V = { numero: 3, a: 7, b: 3, c: 3 }
window.FOLLA = {
  follas: [
    { nome: 'Derivadas', linas: 7, activa: true },
    { nome: 'Integrais', linas: 5 },
    { nome: 'Probabilidade', linas: 9 },
  ],
  variante: V.numero,
  variables: [
    { nome: 'a', modo: 'aleatoria', de: 2, ata: 9, paso: 1, valor: V.a },
    { nome: 'b', modo: 'aleatoria', de: 1, ata: 5, paso: 1, valor: V.b },
    { nome: 'c', modo: 'fixa', valor: V.c },
  ],
  // alumno: 'completa' | 'oco' (só enunciado + oco) | 'oculta'
  linas: [
    { n: 1, tipo: 'texto', alumno: 'completa', entrada: `Exercicio 1. Deriva $f(x) = {a}x^{b}$.`,
      html: `<b>Exercicio 1.</b> Deriva <i>f</i>(<i>x</i>) = ${V.a}<i>x</i><sup>${V.b}</sup>.` },
    { n: 2, tipo: 'maxima', alumno: 'oco', entrada: 'diff(a*x^b, x)',
      res: `${V.a * V.b}<i>x</i><sup>${V.b - 1}</sup>` },
    { n: 3, tipo: 'texto', alumno: 'completa', entrada: 'Exercicio 2. Calcula a área baixo $g(x)=x^2$ entre 0 e {c}.',
      html: `<b>Exercicio 2.</b> Calcula a área baixo <i>g</i>(<i>x</i>) = <i>x</i><sup>2</sup> entre 0 e ${V.c}.` },
    { n: 4, tipo: 'maxima', alumno: 'oco', entrada: 'integrate(x^2, x, 0, c)', res: `${V.c ** 3 / 3}` },
    { n: 5, tipo: 'maxima', alumno: 'completa', entrada: 'plot2d(x^2, [x, 0, c])', grafica: true },
    { n: 6, tipo: 'python', alumno: 'oculta', entrada: 'from sympy import *\nx = symbols("x")\nprint(limit(sin(a*x)/x, x, 0))',
      res: `${V.a}` },
    { n: 7, tipo: 'maxima', alumno: 'oco', entrada: 'solve(a*x^2 - b = 0, x', erro: 'Falta un parénteses de peche: solve(a*x^2 - b = 0, x)' },
  ],
}
const L = window.FOLLA.linas
console.assert(L.filter((l) => l.erro).length === 1, 'unha liña con erro')
console.assert(window.FOLLA.follas.find((f) => f.activa).linas === L.length, 'a folla activa ten as liñas que se ven')

window.ACCIONS = ['Aproximar', 'Simplificar', 'Expandir', 'Factorizar', 'Substituír', 'Resolver', 'Derivar', 'Integrar', 'Límite', 'Gráfica 2D', 'Gráfica 3D']
window.FORMATO = ['a⁄b', 'xⁿ', 'x²', 'xᵢ', '√', 'ⁿ√', '|x|', '(x)', 'n!']
window.TEMAS = ['Aritmética', 'Polinomios', 'Estatística', 'Funcións', 'Cálculo', 'Álxebra linear', 'Combinatoria', 'Lóxica e conxuntos', 'Resolver', 'Gráficas', 'Programación', 'Grego']

window.GRAFICA = (() => {
  const w = 300, h = 150, c = V.c, max = c * c
  const pts = Array.from({ length: 31 }, (_, i) => { const x = (i / 30) * c; return `${(x / c) * (w - 30) + 24},${h - 18 - (x * x / max) * (h - 30)}` }).join(' ')
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Gráfica de x² entre 0 e ${c}">
    <line x1="24" y1="${h - 18}" x2="${w - 6}" y2="${h - 18}" stroke="currentColor" stroke-opacity=".25"/>
    <line x1="24" y1="8" x2="24" y2="${h - 18}" stroke="currentColor" stroke-opacity=".25"/>
    <polyline points="${pts}" fill="none" stroke="var(--primary)" stroke-width="2"/>
    <text x="20" y="14" font-size="11" text-anchor="end" fill="currentColor" opacity=".6">${max}</text>
    <text x="${w - 6}" y="${h - 4}" font-size="11" text-anchor="end" fill="currentColor" opacity=".6">${c}</text>
    <text x="24" y="${h - 4}" font-size="11" text-anchor="middle" fill="currentColor" opacity=".6">0</text></svg>`
})()

const ALUMNO = { completa: 'Completa no PDF do alumno', oco: 'Alumno: só enunciado, cun oco', oculta: 'Oculta no PDF do alumno' }
const ICONA_ALUMNO = {
  completa: '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z"/><circle cx="8" cy="8" r="2"/></svg>',
  oco: '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="4" width="12" height="8" rx="1.5" stroke-dasharray="2 2"/></svg>',
  oculta: '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 2l12 12M6.5 4C7 3.7 7.5 3.5 8 3.5c4 0 6.5 4.5 6.5 4.5s-.7 1.3-2 2.5M4 5.5C2.4 6.7 1.5 8 1.5 8S4 12.5 8 12.5c.9 0 1.8-.2 2.5-.6"/></svg>',
}
const TIPO = { maxima: 'Maxima', python: 'Python', texto: 'Texto' }
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

// Pinta unha liña (común ás tres maquetas). vistaAlumno: como sae no PDF do alumno.
window.pintarLina = (l, { activa = false, vistaAlumno = false, extraActiva = '' } = {}) => {
  if (vistaAlumno && l.alumno === 'oculta') return ''
  const corpo = l.tipo === 'texto'
    ? `<div class="lina__texto">${l.html}</div>`
    : `<pre class="lina__entrada lina__entrada--${l.tipo}">${esc(l.entrada)}</pre>`
  let saida = ''
  if (vistaAlumno && l.alumno === 'oco') saida = '<div class="lina__oco" aria-label="Oco para a resposta"></div>'
  else if (l.erro) saida = `<div class="lina__erro">${esc(l.erro)}</div>`
  else if (l.grafica) saida = `<div class="lina__grafica">${window.GRAFICA}</div>`
  else if (l.res) saida = `<div class="lina__res"><span class="lina__igual">=</span> ${l.res}</div>`
  if (vistaAlumno && l.alumno === 'oco') return `<div class="lina lina--alumno">${l.tipo === 'texto' ? corpo : ''}${saida}</div>`
  return `<div class="lina${activa ? ' lina--activa' : ''}${l.erro ? ' lina--erro' : ''}" data-tipo="${l.tipo}">
    <div class="lina__marxe"><span class="lina__n">${l.n}</span>
      <button class="lina__alumno lina__alumno--${l.alumno}" title="${ALUMNO[l.alumno]}" aria-label="${ALUMNO[l.alumno]}">${ICONA_ALUMNO[l.alumno]}</button></div>
    <div class="lina__corpo"><span class="lina__tipo">${TIPO[l.tipo]}</span>${corpo}${saida}${activa ? extraActiva : ''}</div></div>`
}
