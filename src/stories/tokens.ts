// Utilidades compartidas por las páginas de Fundamentos de Storybook.
// Leen tokens/tokens.json tal cual: no guardan ningún valor.
import raw from '../../tokens/tokens.json?raw'
import theme from '../styles/theme.css?raw'

export type Dimension = { value: number; unit: string }
export type Color = { colorSpace: string; components: number[]; alpha?: number; hex?: string }
export type Shadow = { color: string; offsetX: string; offsetY: string; blur: string; spread: string }
export type Token<V = unknown> = { $value: V; $description?: string; $type?: string }

export const tokens = JSON.parse(raw) as Record<string, Record<string, unknown>>

const esNumero = (k: string) => /^\d+$/.test(k)

/** ¿El valor es un alias del tipo {ruta.del.token}? */
export function esAlias(v: unknown): v is string {
  return typeof v === 'string' && v.startsWith('{') && v.endsWith('}')
}

/**
 * Los tokens de un grupo, sin las claves que empiezan por $ ($type, $description).
 * Los nombres numéricos se ordenan de menor a mayor («050» va entre «0» y «100»),
 * porque el navegador cambia su orden al leer el archivo.
 */
export function entries<V>(group: unknown): [string, Token<V>][] {
  return Object.entries(group as Record<string, Token<V>>)
    .filter(([k]) => !k.startsWith('$'))
    .sort(([a], [b]) => (esNumero(a) && esNumero(b) ? Number(a) - Number(b) : esNumero(b) ? 1 : esNumero(a) ? -1 : 0))
}

/** Solo los primitivos de un grupo: los que tienen un valor y no un alias. */
export function primitivos<V>(group: unknown): [string, Token<V>][] {
  return entries<V>(group).filter(([, t]) => '$value' in t && !esAlias(t.$value))
}

/** Solo los semantic de un grupo: los que son un alias. */
export function semanticos(group: unknown): [string, Token<string>][] {
  return entries<string>(group).filter(([, t]) => esAlias(t.$value))
}

/** Busca un token por su ruta. Si la ruta es un grupo, devuelve su $root. */
export function token<V = unknown>(ruta: string): Token<V> {
  let nodo: unknown = tokens
  for (const parte of ruta.split('.')) nodo = (nodo as Record<string, unknown>)[parte]
  const n = nodo as Record<string, unknown>
  return ('$value' in n ? n : n.$root) as Token<V>
}

/** Sigue los alias hasta llegar al valor del primitivo. */
export function resolver<V>(valor: unknown): V {
  return (esAlias(valor) ? resolver(token(valor.slice(1, -1)).$value) : valor) as V
}

/** Todos los tokens que cuelgan de un grupo, con su ruta completa (incluye los $root). */
export function aplanar(grupo: unknown, ruta: string): [string, Token][] {
  const g = grupo as Record<string, unknown>
  if ('$value' in g) return [[ruta, g as Token]]
  return Object.entries(g).flatMap(([k, v]) =>
    k === '$root' ? [[ruta, v as Token] as [string, Token]] : k.startsWith('$') ? [] : aplanar(v, `${ruta}.${k}`),
  )
}

export function dim(v: Dimension) {
  return `${v.value}${v.unit}`
}

export function px(v: Dimension) {
  return v.unit === 'rem' ? v.value * 16 : v.value
}

export function cssColor(c: Color) {
  const alpha = c.alpha !== undefined ? ` / ${c.alpha}` : ''
  if (c.colorSpace === 'oklch') {
    const [l, ch, h] = c.components
    return `oklch(${l} ${ch} ${h}${alpha})`
  }
  const [r, g, b] = c.components.map((x) => Math.round(x * 255))
  return `rgb(${r} ${g} ${b}${alpha})`
}

function luminancia(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const x = parseInt(hex.slice(i, i + 2), 16) / 255
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Contraste WCAG entre dos colores, por ejemplo 4.5 para 4,5:1. */
export function contraste(a: Color, b: Color) {
  const [x, y] = [luminancia(a.hex ?? '#000000'), luminancia(b.hex ?? '#000000')].sort((p, q) => p - q)
  return (y + 0.05) / (x + 0.05)
}

export function textoSobre(c: Color) {
  return c.colorSpace === 'oklch' && c.components[0] < 0.65 ? 'white' : 'black'
}

// Clases de Tailwind de cada token, leídas de src/styles/theme.css (el archivo que
// genera npm run tokens). Así la página enseña exactamente las clases que existen.

const clasesPorVariable = new Map<string, string[]>()
const anadir = (variable: string, clase: string) =>
  clasesPorVariable.set(variable, [...(clasesPorVariable.get(variable) ?? []), clase])
for (const [, variable, clase] of theme.matchAll(/: var\((--faro-[\w-]+)\); \/\* ([\w-]+) \*\//g)) anadir(variable, clase)
for (const [, clase, variable] of theme.matchAll(/@utility ([\w-]+) \{[^}]*var\((--faro-[\w-]+)\)/g)) anadir(variable, clase)

/** Las clases de Tailwind de un token, por su ruta (por ejemplo, color.background.brand). */
export function clases(ruta: string): string[] {
  return clasesPorVariable.get(`--faro-${ruta.replaceAll('.', '-')}`) ?? []
}
