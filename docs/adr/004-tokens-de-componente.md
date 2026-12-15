# ADR-004 · Tokens de componente: nombre por rol, iconos y grosores

| | |
| --- | --- |
| **Estado** | Aceptado |
| **Fecha** | 15 de diciembre de 2026 |
| **Autora** | [@dmanzaneque](https://github.com/dmanzaneque) |
| **Matiza** | [ADR-003 · Tokens en el código](003-tokens-en-codigo.md): sustituye su punto 3 y cambia los puntos 2, 4 y 6 |

## Estado

**Aceptado.** Cambia cómo se nombran y qué cubren los tokens de componente, para que sigan las mismas reglas que los tokens semánticos.

## Contexto

Al revisar la capa de tokens con la clase «Semánticos» del curso, salieron cinco diferencias con lo que habíamos hecho:

1. **Los tokens de componente seguían el nombre de la variante** (`button.background.primary`), como decidió ADR-003. La clase pide que usen **la misma fórmula que los semánticos**, con el componente delante (`button.background.brand`).
2. **No había tokens de color de icono por componente.** Los iconos cogían el color del texto.
3. **Los componentes usaban grosores de borde semánticos** (`border-width-default`, `outline-width-focus`) y, en el pie de Card, el `border-t` de Tailwind. Faltaban grosores propios de cada componente.
4. **No había una página que reuniera todos los semánticos** con los tokens de componente. ADR-003 la había repartido en una página por tipo.
5. **El manual trataba `focus` como un rol**, cuando es un estado (cómo reacciona el elemento, igual que `hover`).

## Decisión

### 1. Los tokens de componente usan la fórmula de los semánticos

```
[component].[element].[role].[modifier].[state]
```

El nombre dice **qué significa** el color, no qué variante lo usa. Así el token se lee igual que el semántico al que apunta:

| Antes (ADR-003) | Ahora | Apunta a |
| --- | --- | --- |
| `button.background.primary` | `button.background.brand` | `color.background.brand` |
| `button.text.primary` | `button.text.brand.inverted` | `color.text.brand.inverted` |
| `button.background.ghost.hover` | `button.background.brand.subtle.hover` | `color.background.brand.subtle.hover` |
| `button.background.disabled` | `button.background.neutral.disabled` | `color.background.neutral.disabled` |
| `input.text.placeholder` | `input.text.neutral.subtle` | `color.text.neutral.subtle` |
| `badge.background.danger` | `badge.background.error.subtle` | `color.background.error.subtle` |
| `card.icon.background` | `card.background.brand.subtle` | `color.background.brand.subtle` |

La prop `variant` de los componentes no cambia: el botón sigue siendo `variant="primary"`, y por dentro usa los tokens `brand`.

Las medidas siguen terminando en la talla (`button.padding-x.sm`). Las partes de un componente van detrás del nombre del componente (`card.icon-box.radius`, `card.footer.gap`).

### 2. Cada componente tiene tokens de color de icono

`button.icon.*`, `input.icon.*`, `card.icon.*` y `badge.icon.*` apuntan a `color.icon.*`. Hoy valen lo mismo que el texto, pero así el icono se puede cambiar sin tocar el texto.

### 3. Cada componente tiene sus grosores de borde

`button.border-width.default` y `.focus`, `input.border-width.default` y `.focus`, `card.border-width.default` y `badge.border-width.focus`. Los componentes ya no usan los grosores semánticos directamente.

Cada token de grosor crea ahora **cuatro clases**: `border-…`, `border-t-…` (solo el borde de arriba), `outline-…` y `outline-offset-…`. Con `border-t-…`, la línea del pie de Card usa su token y deja de depender de Tailwind.

### 4. Vuelve la página Fundamentos/Semánticos

Además de una página por tipo de token (ADR-003, punto 5), **Fundamentos/Semánticos** (`src/stories/Semanticos.mdx`) reúne todos los semánticos y, debajo, los tokens de cada componente con su clase de Tailwind.

### 5. `focus` es un estado

En el manual (`tokens/README.md`), `focus` pasa de la lista de roles a la de estados. `color.border.focus` es la única excepción a la fórmula: no lleva rol, porque el contorno del foco es igual en todos los elementos.

## Consecuencias

### Lo que ganamos

- **Una sola regla para nombrar colores**, en los semánticos y en los componentes.
- **Ningún valor de diseño en los componentes viene de Tailwind ni de los semánticos directamente**: todo sale de sus tokens de componente. Solo falta el tamaño de los iconos.

### Lo que nos cuesta

- **Todas las clases de color de los componentes cambian de nombre** (`bg-button-background-primary` pasa a `bg-button-background-brand`). Cualquier pantalla que las usara tendría que cambiarlas; hoy ninguna lo hace.
- **La clase ya no se lee igual que la prop**: `variant="primary"` usa `bg-button-background-brand`. La tabla de arriba y la página Tokens de componente lo explican.
- **Más tokens**: pasamos de 335 a 349 tokens en total.

Los componentes **no cambian de aspecto**: cada token nuevo apunta al mismo semántico que el antiguo.
