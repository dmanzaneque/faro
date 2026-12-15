// Genera, a partir de tokens/tokens.json:
//   - src/styles/tokens.css: una variable CSS por token (--faro-…).
//   - src/styles/theme.css:  el bloque @theme de Tailwind que convierte los tokens
//                            semantic y de componente en clases (bg-background-brand…).
//   - docs/tokens.md:        la tabla token → clase de Tailwind.
//
// Uso:
//   npm run tokens               escribe los tres archivos.
//   npm run tokens -- --check    solo comprueba que están al día, sin escribir nada.
//
// Los tres archivos se generan: no se editan a mano. Para cambiar un token,
// se cambia tokens/tokens.json y se vuelve a ejecutar npm run tokens.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from '@tailwindcss/node'

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const check = process.argv.includes('--check')
const tokens = JSON.parse(readFileSync(resolve(raiz, 'tokens/tokens.json'), 'utf8'))

const AVISO = 'Archivo generado por scripts/build-tokens.mjs a partir de tokens/tokens.json. No lo edites a mano: cambia tokens.json y ejecuta npm run tokens.'

// Grupos de fundamentos. Cualquier otro grupo de primer nivel es un componente.
const FUNDAMENTOS = new Set([
  'color', 'spacing', 'radius', 'border-width', 'font-family', 'font-size', 'font-weight',
  'line-height', 'shadow', 'breakpoint', 'space', 'typography', 'elevation',
])

// ---------------------------------------------------------------------------
// 1. Leer todos los tokens con su ruta, su tipo y su nivel.
// ---------------------------------------------------------------------------

const esAlias = (v) => typeof v === 'string' && /^\{[^}]+\}$/.test(v)
const destino = (alias) => alias.slice(1, -1)

/** @type {Map<string, {ruta: string, tipo: string, valor: unknown, descripcion: string}>} */
const porRuta = new Map()

function recorrer(nodo, ruta, tipoHeredado) {
  const tipo = nodo.$type ?? tipoHeredado
  if ('$value' in nodo) {
    porRuta.set(ruta.join('.'), { ruta: ruta.join('.'), tipo, valor: nodo.$value, descripcion: nodo.$description ?? '' })
    return
  }
  for (const [clave, hijo] of Object.entries(nodo)) {
    if (clave === '$root') recorrer(hijo, ruta, tipo)
    else if (!clave.startsWith('$')) recorrer(hijo, [...ruta, clave], tipo)
  }
}
recorrer(tokens, [], undefined)

const errores = []
const todos = [...porRuta.values()]

for (const t of todos) {
  if (!t.descripcion) errores.push(`${t.ruta} no tiene $description.`)
  const alias = typeof t.valor === 'object' && t.valor !== null && !Array.isArray(t.valor) ? Object.values(t.valor) : [t.valor]
  for (const a of alias.filter(esAlias)) {
    if (!porRuta.has(destino(a))) errores.push(`${t.ruta} apunta a ${a}, que no existe.`)
  }
}
if (errores.length) fallar(errores)

/** El primitivo al final de una cadena de alias. */
function primitivo(ruta) {
  const t = porRuta.get(ruta)
  return esAlias(t.valor) ? primitivo(destino(t.valor)) : t
}

function tipoDe(t) {
  return t.tipo ?? (esAlias(t.valor) ? tipoDe(porRuta.get(destino(t.valor))) : undefined)
}

function nivel(t) {
  const grupo = t.ruta.split('.')[0]
  if (!FUNDAMENTOS.has(grupo)) return 'component'
  const v = typeof t.valor === 'object' && t.valor !== null && !Array.isArray(t.valor) ? Object.values(t.valor) : [t.valor]
  return v.some(esAlias) ? 'semantic' : 'primitive'
}

// ---------------------------------------------------------------------------
// 2. tokens.css: una variable por token.
// ---------------------------------------------------------------------------

const variable = (ruta) => `--faro-${ruta.replaceAll('.', '-')}`
const ref = (alias) => `var(${variable(destino(alias))})`

function valorCss(t) {
  const v = t.valor
  if (esAlias(v)) return ref(v)
  switch (tipoDe(t)) {
    case 'color': {
      const alpha = v.alpha !== undefined ? ` / ${v.alpha}` : ''
      if (v.colorSpace === 'oklch') return `oklch(${v.components.join(' ')}${alpha})`
      return `rgb(${v.components.map((x) => Math.round(x * 255)).join(' ')}${alpha})`
    }
    case 'dimension':
      return `${v.value}${v.unit}`
    case 'fontWeight':
      return String(v)
    case 'fontFamily':
      return v.map((f) => (/[\s\d]/.test(f) && !f.startsWith('-') ? `'${f}'` : f)).join(', ')
    case 'shadow': {
      const p = (x) => (esAlias(x) ? ref(x) : x)
      return `${p(v.offsetX)} ${p(v.offsetY)} ${p(v.blur)} ${p(v.spread)} ${p(v.color)}`
    }
    default:
      fallar([`${t.ruta}: no sé convertir el tipo ${tipoDe(t)} a CSS.`])
  }
}

const tituloNivel = { primitive: 'Primitivos', semantic: 'Semánticos', component: 'Componentes' }
let tokensCss = `/* ${AVISO} */\n\n:root {\n`
for (const n of ['primitive', 'semantic', 'component']) {
  tokensCss += `  /* ${tituloNivel[n]} */\n`
  for (const t of todos.filter((x) => nivel(x) === n)) tokensCss += `  ${variable(t.ruta)}: ${valorCss(t)};\n`
  if (n !== 'component') tokensCss += '\n'
}
tokensCss += '}\n'

// ---------------------------------------------------------------------------
// 3. theme.css: semantic y component → clases de Tailwind.
//    Cada clase es la utilidad de Tailwind + el nombre del token.
// ---------------------------------------------------------------------------

/** Nombre del token para la clase: la ruta con guiones, sin «color.» ni «typography.». */
const nombre = (ruta) => ruta.replace(/^(color|typography)\./, '').replaceAll('.', '-')

/** Utilidad principal según la última parte del nombre (padding-x → px…). */
function utilidadEspacio(ruta) {
  const ultima = ruta.split('.').filter((p) => !/^(2xs|xs|sm|md|lg|xl|2xl|3xl|4xl|none)$/.test(p)).at(-1)
  return (
    { 'padding-x': 'px', 'padding-y': 'py', 'padding-top': 'pt', 'padding-icon': 'pl', padding: 'p', gap: 'gap', 'text-gap': 'gap', 'icon-offset': 'left' }[ultima] ?? 'p'
  )
}

function utilidadColor(ruta) {
  const partes = ruta.split('.')
  if (partes.includes('background')) return 'bg'
  if (partes.includes('border')) return partes.at(-1) === 'focus' ? 'outline' : 'border'
  return 'text'
}

// Grupos de estilo de texto: tienen font-size, line-height y font-weight dentro.
const estilos = [...new Set(todos.filter((t) => t.ruta.endsWith('.font-size') && nivel(t) !== 'primitive').map((t) => t.ruta.slice(0, -'.font-size'.length)))]
const enEstilo = (ruta) => estilos.some((e) => ruta.startsWith(`${e}.`))

const lineasTheme = []
const utilidades = []
/** @type {{ruta: string, nivel: string, apunta: string, valor: string, clases: string[]}[]} */
const filas = []

for (const t of todos) {
  const n = nivel(t)
  if (n === 'primitive' || enEstilo(t.ruta)) continue
  const tipo = tipoDe(t)
  const nom = nombre(t.ruta)
  const v = variable(t.ruta)
  let clases = []
  if (tipo === 'color') {
    lineasTheme.push(['color', `--color-${nom}: var(${v});`, `${utilidadColor(t.ruta)}-${nom}`])
    clases = [`${utilidadColor(t.ruta)}-${nom}`]
  } else if (tipo === 'shadow') {
    lineasTheme.push(['shadow', `--shadow-${nom}: var(${v});`, `shadow-${nom}`])
    clases = [`shadow-${nom}`]
  } else if (tipo === 'dimension') {
    const grupo = primitivo(t.ruta).ruta.split('.')[0]
    if (grupo === 'radius') {
      lineasTheme.push(['radius', `--radius-${nom}: var(${v});`, `rounded-${nom}`])
      clases = [`rounded-${nom}`]
    } else if (grupo === 'spacing') {
      const u = utilidadEspacio(t.ruta)
      lineasTheme.push(['spacing', `--spacing-${nom}: var(${v});`, `${u}-${nom}`])
      clases = [`${u}-${nom}`]
    } else if (grupo === 'border-width') {
      // Tailwind no tiene una escala de grosores con nombre: se crean cuatro clases
      // (borde, borde de arriba, contorno y separación del contorno).
      const sufijo = nom.replace(/^border-width-/, 'width-')
      clases = [`border-${sufijo}`, `border-t-${sufijo}`, `outline-${sufijo}`, `outline-offset-${sufijo.replace(/^width-/, '')}`]
      utilidades.push(
        `@utility ${clases[0]} {\n  border-width: var(${v});\n}`,
        `@utility ${clases[1]} {\n  border-top-width: var(${v});\n}`,
        `@utility ${clases[2]} {\n  outline-style: solid;\n  outline-width: var(${v});\n}`,
        `@utility ${clases[3]} {\n  outline-offset: var(${v});\n}`,
      )
    } else fallar([`${t.ruta}: no sé a qué clase de Tailwind convertir una medida de ${grupo}.`])
  } else fallar([`${t.ruta}: no sé a qué clase de Tailwind convertir el tipo ${tipo}.`])
  filas.push({ ruta: t.ruta, nivel: n, apunta: String(t.valor), clases })
}

for (const e of estilos) {
  const nom = nombre(e)
  const n = nivel(porRuta.get(`${e}.font-size`))
  lineasTheme.push([
    'text',
    `--text-${nom}: var(${variable(`${e}.font-size`)});\n  --text-${nom}--line-height: var(${variable(`${e}.line-height`)});\n  --text-${nom}--font-weight: var(${variable(`${e}.font-weight`)});`,
    `text-${nom}`,
  ])
  filas.push({
    ruta: e,
    nivel: n,
    apunta: ['font-size', 'line-height', 'font-weight'].map((p) => porRuta.get(`${e}.${p}`).valor).join(' · '),
    clases: [`text-${nom}`],
  })
}

const ordenGrupos = ['color', 'text', 'spacing', 'radius', 'shadow']
const tituloGrupo = { color: 'Colores', text: 'Estilos de texto', spacing: 'Espacios', radius: 'Radios', shadow: 'Sombras' }
let themeCss = `/* ${AVISO} */\n\n/*\n  Convierte los tokens semantic y de componente en clases de Tailwind.\n  «inline» hace que cada clase use directamente la variable de tokens.css.\n  Al lado de cada línea va la clase principal que crea.\n*/\n@theme inline {\n`
for (const g of ordenGrupos) {
  themeCss += `  /* ${tituloGrupo[g]} */\n`
  // El comentario con la clase va al final de la primera línea (la que apunta al token principal).
  for (const [, linea, clase] of lineasTheme.filter(([x]) => x === g)) themeCss += `  ${linea.replace(';', `; /* ${clase} */`)}\n`
  if (g !== ordenGrupos.at(-1)) themeCss += '\n'
}
themeCss += '}\n\n/* Grosores de borde: Tailwind no tiene una escala con nombre, así que se crean aquí. */\n' + utilidades.join('\n\n') + '\n'

// ---------------------------------------------------------------------------
// 4. Ninguna clase puede llamarse igual que una de Tailwind,
//    y ninguna variable de @theme puede cambiar una escala de Tailwind.
// ---------------------------------------------------------------------------

const todasLasClases = filas.flatMap((f) => f.clases)
const temaTailwind = readFileSync(resolve(raiz, 'node_modules/tailwindcss/theme.css'), 'utf8')
for (const [, linea] of lineasTheme) {
  for (const [, nombreVar] of linea.matchAll(/(--[\w-]+):/g)) {
    if (temaTailwind.includes(`${nombreVar}:`)) errores.push(`${nombreVar} ya existe en Tailwind: cambiaría su escala.`)
  }
}
const soloTailwind = await compile('@import "tailwindcss";', { base: raiz, onDependency() {} })
const css = soloTailwind.build(todasLasClases)
for (const clase of todasLasClases) {
  if (css.includes(`.${clase.replaceAll('.', '\\.')} {`)) errores.push(`La clase ${clase} ya existe en Tailwind.`)
}
const repetidas = todasLasClases.filter((c, i) => todasLasClases.indexOf(c) !== i)
if (repetidas.length) errores.push(`Clases repetidas: ${[...new Set(repetidas)].join(', ')}.`)
if (errores.length) fallar(errores)

// ---------------------------------------------------------------------------
// 5. docs/tokens.md: la tabla token → clase.
// ---------------------------------------------------------------------------

const seccion = (titulo, lista) =>
  `## ${titulo}\n\n| Token | Apunta a | Clase de Tailwind |\n| --- | --- | --- |\n` +
  lista.map((f) => `| \`${f.ruta}\` | \`${f.apunta}\` | ${f.clases.map((c) => `\`${c}\``).join(', ')} |`).join('\n') +
  '\n'

const semanticos = filas.filter((f) => f.nivel === 'semantic')
const componentes = filas.filter((f) => f.nivel === 'component')
const nombresComponentes = [...new Set(componentes.map((f) => f.ruta.split('.')[0]))]
const capital = (s) => s[0].toUpperCase() + s.slice(1)

const md =
  `<!-- ${AVISO} -->\n\n# Tokens y clases de Tailwind\n\n` +
  'Cada token semantic y de componente se convierte en una clase de Tailwind: **la utilidad de Tailwind + el nombre del token**. ' +
  'Por ejemplo, `color.background.brand` es `bg-background-brand`. Los colores sirven con cualquier utilidad de color (`bg-`, `text-`, `border-`, `outline-`…) ' +
  'y los espacios con cualquier utilidad de espacio (`p-`, `px-`, `m-`, `gap-`, `left-`…); la tabla enseña la que se usa normalmente.\n\n' +
  'Los primitivos no tienen clase: solo se usan a través de los semantic.\n\n' +
  seccion('Semánticos', semanticos) +
  nombresComponentes.map((c) => '\n' + seccion(`Componente ${capital(c)}`, componentes.filter((f) => f.ruta.startsWith(`${c}.`)))).join('')

// ---------------------------------------------------------------------------
// 6. Escribir o comprobar.
// ---------------------------------------------------------------------------

const archivos = {
  'src/styles/tokens.css': tokensCss,
  'src/styles/theme.css': themeCss,
  'docs/tokens.md': md,
}

if (check) {
  const desfasados = Object.entries(archivos).filter(([ruta, contenido]) => {
    const f = resolve(raiz, ruta)
    return !existsSync(f) || readFileSync(f, 'utf8') !== contenido
  })
  if (desfasados.length) {
    fallar([...desfasados.map(([r]) => `${r} no está al día.`), 'Ejecuta npm run tokens para regenerarlos.'])
  }
  console.log(`✓ Los archivos de tokens están al día (${todos.length} tokens, ${todasLasClases.length} clases).`)
} else {
  for (const [ruta, contenido] of Object.entries(archivos)) {
    const f = resolve(raiz, ruta)
    mkdirSync(dirname(f), { recursive: true })
    writeFileSync(f, contenido)
    console.log(`✓ ${ruta}`)
  }
  console.log(`${todos.length} tokens, ${todasLasClases.length} clases.`)
}

function fallar(lista) {
  console.error(lista.map((e) => `✗ ${e}`).join('\n'))
  process.exit(1)
}
