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
| **component** | Las decisiones de un componente concreto. | `button.primary.background.hover` | Solo a **semantic**. |

**La regla de oro:** cada nivel solo apunta al de justo debajo, y siempre con un alias (una referencia al nombre de otro token, explicada en la sección 3).

- Un primitive tiene un valor escrito a mano y nunca apunta a otro token.
- Un semantic nunca lleva un valor escrito a mano ni apunta a un token de component, ni a otro semantic.
- Un component nunca apunta directamente a un primitive ni lleva un valor escrito a mano. Si le falta un semantic, se crea primero el semantic.

```
component   button.primary.background.hover
               │  apunta a
semantic    color.background.brand.hover
               │  apunta a
primitive   color.blue.700  →  el valor real
```

Así, cambiar la marca de azul a otro color solo exige tocar los semantic, y los componentes no se enteran.

## 2. Cómo se nombra un token de color

Los tokens de color del nivel semantic siguen siempre esta fórmula, en este orden:

```
[category].[element].[role].[modifier].[state]
```

| Parte | Qué indica | Valores posibles | ¿Obligatoria? |
| --- | --- | --- | --- |
| **category** | El tipo de token. | `color` | Sí |
| **element** | Qué se pinta. | `background` (fondo), `text` (texto), `icon` (icono), `border` (borde) | Sí |
| **role** | Qué significa. | `neutral`, `brand` (marca), `info`, `success` (todo bien), `warning` (aviso), `error`, `focus` (elemento seleccionado con el teclado) | Sí |
| **modifier** | Una variante más suave, más fuerte o para fondo oscuro. | `subtle` (más suave), `strong` (más fuerte), `inverted` (para usar sobre un fondo oscuro o de color) | No |
| **state** | Cómo reacciona a la persona. | `hover` (ratón encima), `pressed` (pulsado), `disabled` (desactivado) | No |

Las partes que no hacen falta se omiten, pero el orden nunca cambia:

| Token | category | element | role | modifier | state |
| --- | --- | --- | --- | --- | --- |
| `color.background.neutral` | color | background | neutral | | |
| `color.background.neutral.subtle` | color | background | neutral | subtle | |
| `color.background.neutral.hover` | color | background | neutral | | hover |
| `color.text.brand.inverted` | color | text | brand | inverted | |
| `color.border.focus` | color | border | focus | | |

Antes de crear un color nuevo:

1. Mira si ya existe uno que sirva. Si existe, se usa ese.
2. Si no, construye el nombre con la fórmula. Usa solo los valores de la tabla.
3. Si necesitas un valor que no está en la tabla (un rol nuevo, por ejemplo), es una decisión del design system: se escribe antes un ADR en `docs/adr/`.

Otras reglas de nombre, para todos los tokens:

- Todo en minúsculas y en inglés.
- Las partes se separan con un punto.
- Si una parte tiene dos palabras, van unidas con guion: `font-size`, `border-width`, `line-height`.
- Las tallas usan siempre la misma escala: `none`, `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl`, y `full` en los radios.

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
    "primary": {
      "background": {
        "$type": "color",
        "$root": {
          "$value": "{color.background.brand}",
          "$description": "Fondo del botón principal."
        }
      }
    }
  }
}
```

## Lista para revisar un token nuevo

- [ ] Está en el nivel correcto: primitive, semantic o component.
- [ ] Apunta solo al nivel de justo debajo, con un alias `{…}`. Si es primitive, tiene un valor y no un alias.
- [ ] Si es de color, su nombre sigue `[category].[element].[role].[modifier].[state]` con los valores de la tabla.
- [ ] Tiene `$value` y `$description`, y su `$type` está en el grupo.
- [ ] No contradice ningún ADR de `docs/adr/`. Si lo hace, primero se escribe un ADR nuevo.
