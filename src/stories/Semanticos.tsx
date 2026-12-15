// Secciones de los tokens semantic para las páginas de Fundamentos de Storybook (src/stories/fundamentos/).
// No guarda ningún valor: lee tokens/tokens.json, sigue cada alias hasta su primitivo y lo dibuja.
// Los estilos que dependen de un token van en `style`, porque el valor sale del archivo.
import type { CSSProperties, ReactNode } from 'react'
import { IconHeartbeat } from '@tabler/icons-react'
import {
  type Color,
  type Dimension,
  type Shadow,
  type Token,
  aplanar,
  clases,
  contraste,
  cssColor,
  dim,
  px,
  resolver,
  semanticos,
  token,
  tokens,
} from './tokens'

const color = tokens.color as Record<string, unknown>
const fondo = (ruta: string) => resolver<Color>(token(`color.background.${ruta}`).$value)
const sans = resolver<string[]>(token('font-family.sans').$value).join(', ')

function Seccion({ titulo, nota, children }: { titulo: string; nota?: ReactNode; children: ReactNode }) {
  return (
    <section className="mb-12">
      <h3 className="mb-1 text-xl font-semibold text-slate-900">{titulo}</h3>
      {nota && <p className="mb-4 text-sm text-slate-600">{nota}</p>}
      {children}
    </section>
  )
}

function Nombre({ children }: { children: ReactNode }) {
  return <code className="block font-mono text-xs break-all text-slate-900">{children}</code>
}

/** El primitivo al que apunta el token, y su valor. */
function Alias({ valor, extra }: { valor: string; extra?: string }) {
  return (
    <span className="block font-mono text-xs break-all text-slate-500">
      → {valor}
      {extra && <> · {extra}</>}
    </span>
  )
}

/** La clase o clases de Tailwind del token. */
function Clase({ ruta }: { ruta: string }) {
  const lista = clases(ruta)
  if (!lista.length) return null
  return <code className="block font-mono text-xs break-all text-violet-700">{lista.join(' · ')}</code>
}

function Ratio({ valor, minimo }: { valor: number; minimo: number }) {
  const ok = valor >= minimo
  return (
    <span className={`font-mono text-xs ${ok ? 'text-green-700' : 'text-red-700'}`}>
      {valor.toFixed(2).replace('.', ',')}:1 {ok ? '✓' : '✗'}
    </span>
  )
}

/** Fondo con el que se comprueba cada color de texto, icono o borde. */
function fondoDe(nombre: string) {
  const [role, modifier] = nombre.split('.')
  if (modifier === 'inverted') return role === 'neutral' ? 'neutral.inverted' : role
  if (modifier === 'disabled') return 'neutral.disabled'
  return 'neutral'
}

function Fondos() {
  return (
    <Seccion titulo="color.background" nota="Fondos. Encima, el texto que se usa sobre cada uno.">
      <div className="grid grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] gap-3">
        {aplanar(color.background, 'color.background').map(([ruta, t]) => {
          const c = resolver<Color>(t.$value)
          const nombre = ruta.replace('color.background.', '')
          const [role] = nombre.split('.')
          const solido = !nombre.includes('.') || nombre.endsWith('.hover') || nombre.endsWith('.pressed')
          const textoRuta =
            role === 'neutral'
              ? nombre === 'neutral.inverted' || nombre === 'neutral.disabled'
                ? nombre
                : 'neutral'
              : solido
                ? `${role}.inverted`
                : role
          const texto = resolver<Color>(token(`color.text.${textoRuta}`).$value)
          return (
            <div key={ruta} className="overflow-hidden rounded-lg border border-slate-200">
              <div className="flex h-20 flex-col justify-end p-3" style={{ background: cssColor(c), color: cssColor(texto), fontFamily: sans }}>
                <span className="text-sm font-semibold">Aa · color.text.{textoRuta}</span>
              </div>
              <div className="p-2">
                <Nombre>{ruta}</Nombre>
                <Alias valor={t.$value as string} extra={c.hex} />
                <Clase ruta={ruta} />
              </div>
            </div>
          )
        })}
      </div>
    </Seccion>
  )
}

function Primeros({ grupo, titulo, minimo, muestra }: { grupo: 'text' | 'icon'; titulo: string; minimo: number; muestra: (c: string) => ReactNode }) {
  return (
    <Seccion titulo={`color.${grupo}`} nota={`${titulo} Cada uno sobre el fondo con el que se usa, con su contraste (mínimo ${String(minimo).replace('.', ',')}:1; los desactivados no lo necesitan).`}>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-3">
        {aplanar(color[grupo], `color.${grupo}`).map(([ruta, t]) => {
          const c = resolver<Color>(t.$value)
          const nombre = ruta.replace(`color.${grupo}.`, '')
          const bg = fondoDe(nombre)
          return (
            <div key={ruta} className="overflow-hidden rounded-lg border border-slate-200">
              <div className="flex h-16 items-center gap-2 px-3" style={{ background: cssColor(fondo(bg)), color: cssColor(c), fontFamily: sans }}>
                {muestra(cssColor(c))}
              </div>
              <div className="p-2">
                <Nombre>{ruta}</Nombre>
                <Alias valor={t.$value as string} extra={c.hex} />
                <Clase ruta={ruta} />
                <span className="block font-mono text-xs text-slate-500">sobre color.background.{bg}</span>
                {!nombre.endsWith('disabled') && <Ratio valor={contraste(c, fondo(bg))} minimo={minimo} />}
              </div>
            </div>
          )
        })}
      </div>
    </Seccion>
  )
}

function Bordes() {
  const ancho = dim(resolver<Dimension>(token('border-width.default').$value))
  const foco = dim(resolver<Dimension>(token('border-width.focus').$value))
  return (
    <Seccion titulo="color.border" nota="Bordes, sobre color.background.neutral. Los de los controles necesitan un contraste de 3:1; el borde neutro es solo decorativo.">
      <div className="grid grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] gap-3">
        {aplanar(color.border, 'color.border').map(([ruta, t]) => {
          const c = resolver<Color>(t.$value)
          const nombre = ruta.replace('color.border.', '')
          return (
            <div key={ruta} className="flex flex-col gap-2">
              <div
                className="h-14 rounded-lg"
                style={{ background: cssColor(fondo('neutral')), border: `${nombre === 'focus' ? foco : ancho} solid ${cssColor(c)}` }}
              />
              <div>
                <Nombre>{ruta}</Nombre>
                <Alias valor={t.$value as string} extra={c.hex} />
                <Clase ruta={ruta} />
                {nombre !== 'neutral' && <Ratio valor={contraste(c, fondo('neutral'))} minimo={3} />}
              </div>
            </div>
          )
        })}
      </div>
    </Seccion>
  )
}

function Tipografia() {
  const estilos = Object.entries(tokens.typography).filter(([k]) => !k.startsWith('$'))
  return (
    <Seccion titulo="typography" nota="Estilos de texto. Cada uno junta un tamaño, un interlineado fijo y un grosor. La franja de color marca el alto de cada línea.">
      {estilos.map(([k, grupo]) => {
        const g = grupo as Record<string, Token<string>>
        const size = resolver<Dimension>(g['font-size'].$value)
        const lh = resolver<Dimension>(g['line-height'].$value)
        const weight = resolver<number>(g['font-weight'].$value)
        return (
          <div key={k} className="grid grid-cols-[16rem_1fr] items-center gap-6 border-b border-slate-100 py-4">
            <div>
              <Nombre>typography.{k}</Nombre>
              <Clase ruta={`typography.${k}.font-size`} />
              {(['font-size', 'line-height', 'font-weight'] as const).map((p) => (
                <Alias key={p} valor={`${p}: ${g[p].$value}`} />
              ))}
              <span className="block font-mono text-xs text-slate-500">
                {px(size)}px / {px(lh)}px / {weight}
              </span>
            </div>
            <p
              className="max-w-xl text-slate-900"
              style={{
                fontFamily: sans,
                fontSize: dim(size),
                lineHeight: dim(lh),
                fontWeight: weight,
                backgroundImage: `repeating-linear-gradient(to bottom, var(--color-violet-50) 0 ${dim(lh)}, transparent ${dim(lh)} calc(2 * ${dim(lh)}))`,
              }}
            >
              {k === 'display' ? '8 de 10 revisiones' : 'Tu próxima cita es el martes a las 10:30 con la doctora García'}
            </p>
          </div>
        )
      })}
    </Seccion>
  )
}

function Fila({ nombre, valor, extra, children }: { nombre: string; valor: string; extra: string; children?: ReactNode }) {
  return (
    <div className="grid grid-cols-[16rem_1fr] items-center gap-6 border-b border-slate-100 py-2">
      <div>
        <Nombre>{nombre}</Nombre>
        <Alias valor={valor} extra={extra} />
        <Clase ruta={nombre} />
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  )
}

function Espacios() {
  return (
    <Seccion titulo="space" nota="Espacios por tallas.">
      {semanticos(tokens.space).map(([k, t]) => {
        const v = resolver<Dimension>(t.$value)
        return (
          <Fila key={k} nombre={`space.${k}`} valor={t.$value} extra={`${px(v)}px`}>
            <div className="h-4 rounded-sm bg-violet-500" style={{ width: dim(v) }} />
          </Fila>
        )
      })}
    </Seccion>
  )
}

function Caja({ nombre, valor, extra, style }: { nombre: string; valor: string; extra: string; style: CSSProperties }) {
  return (
    <div className="flex w-36 flex-col gap-2">
      <div className="h-20 w-full" style={style} />
      <div>
        <Nombre>{nombre}</Nombre>
        <Alias valor={valor} extra={extra} />
        <Clase ruta={nombre} />
      </div>
    </div>
  )
}

function Radios() {
  return (
    <Seccion titulo="radius" nota="Radios por tallas.">
      <div className="flex flex-wrap gap-6">
        {semanticos(tokens.radius).map(([k, t]) => {
          const v = resolver<Dimension>(t.$value)
          return (
            <Caja
              key={k}
              nombre={`radius.${k}`}
              valor={t.$value}
              extra={dim(v)}
              style={{ borderRadius: dim(v), background: 'var(--color-violet-100)', border: '2px solid var(--color-violet-500)' }}
            />
          )
        })}
      </div>
    </Seccion>
  )
}

function Grosores() {
  return (
    <Seccion titulo="border-width" nota="Grosores de borde.">
      <div className="flex flex-wrap gap-6">
        {semanticos(tokens['border-width']).map(([k, t]) => {
          const v = resolver<Dimension>(t.$value)
          return (
            <Caja
              key={k}
              nombre={`border-width.${k}`}
              valor={t.$value}
              extra={dim(v)}
              style={{ borderRadius: '0.5rem', background: 'white', border: `${dim(v)} solid ${cssColor(resolver<Color>(token(k === 'focus' ? 'color.border.focus' : 'color.border.neutral.strong').$value))}` }}
            />
          )
        })}
      </div>
    </Seccion>
  )
}

function Elevaciones() {
  return (
    <Seccion titulo="elevation" nota="Sombras montadas con las piezas de shadow: desplazamiento horizontal y vertical, desenfoque, extensión y color.">
      <div className="flex flex-wrap gap-10 rounded-lg p-6" style={{ background: cssColor(fondo('neutral')) }}>
        {Object.entries(tokens.elevation)
          .filter(([k]) => !k.startsWith('$'))
          .map(([k, t]) => {
            const v = (t as Token<Shadow>).$value
            const d = (a: string) => dim(resolver<Dimension>(a))
            const sombra = `${d(v.offsetX)} ${d(v.offsetY)} ${d(v.blur)} ${d(v.spread)} ${cssColor(resolver<Color>(v.color))}`
            return (
              <div key={k} className="flex w-52 flex-col gap-3">
                <div className="h-24 rounded-xl bg-white" style={{ boxShadow: sombra }} />
                <div>
                  <Nombre>elevation.{k}</Nombre>
                  <Clase ruta={`elevation.${k}`} />
                  {(['offsetX', 'offsetY', 'blur', 'spread', 'color'] as const).map((p) => (
                    <Alias key={p} valor={`${p}: ${v[p]}`} />
                  ))}
                  <span className="block font-mono text-xs text-slate-500">{sombra}</span>
                </div>
              </div>
            )
          })}
      </div>
    </Seccion>
  )
}

function Textos() {
  return <Primeros grupo="text" titulo="Textos." minimo={4.5} muestra={() => <span className="text-base font-semibold">Tu próxima cita</span>} />
}

function Iconos() {
  return <Primeros grupo="icon" titulo="Iconos." minimo={3} muestra={(c) => <IconHeartbeat size={24} color={c} aria-hidden="true" />} />
}

export {
  Fondos,
  Textos,
  Iconos,
  Bordes as BordesColor,
  Tipografia as TipografiaSemantica,
  Espacios,
  Radios as RadiosSemanticos,
  Grosores,
  Elevaciones,
}
