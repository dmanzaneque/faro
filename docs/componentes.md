# Estado de los componentes

| Componente | Storybook | Solo tokens |
| --- | --- | --- |
| Badge | ✅ | ✅ |
| Button | ✅ | ✅ |
| Card | ✅ | ✅ |
| Input | ✅ | ✅ |

**Solo tokens** quiere decir que los colores, los textos, los espacios, los radios, los bordes y las sombras del componente salen de sus tokens de componente (`docs/tokens.md`), sin colores de la paleta de Tailwind ni sus escalas (`bg-blue-600`, `text-sm`, `p-4`, `rounded-lg`…). Quedan dos cosas que todavía no son tokens porque esos tokens no existen aún: el tamaño de los iconos (`size={16}`) y el grosor de la línea de separación del pie de Card (`border-t`, 1px).
