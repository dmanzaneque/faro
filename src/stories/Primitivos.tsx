// Secciones de los tokens primitivos para las páginas de Fundamentos de Storybook (src/stories/fundamentos/).
// No guarda ningún valor: lee tokens/tokens.json y lo dibuja.
// Los estilos que dependen de un token van en `style`, porque el valor sale del archivo.
import type { CSSProperties, ReactNode } from 'react'
import {
  type Color,
  type Dimension,
  type Token,
  cssColor,
  dim,
  esAlias,
  entries as todos,
  primitivos as entries,
  px,
  textoSobre as textoColor,
  tokens,
} from './tokens'

/** Las paletas de color: los grupos de color cuyos tokens son valores, no alias. */
const paletas = todos<unknown>(tokens.color)
  .map(([k]) => k)
  .filter((k) => entries(tokens.color[k]).length > 0 && !esAlias(Object.values(tokens.color[k] as object)[0]))

const sans = (entries<string[]>(tokens['font-family']).find(([k]) => k === 'sans')?.[1].$value ?? []).join(', ')

function Seccion({ titulo, nota, children }: { titulo: string; nota?: string; children: ReactNode }) {
  return (
    <section className="mb-12">
      <h3 className="mb-1 text-xl font-semibold text-slate-900">{titulo}</h3>
      {nota && <p className="mb-4 text-sm text-slate-600">{nota}</p>}
      {children}
    </section>
  )
}

function Nombre({ children }: { children: ReactNode }) {
  return <code className="font-mono text-xs text-slate-900">{children}</code>
}

function Valor({ children }: { children: ReactNode }) {
  return <span className="font-mono text-xs text-slate-500">{children}</span>
}

function Colores() {
  return (
    <Seccion titulo="Color" nota="Gris slate, rojo, naranja y verde copiados de Tailwind; faro es la escala de la marca, construida a partir de #7C3AED (paso 600).">
      {paletas.map((paleta) => (
        <div key={paleta} className="mb-6">
          <h4 className="mb-2 text-sm font-semibold text-slate-700">color.{paleta}</h4>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-2">
            {entries<Color>(tokens.color[paleta]).map(([paso, t]) => (
              <div key={paso} className="overflow-hidden rounded-lg border border-slate-200">
                <div
                  className="flex h-16 items-end p-2 text-xs font-semibold"
                  style={{ background: cssColor(t.$value), color: textoColor(t.$value) }}
                >
                  {paso}
                </div>
                <div className="flex flex-col gap-0.5 p-2">
                  <Nombre>
                    color.{paleta}.{paso}
                  </Nombre>
                  <Valor>{t.$value.hex}</Valor>
                  <Valor>{cssColor(t.$value)}</Valor>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </Seccion>
  )
}

function Fila({ nombre, valor, children }: { nombre: string; valor: string; children?: ReactNode }) {
  return (
    <div className="grid grid-cols-[10rem_8rem_1fr] items-center gap-4 border-b border-slate-100 py-2">
      <Nombre>{nombre}</Nombre>
      <Valor>{valor}</Valor>
      <div className="min-w-0">{children}</div>
    </div>
  )
}

function Espaciado() {
  return (
    <Seccion titulo="Espaciado" nota="100 son 4px.">
      {entries<Dimension>(tokens.spacing).map(([k, t]) => (
        <Fila key={k} nombre={`spacing.${k}`} valor={`${dim(t.$value)} · ${px(t.$value)}px`}>
          <div className="h-4 rounded-sm bg-violet-500" style={{ width: dim(t.$value) }} />
        </Fila>
      ))}
    </Seccion>
  )
}

function Radios() {
  return (
    <Seccion titulo="Radio" nota="Misma escala que spacing: 100 son 4px.">
      <div className="flex flex-wrap gap-6">
        {entries<Dimension>(tokens.radius).map(([k, t]) => (
          <div key={k} className="flex flex-col items-center gap-1">
            <div
              className="size-20 border-2 border-violet-500 bg-violet-100"
              style={{ borderRadius: dim(t.$value) }}
            />
            <Nombre>radius.{k}</Nombre>
            <Valor>{dim(t.$value)}</Valor>
          </div>
        ))}
      </div>
    </Seccion>
  )
}

function Tipografia() {
  return (
    <>
      <Seccion titulo="Familia tipográfica">
        {entries<string[]>(tokens['font-family']).map(([k, t]) => (
          <Fila key={k} nombre={`font-family.${k}`} valor={t.$value[0]}>
            <span className="text-2xl text-slate-900" style={{ fontFamily: t.$value.join(', ') }}>
              faro salud · 0123456789
            </span>
          </Fila>
        ))}
      </Seccion>
      <Seccion titulo="Tamaño de letra">
        {entries<Dimension>(tokens['font-size']).map(([k, t]) => (
          <Fila key={k} nombre={`font-size.${k}`} valor={`${dim(t.$value)} · ${px(t.$value)}px`}>
            <span
              className="block truncate leading-tight text-slate-900"
              style={{ fontSize: dim(t.$value), fontFamily: sans }}
            >
              Tu próxima cita
            </span>
          </Fila>
        ))}
      </Seccion>
      <Seccion titulo="Peso de letra">
        {entries<number>(tokens['font-weight']).map(([k, t]) => (
          <Fila key={k} nombre={`font-weight.${k}`} valor={String(t.$value)}>
            <span className="text-xl text-slate-900" style={{ fontWeight: t.$value, fontFamily: sans }}>
              Tu próxima cita
            </span>
          </Fila>
        ))}
      </Seccion>
      <Seccion titulo="Interlineado" nota="Medidas fijas, con la misma escala que spacing: 100 son 4px. Cada línea de texto ocupa la franja de color.">
        {entries<Dimension>(tokens['line-height']).map(([k, t]) => (
          <Fila key={k} nombre={`line-height.${k}`} valor={`${dim(t.$value)} · ${px(t.$value)}px`}>
            <p
              className="max-w-md text-base text-slate-900"
              style={{
                lineHeight: dim(t.$value),
                fontFamily: sans,
                backgroundImage: `repeating-linear-gradient(to bottom, var(--color-violet-100) 0 ${dim(t.$value)}, transparent ${dim(t.$value)} calc(2 * ${dim(t.$value)}))`,
              }}
            >
              Recuerda tomar la medicación después del desayuno y apuntar cómo te sientes.
            </p>
          </Fila>
        ))}
      </Seccion>
    </>
  )
}

function Bordes() {
  return (
    <Seccion titulo="Grosor de borde" nota="1 es 1px.">
      <div className="flex flex-wrap gap-6">
        {entries<Dimension>(tokens['border-width']).map(([k, t]) => (
          <div key={k} className="flex flex-col items-center gap-1">
            <div
              className="size-20 rounded-lg border-solid border-slate-900 bg-white"
              style={{ borderWidth: dim(t.$value) }}
            />
            <Nombre>border-width.{k}</Nombre>
            <Valor>{dim(t.$value)}</Valor>
          </div>
        ))}
      </div>
    </Seccion>
  )
}

const shadow = tokens.shadow as Record<string, unknown>

function MuestraSombra({ nombre, valor, style }: { nombre: string; valor: string; style: CSSProperties }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="mb-2 size-20 rounded-lg bg-white" style={style} />
      <Nombre>{nombre}</Nombre>
      <Valor>{valor}</Valor>
    </div>
  )
}

function Sombras() {
  const offsets = entries<Dimension>(shadow.offset)
  const blurs = entries<Dimension>(shadow.blur)
  const colores = entries<Color>(shadow.color)
  const medio = (lista: [string, Token<Dimension>][]) => dim(lista[Math.floor(lista.length / 2)][1].$value)
  const colorMedio = cssColor(colores[colores.length - 1][1].$value)
  return (
    <Seccion titulo="Sombra" nota="Solo hay piezas sueltas: desplazamiento, desenfoque y color. Cada muestra cambia una pieza y deja las otras en un valor medio.">
      <h4 className="mb-3 text-sm font-semibold text-slate-700">shadow.offset (desplazamiento hacia abajo)</h4>
      <div className="mb-8 flex flex-wrap gap-6">
        {offsets.map(([k, t]) => (
          <MuestraSombra key={k} nombre={`shadow.offset.${k}`} valor={dim(t.$value)} style={{ boxShadow: `0 ${dim(t.$value)} ${medio(blurs)} ${colorMedio}` }} />
        ))}
      </div>
      <h4 className="mb-3 text-sm font-semibold text-slate-700">shadow.blur (desenfoque)</h4>
      <div className="mb-8 flex flex-wrap gap-6">
        {blurs.map(([k, t]) => (
          <MuestraSombra key={k} nombre={`shadow.blur.${k}`} valor={dim(t.$value)} style={{ boxShadow: `0 ${medio(offsets)} ${dim(t.$value)} ${colorMedio}` }} />
        ))}
      </div>
      <h4 className="mb-3 text-sm font-semibold text-slate-700">shadow.color (negro con transparencia)</h4>
      <div className="flex flex-wrap gap-6">
        {colores.map(([k, t]) => (
          <MuestraSombra key={k} nombre={`shadow.color.${k}`} valor={cssColor(t.$value)} style={{ boxShadow: `0 ${medio(offsets)} ${medio(blurs)} ${cssColor(t.$value)}` }} />
        ))}
      </div>
    </Seccion>
  )
}

function Breakpoints() {
  const lista = entries<Dimension>(tokens.breakpoint)
  const max = Math.max(...lista.map(([, t]) => px(t.$value)))
  return (
    <Seccion titulo="Breakpoint" nota="Anchos de pantalla a partir de los que cambia el diseño. Las barras están a escala entre sí.">
      {lista.map(([k, t]) => (
        <Fila key={k} nombre={`breakpoint.${k}`} valor={dim(t.$value)}>
          <div className="h-4 rounded-sm bg-slate-400" style={{ width: `${(px(t.$value) / max) * 100}%` }} />
        </Fila>
      ))}
    </Seccion>
  )
}

export {
  Colores as ColoresPrimitivos,
  Espaciado as EspaciadoPrimitivo,
  Radios as RadiosPrimitivos,
  Tipografia as TipografiaPrimitiva,
  Bordes as BordesPrimitivos,
  Sombras as SombrasPrimitivas,
  Breakpoints,
}
