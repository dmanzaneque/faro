# Cómo se construye un token en faro

Este es el manual para crear y nombrar tokens en faro. Cualquier token nuevo sigue estas reglas, sin excepciones.

Un **token** es una decisión de diseño con nombre propio. En vez de escribir `#2563eb` o `16px` en un componente, escribimos el nombre del token (por ejemplo `color.background.brand` o `space.md`). Si un día cambia el valor, se cambia en un solo sitio y llega a todas partes.

Todos los tokens viven en `tokens/tokens.json`.

## 1. Los tres niveles

Los tokens se ordenan en tres niveles, de abajo arriba:

| Nivel | Qué guarda | Ejemplo | Apunta a |
| --- | --- | --- | --- |
| **primitive** | Los valores de verdad: cada color, cada medida y cada tamaño de letra disponible. No dicen para qué sirven. | `color.blue.600`, `spacing.200`, `radius.pill` | Nada: es el único nivel con valores escritos a mano. |
| **semantic** | Para qué se usa cada valor. Es el nivel que usan las pantallas. | `color.background.brand`, `space.sm`, `radius.full` | Solo a **primitive**. |
| **component** | Las decisiones de un componente concreto. | `button.background.brand.hover` | Solo a **semantic**. |

**La regla de oro:** cada nivel solo apunta al de justo debajo, y siempre con un alias (una referencia al nombre de otro token, explicada en la sección 3).

- Un primitive tiene un valor escrito a mano y nunca apunta a otro token.
- Un semantic nunca lleva un valor escrito a mano ni apunta a un token de component, ni a otro semantic.
- Un component nunca apunta directamente a un primitive ni lleva un valor escrito a mano. Si le falta un semantic, se crea primero el semantic.

```
component   button.background.brand.hover
               │  apunta a
semantic    color.background.brand.hover
               │  apunta a
primitive   color.blue.700  →  el valor real
```

Así, cambiar la marca de azul a otro color solo exige tocar los semantic, y los componentes no se enteran.

## 2. Cómo se nombran los tokens de color y de componente

Los tokens de color del nivel semantic siguen siempre esta fórmula, en este orden:

```
[category].[element].[role].[modifier].[state]
```

| Parte | Qué indica | Valores posibles | ¿Obligatoria? |
| --- | --- | --- | --- |
| **category** | El tipo de token. | `color` | Sí |
| **element** | Qué se pinta. | `background` (fondo), `text` (texto), `icon` (icono), `border` (borde) | Sí |
| **role** | Qué significa. | `neutral`, `brand` (marca), `info`, `success` (todo bien), `warning` (aviso), `error` | Sí, salvo en `color.border.focus` |
| **modifier** | Una variante más suave, más fuerte o para fondo oscuro. | `subtle` (más suave), `strong` (más fuerte), `inverted` (para usar sobre un fondo oscuro o de color) | No |
| **state** | Cómo reacciona a la persona. | `hover` (ratón encima), `pressed` (pulsado), `disabled` (desactivado), `focus` (elemento al que se ha llegado con la tecla Tab) | No |

Las partes que no hacen falta se omiten, pero el orden nunca cambia:

| Token | category | element | role | modifier | state |
| --- | --- | --- | --- | --- | --- |
| `color.background.neutral` | color | background | neutral | | |
| `color.background.neutral.subtle` | color | background | neutral | subtle | |
| `color.background.neutral.hover` | color | background | neutral | | hover |
| `color.text.brand.inverted` | color | text | brand | inverted | |
| `color.border.focus` | color | border | | | focus |

`focus` es un **estado**, no un rol. `color.border.focus` es la única excepción a la fórmula: se salta el rol porque el contorno del foco es igual en todos los elementos, sea cual sea su significado.

Antes de crear un color nuevo:

1. Mira si ya existe uno que sirva. Si existe, se usa ese.
2. Si no, construye el nombre con la fórmula. Usa solo los valores de la tabla.
3. Si necesitas un valor que no está en la tabla (un rol nuevo, por ejemplo), es una decisión del design system: se escribe antes un ADR en `docs/adr/`.

Otras reglas de nombre, para todos los tokens:

- Todo en minúsculas y en inglés.
- Las partes se separan con un punto.
- Si una parte tiene dos palabras, van unidas con guion: `font-size`, `border-width`, `line-height`.
- Las tallas usan siempre la misma escala: `none`, `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl`, y `full` en los radios.

### Cómo se nombra un token de componente

Los tokens de componente usan **la misma fórmula que los semantic**, con el nombre del componente delante en lugar de `color`:

```
[component].[element].[role].[modifier].[state]
```

- **component**: el componente, en minúsculas: `button`, `input`, `card`, `badge`.
- **element**: la parte que se pinta o se mide. En los colores es `background`, `text`, `icon` o `border`, como en los semantic. En las medidas es `border-width`, `radius`, `padding-x`, `padding-y`, `gap`, `typography`…
- **role**, **modifier** y **state**: los mismos valores que en los semantic (`brand`, `neutral`, `error`…; `subtle`, `strong`, `inverted`; `hover`, `pressed`, `disabled`, `focus`).
- Las medidas que cambian con la prop `size` terminan en la talla: `sm`, `md`, `lg`.

Así el token de componente se lee igual que el semantic al que apunta: `button.background.brand.hover` → `color.background.brand.hover`.

El nombre dice **qué significa** el color, no qué variante lo usa. El botón `variant="primary"` usa `button.background.brand` y `button.text.brand.inverted`; el `variant="danger"`, `button.background.error`.

**Cada color de icono tiene su token** (`button.icon.brand.inverted`, `card.icon.brand`…), aunque hoy valga lo mismo que el del texto. Así los iconos se pueden cambiar sin tocar el texto.

**Cada componente con borde o contorno tiene sus grosores** (`button.border-width.default`, `button.border-width.focus`…), en lugar de usar los semantic directamente.

Si un componente tiene partes, la parte va detrás del componente: `card.icon-box.radius`, `card.footer.gap`, `input.label.typography`.

Ejemplos: `button.background.brand.hover`, `button.padding-x.sm`, `input.border.error`, `badge.background.success.subtle` o `card.radius`.

Los estilos de texto de un componente son un grupo con `font-size`, `line-height` y `font-weight`, cada uno con un alias al estilo semantic que usa (`button.typography.sm` → `typography.label`).

## 3. El formato: DTCG

`tokens/tokens.json` sigue el formato **DTCG**, el estándar del grupo de la W3C que define cómo se escriben los tokens de diseño. Gracias a él, herramientas como Figma o Style Dictionary pueden leer los mismos tokens que el código.

Las reglas:

- **Cada token lleva `$value` y `$description`.** `$value` es el valor o el alias. `$description` explica en una frase para qué sirve, en español. Un token sin `$description` no se acepta.
- **El `$type` va en el grupo, no en cada token.** El grupo `color` dice una vez `"$type": "color"` y todos los tokens de dentro lo heredan. Solo se repite en un token si es de un tipo distinto al de su grupo.
- **Los alias se escriben entre llaves con la ruta completa del token**: `{color.blue.600}`, `{spacing.200}`. Nunca se copia el valor a mano.
- **Si un token tiene tokens debajo** (por ejemplo `color.background.neutral` y también `color.background.neutral.subtle`), el token base se escribe dentro del grupo con el nombre `$root`. Su nombre sigue siendo `color.background.neutral`.

Los tipos que usamos:

| `$type` | Para qué | Ejemplo de valor primitive |
| --- | --- | --- |
| `color` | Colores | `{ "colorSpace": "srgb", "components": [0.145, 0.388, 0.922], "hex": "#2563eb" }` |
| `dimension` | Medidas: espacios, radios, grosores de borde, tamaños de letra, alturas de línea | `{ "value": 8, "unit": "px" }` |
| `fontWeight` | Grosor de letra | `600` |

### Ejemplo completo

Un trozo de cada nivel, para ver cómo encajan (los valores son de ejemplo):

```json
{
  "color": {
    "$type": "color",
    "blue": {
      "600": {
        "$value": { "colorSpace": "srgb", "components": [0.145, 0.388, 0.922], "hex": "#2563eb" },
        "$description": "Azul 600 de la paleta base."
      }
    },
    "background": {
      "brand": {
        "$root": {
          "$value": "{color.blue.600}",
          "$description": "Fondo de los elementos principales de la marca, como el botón principal."
        }
      }
    }
  },
  "spacing": {
    "$type": "dimension",
    "200": {
      "$value": { "value": 8, "unit": "px" },
      "$description": "8 píxeles de la escala base de espacios."
    }
  },
  "space": {
    "$type": "dimension",
    "sm": {
      "$value": "{spacing.200}",
      "$description": "Espacio pequeño, por ejemplo entre un icono y su texto."
    }
  },
  "button": {
    "background": {
      "$type": "color",
      "brand": {
        "$root": {
          "$value": "{color.background.brand}",
          "$description": "Fondo del botón principal (variant=\"primary\")."
        }
      }
    }
  }
}
```

## 4. De tokens.json a código

Después de cambiar `tokens/tokens.json`, se ejecuta:

```bash
npm run tokens
```

Este comando genera tres archivos, que **no se editan a mano**:

| Archivo | Qué es |
| --- | --- |
| `src/styles/tokens.css` | Una variable CSS por token (`--faro-color-background-brand`…). Guarda los valores. |
| `src/styles/theme.css` | Convierte cada token semantic y de componente en una clase de Tailwind (`bg-background-brand`…). |
| `docs/tokens.md` | La tabla de cada token con su clase de Tailwind. |

**Cómo se llama la clase de un token:** la utilidad de Tailwind más el nombre del token, con guiones en lugar de puntos y sin `color.` ni `typography.` delante. Por ejemplo:

| Token | Clase |
| --- | --- |
| `color.background.brand` | `bg-background-brand` |
| `color.text.neutral` | `text-text-neutral` |
| `typography.heading` | `text-heading` |
| `space.md` | `p-space-md`, `gap-space-md`… |
| `radius.md` | `rounded-radius-md` |
| `border-width.default` | `border-width-default`, `border-t-width-default`, `outline-width-default`, `outline-offset-default` |
| `elevation.md` | `shadow-elevation-md` |
| `button.background.brand.hover` | `bg-button-background-brand-hover` |
| `button.padding-x.sm` | `px-button-padding-x-sm` |

El comando se niega a generar los archivos si algún token no tiene `$description`, si un alias apunta a un token que no existe o si una clase se llamaría igual que una que ya trae Tailwind. Tampoco cambia ninguna escala de Tailwind: `p-4` o `rounded-lg` siguen valiendo lo mismo.

Para comprobar que los archivos generados están al día sin escribirlos:

```bash
npm run tokens -- --check
```

Esta comprobación también se ejecuta en GitHub cada vez que se publica Storybook.

## Lista para revisar un token nuevo

- [ ] Está en el nivel correcto: primitive, semantic o component.
- [ ] Apunta solo al nivel de justo debajo, con un alias `{…}`. Si es primitive, tiene un valor y no un alias.
- [ ] Si es de color, su nombre sigue `[category].[element].[role].[modifier].[state]` con los valores de la tabla. Si es de componente, `[component].[element].[role].[modifier].[state]`.
- [ ] Tiene `$value` y `$description`, y su `$type` está en el grupo.
- [ ] No contradice ningún ADR de `docs/adr/`. Si lo hace, primero se escribe un ADR nuevo.
- [ ] Se ha ejecutado `npm run tokens` y los archivos generados van en la misma PR.
