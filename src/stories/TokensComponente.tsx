// Página de Storybook «Fundamentos/Tokens de componente».
// No guarda ningún valor: lee tokens/tokens.json y enseña los tokens de cada componente,
// el semantic al que apuntan, su valor final y su clase de Tailwind.
import type { ReactNode } from 'react'
import {
  type Color,
  type Dimension,
  type Shadow,
  aplanar,
  clases,
  cssColor,
  dim,
  esAlias,
  px,
  resolver,
  token,
  tokens,
} from './tokens'

const FUNDAMENTOS = new Set([
  'color', 'spacing', 'radius', 'border-width', 'font-family', 'font-size', 'font-weight',
  'line-height', 'shadow', 'breakpoint', 'space', 'typography', 'elevation',
])

/** Los componentes: los grupos de primer nivel que no son fundamentos. */
const componentes = Object.keys(tokens).filter((k) => !k.startsWith('$') && !FUNDAMENTOS.has(k))

const sans = resolver<string[]>(token('font-family.sans').$value).join(', ')

const esColor = (v: unknown): v is Color => typeof v === 'object' && v !== null && 'colorSpace' in v
const esMedida = (v: unknown): v is Dimension => typeof v === 'object' && v !== null && 'unit' in v
const esSombra = (v: unknown): v is Shadow => typeof v === 'object' && v !== null && 'offsetY' in v

function Muestra({ ruta, valor }: { ruta: string; valor: unknown }) {
  if (ruta.endsWith('.font-size')) {
    const base = ruta.slice(0, -'.font-size'.length)
    return (
      <span
        className="text-slate-900"
        style={{
          fontFamily: sans,
          fontSize: dim(resolver<Dimension>(token(`${base}.font-size`).$value)),
          lineHeight: dim(resolver<Dimension>(token(`${base}.line-height`).$value)),
          fontWeight: resolver<number>(token(`${base}.font-weight`).$value),
        }}
      >
        Tu próxima cita
      </span>
    )
  }
  const v = resolver<unknown>(valor)
  if (esColor(v)) return <span className="block size-8 rounded-md border border-slate-200" style={{ background: cssColor(v) }} />
  if (esSombra(v)) {
    const d = (a: string) => dim(resolver<Dimension>(a))
    return <span className="block h-8 w-16 rounded-md bg-white" style={{ boxShadow: `${d(v.offsetX)} ${d(v.offsetY)} ${d(v.blur)} ${d(v.spread)} ${cssColor(resolver<Color>(v.color))}` }} />
  }
  if (esMedida(v)) {
    if (ruta.includes('radius')) return <span className="block size-8 border-2 border-violet-500 bg-violet-100" style={{ borderRadius: dim(v) }} />
    return <span className="block h-3 rounded-sm bg-violet-500" style={{ width: dim(v) }} />
  }
  return null
}

function valorFinal(ruta: string, valor: unknown) {
  if (ruta.endsWith('.font-size')) {
    const base = ruta.slice(0, -'.font-size'.length)
    const p = (x: string) => resolver<unknown>(token(`${base}.${x}`).$value)
    return `${px(p('font-size') as Dimension)}px / ${px(p('line-height') as Dimension)}px / ${p('font-weight')}`
  }
  const v = resolver<unknown>(valor)
  if (esColor(v)) return v.hex ?? cssColor(v)
  if (esMedida(v)) return `${px(v)}px`
  if (esSombra(v)) return 'sombra'
  return String(v)
}

function Celda({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <td className={`border-b border-slate-100 py-2 pr-4 align-middle ${className}`}>{children}</td>
}

function Tabla({ componente }: { componente: string }) {
  // Los estilos de texto se enseñan en una sola fila (la de font-size).
  const filas = aplanar(tokens[componente], componente).filter(
    ([ruta]) => !ruta.endsWith('.line-height') && !ruta.endsWith('.font-weight'),
  )
  return (
    <table className="w-full border-collapse text-left">
      <thead>
        <tr className="font-mono text-xs text-slate-500">
          <th className="py-2 pr-4 font-normal">Token</th>
          <th className="py-2 pr-4 font-normal">Apunta a</th>
          <th className="py-2 pr-4 font-normal">Valor</th>
          <th className="py-2 pr-4 font-normal">Muestra</th>
          <th className="py-2 pr-4 font-normal">Clase de Tailwind</th>
        </tr>
      </thead>
      <tbody>
        {filas.map(([ruta, t]) => {
          const estilo = ruta.endsWith('.font-size')
          const nombre = estilo ? ruta.slice(0, -'.font-size'.length) : ruta
          const apunta = estilo
            ? String(t.$value).replace(/\.font-size\}$/, '}')
            : esAlias(t.$value)
              ? t.$value
              : '—'
          return (
            <tr key={ruta}>
              <Celda>
                <code className="font-mono text-xs text-slate-900">{nombre}</code>
                {t.$description && <span className="block text-xs text-slate-500">{t.$description}</span>}
              </Celda>
              <Celda>
                <code className="font-mono text-xs text-slate-500">{apunta}</code>
              </Celda>
              <Celda>
                <code className="font-mono text-xs whitespace-nowrap text-slate-500">{valorFinal(ruta, t.$value)}</code>
              </Celda>
              <Celda>
                <Muestra ruta={ruta} valor={t.$value} />
              </Celda>
              <Celda>
                <code className="font-mono text-xs text-violet-700">{clases(ruta).join(' · ') || '—'}</code>
              </Celda>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

export function TokensComponente() {
  return (
    <div className="text-slate-900">
      {componentes.map((c) => (
        <section key={c} className="mb-12">
          <h3 className="mb-1 text-xl font-semibold">{c[0].toUpperCase() + c.slice(1)}</h3>
          <p className="mb-4 text-sm text-slate-600">{(tokens[c] as { $description?: string }).$description}</p>
          <Tabla componente={c} />
        </section>
      ))}
    </div>
  )
}
