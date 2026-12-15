# ADR-003 · Tokens en el código: generación, clases y componentes

| | |
| --- | --- |
| **Estado** | Aceptado |
| **Fecha** | 15 de diciembre de 2026 |
| **Autora** | [@dmanzaneque](https://github.com/dmanzaneque) |
| **Concreta** | [ADR-001 · Alcance y principios](001-alcance.md) y [ADR-002 · Tokens: origen, estructura y marca](002-tokens.md) |
| **Matizado por** | [ADR-004 · Tokens de componente: nombre por rol, iconos y grosores](004-tokens-de-componente.md), que sustituye el punto 3 y cambia los puntos 2, 4 y 6 |

## Estado

**Aceptado, con cambios de ADR-004.** Los nombres de los tokens de componente (punto 3) ya no siguen la variante sino el rol; los grosores de borde crean cuatro clases (punto 2); los componentes usan sus propios grosores (punto 4); y la línea del pie de Card ya es un token (punto 6). Decide cómo llegan los tokens de `tokens/tokens.json` al código y a los componentes. ADR-002 lo dejaba pendiente («cómo se genera `@theme` a partir de `tokens.json`»).

## Contexto

- **ADR-002** decidió que `tokens/tokens.json` es el origen de todos los tokens y que el bloque `@theme` de Tailwind saldría de él.
- Ya existen las capas **primitive** y **semantic**. Faltaba conectarlas con el código: hasta ahora los componentes seguían usando la paleta y las escalas de Tailwind (`bg-blue-600`, `text-sm`, `p-4`, `rounded-lg`…).
- **El principio 1 de ADR-001** decía que los espacios de componentes y pantallas usan la escala de Tailwind (`p-4`, `gap-2`). Con tokens de espacio, en los componentes ya no hace falta.
- **Choque de nombres:** varias clases que necesitamos ya existen en Tailwind, como `rounded-md` o `text-sm`. Si las redefiniéramos, cambiaríamos sus valores sin que nadie lo viera.

## Decisión

### 1. Un comando genera el código desde `tokens.json`

`npm run tokens` (el archivo `scripts/build-tokens.mjs`) genera tres archivos, que **nunca se editan a mano**:

| Archivo | Qué hace |
| --- | --- |
| `src/styles/tokens.css` | Una variable CSS por token, de los tres niveles. Todas empiezan por `--faro-` para no pisar las de Tailwind. Los alias se mantienen: `--faro-color-background-brand` vale `var(--faro-color-faro-600)`. |
| `src/styles/theme.css` | El bloque `@theme` de Tailwind. Convierte cada token semantic y de componente en clases. |
| `docs/tokens.md` | La tabla token → clase de Tailwind. |

`src/index.css` importa los dos CSS. **El bloque `@theme` del que habla el principio 1 de ADR-001 es el de `src/styles/theme.css`.**

`npm run tokens -- --check` comprueba que los tres archivos están al día sin escribirlos. Se ejecuta en GitHub antes de publicar Storybook: si alguien cambia `tokens.json` sin regenerar, la publicación falla.

### 2. Cómo se llaman las clases

**La clase es la utilidad de Tailwind más el nombre del token.** Se escribe con guiones en lugar de puntos, y sin `color.` ni `typography.` delante.

| Token | Clase |
| --- | --- |
| `color.background.brand` | `bg-background-brand` |
| `typography.heading` | `text-heading` |
| `space.md` | `p-space-md`, `gap-space-md`… |
| `radius.md` | `rounded-radius-md` |
| `border-width.default` | `border-width-default` |
| `elevation.md` | `shadow-elevation-md` |
| `button.background.primary` | `bg-button-background-primary` |

Reglas:
- **Ninguna clase puede llamarse igual que una de Tailwind.** El comando lo comprueba y se niega a generar los archivos si pasa.
- **Las escalas de Tailwind no se cambian.** `p-4`, `rounded-lg` o `text-sm` siguen valiendo lo mismo; el comando comprueba que ningún token las redefine.
- **Los primitivos no tienen clase.** Solo se usan a través de los semantic.
- **Grosores de borde.** Tailwind no tiene una escala de grosores con nombre, así que cada token de `border-width` crea tres clases: `border-width-…` (borde), `outline-width-…` (contorno) y `outline-offset-…` (separación del contorno).

### 3. Tokens de componente

- Cada componente tiene sus tokens en `tokens.json` (`button.*`, `input.*`, `card.*`, `badge.*`), y **solo apuntan a tokens semantic**.
- Se nombran con `[component].[element].[variant].[size o state]`, explicado en `tokens/README.md`.
- Se usa **el nombre de la variante del componente**, no el del papel. Es `button.background.primary` y no `button.background.brand`, para que la clase se lea igual que la prop: `variant="primary"` → `bg-button-background-primary`.

### 4. Los componentes solo usan las clases de sus tokens

En `src/components/`, los colores, textos, espacios, radios, bordes y sombras salen **solo** de las clases de los tokens del componente (o, para los grosores de borde, de los semantic). Ya no se usan:
- la paleta de Tailwind;
- sus escalas de espacio, texto, radio y sombra;
- valores de opacidad.

Esto amplía el principio 1 de ADR-001 para los componentes: allí, también los espacios salen de tokens. **Las pantallas no cambian:** siguen pudiendo usar la escala de Tailwind para colocar los componentes (principio 2).

Siguen permitidas las clases que no son valores de diseño: `flex`, `items-center`, `w-full`, `absolute`, `top-1/2`, `transition-colors`, `bg-transparent`, `border-transparent`…

El alto de los botones y los campos ya no es fijo: sale del relleno de arriba y abajo más el interlineado de su texto. Así todo cuadra con la escala de espacios, que no tiene 40px.

`docs/componentes.md` tiene una columna **Solo tokens** que marca los componentes que cumplen esta regla.

### 5. Storybook: una página por tipo de token

La sección **Fundamentos** de Storybook tiene una página por tipo de token. Sustituye a las páginas «Primitivos» y «Semánticos» de ADR-002:
- **Cómo funcionan los tokens**: el manual, que lee `tokens/README.md`;
- **Colores**, **Tipografía**, **Espaciado**, **Radios**, **Bordes**, **Sombras** y **Breakpoints**: cada una enseña sus primitivos y sus semánticos, con la clase de Tailwind de cada token;
- **Tokens de componente**: los tokens de cada componente, con el semántico al que apuntan, su valor y su clase;
- **Clases de Tailwind**: la tabla completa, que lee `docs/tokens.md`.

Ninguna página guarda valores: todas leen `tokens/tokens.json` o los archivos generados. Si cambia un token, las páginas cambian solas.

### 6. Lo que queda para más adelante

- **Tamaños de icono.** Los iconos siguen con su tamaño como número (`size={16}`) hasta que haya tokens de tamaño de icono.
- **Línea de separación del pie de Card.** Sigue usando `border-t`, el grosor por defecto de Tailwind (1px), hasta que haya una clase de grosor solo para el borde de arriba.
- **Nunito Sans en la app.** Sigue sin cargarse fuera de Storybook.

## Consecuencias

### Lo que ganamos

- **Un cambio en `tokens.json` llega a todo.** Basta con ejecutar `npm run tokens`: componentes, Storybook y documentación se actualizan juntos.
- **Las clases dicen qué son.** `bg-button-background-primary` se entiende sin mirar ningún valor.
- **Los descuidos se ven en GitHub.** La comprobación avisa si los archivos generados no están al día.

### Lo que nos cuesta

- **Clases más largas** que las de Tailwind (`px-button-padding-x-md` en vez de `px-5`).
- **Un paso más.** Cada cambio de tokens exige ejecutar `npm run tokens` y subir los archivos generados en la misma PR.
- **Los componentes han cambiado un poco de aspecto**, porque ahora usan los valores de los tokens:
  - el color de marca es violeta;
  - los botones y campos miden 30, 42 y 50px de alto, en vez de 32, 40 y 48;
  - el texto de los botones medianos y grandes y de los campos es de 16px.

  La PR que introduce este ADR tiene una tabla de antes y después.
