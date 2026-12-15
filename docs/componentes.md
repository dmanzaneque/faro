# Estado de los componentes

| Componente | Storybook | Solo tokens |
| --- | --- | --- |
| Badge | ✅ | ✅ |
| Button | ✅ | ✅ |
| Card | ✅ | ✅ |
| Input | ✅ | ✅ |

**Solo tokens** quiere decir que los colores, los textos, los espacios, los radios, los bordes y las sombras del componente salen de sus tokens de componente (`docs/tokens.md`), sin colores de la paleta de Tailwind ni sus escalas (`bg-blue-600`, `text-sm`, `p-4`, `rounded-lg`…). Queda una cosa que todavía no es token porque ese token no existe aún: el tamaño de los iconos (`size={16}`).
