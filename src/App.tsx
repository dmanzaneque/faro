import { useSyncExternalStore } from 'react'
import type { ComponentType } from 'react'
import TailwindPage from './pages/Tailwind'

/*
  Índice de la app: un menú arriba y, debajo, la página o pantalla elegida.

  Cada archivo de src/screens/ aparece solo en el menú, con su propia dirección:
  src/screens/antes.tsx  →  http://localhost:3000/#/antes
  Para añadir una pantalla nueva basta con crear el archivo; no hay que tocar este.
*/

type Route = {
  path: string
  label: string
  Component: ComponentType
}

const screenModules = import.meta.glob<{ default: ComponentType; title?: string }>(
  './screens/*.tsx',
  { eager: true },
)

const screens: Route[] = Object.entries(screenModules)
  .map(([file, module]) => {
    const name = file.replace('./screens/', '').replace('.tsx', '')
    return { path: name, label: module.title ?? name, Component: module.default }
  })
  .sort((a, b) => a.path.localeCompare(b.path))

const tailwindRoute: Route = { path: 'tailwind', label: 'Tailwind', Component: TailwindPage }
const routes: Route[] = [tailwindRoute, ...screens]

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

/** Devuelve la parte de la dirección que va detrás de «#/», por ejemplo «antes». */
function useHashPath() {
  return useSyncExternalStore(subscribe, () => window.location.hash.replace(/^#\/?/, ''))
}

function NotFound({ path }: { path: string }) {
  return (
    <div className="mx-auto max-w-xl p-8 text-gray-700">
      <h1 className="text-2xl font-semibold text-gray-900">Página no encontrada</h1>
      <p className="mt-2">
        No hay ninguna pantalla en <code>#/{path}</code>. Elige una en el menú de arriba.
      </p>
    </div>
  )
}

function App() {
  const path = useHashPath()
  // Sin dirección (http://localhost:3000/) se abre la página Tailwind.
  const current = path === '' ? tailwindRoute : routes.find((route) => route.path === path)

  return (
    <div className="flex h-dvh flex-col bg-white text-gray-900">
      <nav aria-label="Pantallas" className="shrink-0 border-b border-gray-200 bg-white">
        <ul className="flex flex-wrap items-center gap-1 px-4 py-2">
          <li className="mr-3 text-sm font-semibold">faro</li>
          {routes.map((route) => {
            const active = route === current
            return (
              <li key={route.path}>
                <a
                  href={`#/${route.path}`}
                  aria-current={active ? 'page' : undefined}
                  className={[
                    'inline-flex rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600',
                    active ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100',
                  ].join(' ')}
                >
                  {route.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
      <main className="min-h-0 flex-1 overflow-y-auto">
        {current ? <current.Component /> : <NotFound path={path} />}
      </main>
    </div>
  )
}

export default App
