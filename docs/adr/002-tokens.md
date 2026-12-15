# ADR-002 · Tokens: origen, estructura y marca

| | |
| --- | --- |
| **Estado** | Aceptado |
| **Fecha** | 15 de diciembre de 2026 |
| **Autora** | [@dmanzaneque](https://github.com/dmanzaneque) |
| **Concreta** | [ADR-001 · Alcance y principios](001-alcance.md) |
| **Concretado por** | [ADR-003 · Tokens en el código](003-tokens-en-codigo.md) |

> Un **token** es una decisión de diseño con nombre propio: un color, un espacio, un radio… Los componentes y las pantallas usan el nombre en lugar de escribir el valor a mano.

## Estado

**Aceptado.** Concreta tres decisiones que ADR-001 dejaba «para ADR posteriores»: el color de marca, la tipografía y los nombres de los tokens. También decide dónde viven los tokens.

## Contexto

ADR-001 decidió que todo valor visual sale de un token (principio 1). Pero todavía no había tokens. La auditoría (`docs/audit.md`) muestra que, sin ellos, los componentes escriben directamente los colores de Tailwind. Por eso hay, por ejemplo, tres rojos distintos para los errores.

ADR-001 dejaba pendientes:
- el color de marca y la tipografía de faro salud;
- los nombres concretos de los tokens.

Y en sus próximos pasos pedía un ADR-002 con esas decisiones, la lista de tamaños de icono y las parejas de texto y fondo con su contraste anotado.

Además, los tokens tienen que poder leerse tanto en el código como en Figma. Por eso hace falta un formato común, no solo clases de Tailwind.

## Decisión

### 1. Dónde viven los tokens

- **El origen de todos los tokens es `tokens/tokens.json`**, en formato **DTCG**, el estándar del grupo de la W3C para escribir tokens de diseño.
- El bloque `@theme` de `src/index.css`, del que habla el principio 1 de ADR-001, **saldrá de `tokens.json`**. Nunca se escribe un valor a mano en `@theme` que no esté antes en `tokens.json`.
- La página de Storybook **Fundamentos/Primitivos** lee `tokens.json` directamente, sin copiar ningún valor.

### 2. Estructura y nombres

Se siguen las reglas de `tokens/README.md`, que es el manual para crear cualquier token nuevo:

- **Tres niveles.** *primitive* (los valores), *semantic* (para qué se usa cada valor) y *component* (las decisiones de un componente). Cada nivel solo apunta al de justo debajo, y siempre con un alias del tipo `{ruta.del.token}`.
- **Los colores semantic** se nombran con la fórmula `[category].[element].[role].[modifier].[state]`, por ejemplo `color.background.neutral.hover`.
- **Formato DTCG.** Cada token lleva `$value` y `$description`, y cada grupo su `$type`.
- **Escalas numéricas** para espaciado, radio e interlineado: 100 son 4px. Grosor de borde con los nombres de Tailwind: 1 es 1px.
- **Los primitivos no dicen para qué sirven.** La escala de la marca se llama `color.faro`, no `color.brand`. «brand» es un papel, y los papeles solo aparecen en el nivel semantic (`color.background.brand`).

### 3. Marca

| Qué | Decisión |
| --- | --- |
| **Color de marca** | **#7C3AED**, violeta. Es el paso 600 de la escala `color.faro`, de 50 a 950. El resto de pasos tienen la misma claridad que la escala violeta de Tailwind. |
| **Gris** | **slate** de Tailwind, un gris con un toque azulado, para fondos, textos y bordes neutros. |
| **Colores de estado** | `red`, `orange` y `green` de Tailwind, copiados tal cual. |
| **Tipografía** | **Nunito Sans** como letra principal (`font-family.sans`), con las letras de sistema de Tailwind de reserva. Para datos y código, la letra de ancho fijo de Tailwind (`font-family.mono`). |

Los colores se guardan en **oklch**, el formato de Tailwind v4, con el código hexadecimal al lado para las herramientas que no lo entienden.

### 4. Lo que queda para más adelante

- **La capa semantic**, con los nombres que usarán los componentes.
- **La lista de tamaños de icono** con nombre, que necesita el principio 1.
- **Las parejas de texto y fondo con su contraste anotado**, que necesita el principio 5. Se anotarán en la capa semantic, porque el contraste depende de qué color va sobre cuál.
- **Cómo se genera `@theme` a partir de `tokens.json`.**
- **Cargar Nunito Sans en la app.** De momento solo se carga en Storybook.

## Consecuencias

### Lo que ganamos

- **Una sola fuente.** Código, Storybook y Figma leen los mismos valores del mismo archivo.
- **Cambiar la marca es cambiar un sitio.** Los componentes usarán tokens semantic, así que un cambio de color se hace en `tokens.json` y llega a todo.
- **Reglas claras para tokens nuevos**: el manual `tokens/README.md` y su lista de revisión.

### Lo que nos cuesta

- **Hay que mantener `@theme` alineado con `tokens.json`.** Hasta que se genere solo, cualquier cambio en uno exige revisar el otro.
- **Los componentes todavía no cumplen el principio 1.** Siguen usando los colores de Tailwind (por ejemplo `blue-600` en Button) hasta que exista la capa semantic y se migren.
- **El violeta de marca obliga a revisar contrastes.** El blanco sobre `color.faro.600` llega a 5,7:1 y cumple, pero sobre `color.faro.500` se queda en 4,2:1 y no llega al 4,5:1 que pide el texto normal. Los pasos 500 o más claros no sirven para texto pequeño sobre blanco ni con texto blanco encima. Las parejas permitidas se fijarán con la capa semantic.

### Próximos pasos

1. Añadir la capa semantic a `tokens/tokens.json`, con sus parejas de contraste y la lista de tamaños de icono.
2. Generar el `@theme` de `src/index.css` a partir de `tokens.json` y cargar Nunito Sans en la app.
3. Pasar Button, Input, Card y Badge a tokens semantic.
