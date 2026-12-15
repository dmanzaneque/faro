import type { Preview } from '@storybook/react-vite'
import '../src/index.css'

const preview: Preview = {
  parameters: {
    // Orden del menú lateral: Status, después los fundamentos (de lo general a lo
    // concreto) y al final los componentes.
    options: {
      storySort: {
        order: [
          'Status',
          'Fundamentos',
          [
            'Cómo funcionan los tokens',
            'Semánticos',
            'Colores',
            'Tipografía',
            'Espaciado',
            'Radios',
            'Bordes',
            'Sombras',
            'Breakpoints',
            'Tokens de componente',
            'Clases de Tailwind',
          ],
          'Componentes',
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
