# ADR-001 · Alcance y principios

| | |
| --- | --- |
| **Estado** | Aceptado |
| **Fecha** | 2 de diciembre de 2026 |
| **Autora** | [@dmanzaneque](https://github.com/dmanzaneque) |
| **Concretado por** | [ADR-002 · Tokens: origen, estructura y marca](002-tokens.md) y [ADR-003 · Tokens en el código](003-tokens-en-codigo.md) |

> Un **ADR** (registro de decisión de arquitectura) es un documento corto que deja por escrito una decisión importante: por qué se tomó, qué se decidió y qué consecuencias tiene. Si más adelante la decisión cambia, no se borra este documento: se escribe uno nuevo que lo sustituye.

## Estado

**Aceptado.** Es la primera decisión de faro y sirve de base para las siguientes. Se aceptó después de comprobar que los cinco principios se pueden verificar, revisando el código o mirándolo en Storybook (ver la tabla «Cómo se comprueba cada principio»).

## Contexto

**faro** es el design system de **faro salud**, una app web de salud personal. Cada persona entra en su portal y ve:
- sus recetas y la medicación que tiene que tomar;
- sus análisis y chequeos;
- sus citas.

También puede grabar sus consultas, hablar con un asistente de IA y seguir sus objetivos de revisiones en un **panel de datos y métricas**. Hay **una sola marca**: faro salud.

La tecnología ya está elegida (ver `AGENTS.md`):
- **web con React** y TypeScript;
- **componentes propios**, sin librerías de componentes;
- **Tailwind CSS** para los estilos;
- **Tabler Icons** para los iconos.

Hasta ahora faro se ha construido **sin reglas**. La auditoría (`docs/audit.md`) muestra lo que ha pasado:

- **No hay tokens propios.** Los cuatro componentes (Button, Input, Card y Badge) escriben directamente los colores de la paleta de Tailwind: `blue-600`, `gray-200`, `red-500`… Por ejemplo, el mismo `blue-600` hace tres papeles distintos: botón principal, contorno de foco e icono de tarjeta. Ver las secciones 2 y 3.
- **Los valores se desvían.** Hay tres rojos distintos para los errores, dos grises para los bordes y cinco tamaños de icono (14, 16, 18, 20 y 22 px) sin una escala común. Ver la sección 3.
- **Los nombres no son coherentes.** Button usa `iconLeft`/`iconRight` y los demás usan `icon`. En Input, `error` es un texto. Badge no acepta otros atributos HTML. Ver la sección 4.
- **La prueba sin reglas salió mal.** La pantalla del asistente (`src/screens/antes.tsx`) tiene:
  - el primer valor «a medida» del proyecto (`max-w-[80%]`);
  - radios nuevos;
  - una copia de la cabecera de Card que ya no coincide con el original;
  - componentes inventados dentro de la pantalla;
  - nombres como `onPick` o `author` en vez de `onClick` o `variant`.

  Ver la sección 5.

Esa foto queda guardada en la rama `antes` para compararla en los evals.

En una app de salud, la información (dosis, fechas, resultados) tiene que leerse sin dudas, y la puede usar gente de cualquier edad o con poca vista. Sin reglas, cada pantalla nueva añade más diferencias.

## Decisión

### Alcance

**Entra en faro:**
- los **tokens**: valores con nombre y significado para color, espaciado, radio, tipografía, tamaño de icono y sombra;
- los **componentes** de `src/components/` y sus pautas de uso;
- **Storybook**, con una historia por componente, y la tabla de estado `docs/componentes.md`;
- las **pantallas de ejemplo** de `src/screens/`, que sirven para probar los componentes juntos.

**Queda fuera de faro:**
- la lógica de la app: datos reales, cuentas de usuario y la conexión real con el asistente de IA;
- las apps nativas de iOS y Android;
- otras marcas: faro solo sirve a faro salud;
- el **modo oscuro**, de momento. Se decidirá en un ADR posterior.

**Se decidirá en ADR posteriores:**
- el color de marca y la tipografía de faro salud;
- los nombres concretos de los tokens.

### Principios

Cada principio dice qué se puede y qué no se puede hacer, y cómo se comprueba: **revisando el código** o **mirándolo en Storybook**. Con eso, cualquiera puede decir con un sí o un no si un cambio lo cumple.

#### 1. Todo valor visual sale de un token

Los colores, radios, sombras, tamaños de texto y tamaños de icono de componentes y pantallas salen **solo del tema de faro**: los tokens con nombre definidos en `src/index.css`, dentro del bloque `@theme`. Por ejemplo, `bg-primary` o `text-muted`, nunca `bg-blue-600`. Los espaciados y anchos usan la escala de Tailwind (`p-4`, `gap-2`, `max-w-md`), que ya sale de un único token de espaciado (`--spacing`).

En `src/components/` y `src/screens/` no puede aparecer:
- ningún color de la paleta de Tailwind con número: `blue-600`, `gray-200`, `red-500`…;
- ningún valor entre corchetes en las clases: `max-w-[80%]`, `w-[13px]`…;
- ningún color escrito a mano: `#…`, `rgb(…)`, `hsl(…)` u `oklch(…)`;
- ningún tamaño de icono escrito como número: `size={18}`. Los tamaños de icono salen de una lista común con nombre.

**Cómo se comprueba:** revisando el código. Se buscan esos cuatro casos en `src/components/` y `src/screens/`. Si aparece alguno, no se cumple.

#### 2. Las pantallas solo se montan con componentes de faro

Una pantalla de `src/screens/` solo **coloca** componentes de `src/components/`. Puede usar etiquetas HTML para colocarlos (`div`, `section`, `form`, `ol`…), pero esas etiquetas solo pueden llevar clases de colocación: `flex`, `grid`, `gap-*`, `p-*`, `m-*`, `w-*`, `h-*`, `max-w-*`, `min-h-*`, `overflow-*` y similares. Todo lo que se ve (colores, bordes, radios, sombras, tamaños y grosores de texto) lo ponen los componentes.

Si hace falta una pieza que no existe (una burbuja de mensaje, un estado vacío, una cabecera…), primero se crea en `src/components/`, con su historia, y después se usa.

**Cómo se comprueba:** revisando el código de cada archivo de `src/screens/`:
- solo hay una función que pinta interfaz: la pantalla que se exporta por defecto;
- ninguna etiqueta HTML lleva clases de `bg-*`, `text-*` (color o tamaño), `font-*`, `border*`, `rounded-*` ni `shadow-*`.

#### 3. Los mismos nombres de props en todos los componentes

Todos los componentes usan los mismos nombres para lo mismo:

| Para qué | Nombre | Prohibido usar en su lugar |
| --- | --- | --- |
| El aspecto | `variant` | `kind`, `type`, `color`, `appearance`, `tone`, `author`… |
| El tamaño | `size` | `scale`, `dimension`, `big` / `small`… |
| Una acción al pulsar | `onClick`, que recibe el evento | `onPick`, `onPress`, `onSelect`, `onTap`… |
| El contenido principal | `children` | `text`, `message`, `content`, `label` (cuando es el contenido)… |
| Un icono | `iconLeft` / `iconRight` | `icon`, `iconPosition`, `leadingIcon`… |

**Cómo se comprueba:** revisando el código. En el tipo de props de cada componente (`ButtonProps`, `BadgeProps`… en `src/components/*.tsx`) no aparece ningún nombre de la columna «Prohibido».

#### 4. Todo componente tiene su historia y su fila

Cada componente de `src/components/` tiene un archivo `.stories.tsx` en el que aparece, al menos en una historia:
- **cada valor** de `variant` y de `size`;
- **cada estado**: cada prop de sí/no (`disabled`, `fullWidth`…) puesta a sí, y el estado de error si lo tiene.

Además, tiene su fila con ✅ en la columna Storybook de `docs/componentes.md`.

**Cómo se comprueba:**
- **en Storybook:** se abre el componente en el menú lateral y se ve cada variante, cada tamaño y cada estado en alguna de sus historias;
- **revisando el código:** hay un `.stories.tsx` por cada componente y una fila con ✅ en `docs/componentes.md`.

#### 5. Accesibilidad AA en todos los componentes

Todos los componentes cumplen **WCAG 2.2 nivel AA**, concretado en cuatro reglas:

1. **Contraste.** Cada pareja de color de texto y fondo que se usa está en el tema de faro con su contraste anotado al lado: al menos 4,5:1 para texto normal, y 3:1 para texto grande y para los bordes de los controles. Los componentes solo usan parejas anotadas.
2. **Foco visible.** Todo lo que se puede pulsar muestra un contorno al llegar a él con la tecla Tab.
3. **Tamaño mínimo.** Todo lo que se puede pulsar mide al menos 24 × 24 px.
4. **Lectores de pantalla.** Los iconos decorativos llevan `aria-hidden="true"` y todo campo de texto tiene `label` o `aria-label`.

**Cómo se comprueba:**
- **Contraste**, revisando el código: cada clase de color de texto y fondo de un componente forma una pareja anotada en el tema, con un contraste igual o mayor que el mínimo.
- **Foco visible**, en Storybook: se abre cada historia, se pulsa Tab y se ve el contorno en cada elemento que se puede pulsar.
- **Tamaño mínimo**, en Storybook: con la herramienta de medir (el icono de la regla, «Measure», en la barra de arriba), cada elemento que se puede pulsar mide 24 px o más de alto y de ancho.
- **Lectores de pantalla**, revisando el código: cada icono tiene `aria-hidden="true"` y cada campo tiene `label` o `aria-label`.

### Cómo se comprueba cada principio

| # | Principio | Revisando el código | Mirándolo en Storybook |
| --- | --- | --- | --- |
| 1 | Todo valor visual sale de un token | ✅ No hay colores de la paleta con número, valores entre corchetes, colores escritos a mano ni tamaños de icono como número en `src/components/` ni en `src/screens/` | — |
| 2 | Las pantallas solo se montan con componentes de faro | ✅ En `src/screens/`, una sola función que pinta interfaz por archivo, y las etiquetas HTML solo llevan clases de colocación | — |
| 3 | Los mismos nombres de props en todos los componentes | ✅ Ningún tipo de props usa un nombre de la columna «Prohibido» | — |
| 4 | Todo componente tiene su historia y su fila | ✅ Un `.stories.tsx` por componente y su fila con ✅ en `docs/componentes.md` | ✅ Cada variante, tamaño y estado aparece en alguna historia |
| 5 | Accesibilidad AA en todos los componentes | ✅ Parejas de color con contraste anotado; iconos con `aria-hidden="true"`; campos con `label` o `aria-label` | ✅ Foco visible con Tab; 24 × 24 px como mínimo, medido con «Measure» |

## Consecuencias

### Lo que ganamos

- **Coherencia.** El mismo color, radio o nombre significa lo mismo en toda la app, y un cambio de marca se hace en un solo sitio.
- **Pantallas más rápidas y seguras.** Quien monta una pantalla, sea persona o agente de IA, solo combina piezas que ya existen y no tiene que adivinar nombres.
- **Revisiones objetivas.** Cada PR se puede revisar contra los cinco principios con un sí o un no.
- **Una app más fácil de usar** para todo el mundo, también para personas mayores o con poca vista.

### Lo que nos cuesta

- **Lo que ya existe no cumple los principios** y habrá que adaptarlo:
  - **Principio 1:** los cuatro componentes usan colores de la paleta de Tailwind y tamaños de icono en píxeles (auditoría, sección 3).
  - **Principio 3:** Input, Card y Badge usan `icon` en vez de `iconLeft`/`iconRight`, y Badge no reenvía los atributos HTML (auditoría, sección 4).
  - **Principio 2:** la pantalla `src/screens/antes.tsx` no cumple el 1, el 2 ni el 3 (auditoría, sección 5). Se deja tal cual: es la foto de «antes», guardada en la rama `antes`.
- **Trabajo previo.** Antes de escribir pantallas nuevas hay que definir los tokens y crear los componentes que faltan: burbuja de mensaje, estado vacío, cabecera de pantalla y barra para escribir (auditoría, sección 5.4).
- **Menos libertad.** Probar una idea rápida en una pantalla exige primero crear el componente.

### Próximos pasos

1. **ADR-002:** tokens de marca, con el color de marca, la tipografía y los nombres de los tokens. Definirá el bloque `@theme` de `src/index.css`, la lista de tamaños de icono y las parejas de texto y fondo con su contraste anotado, que necesitan los principios 1 y 5.
2. Pasar Button, Input, Card y Badge a tokens y a los nombres comunes de props.
3. Crear los componentes que faltan, con sus historias y sus filas en `docs/componentes.md`.
4. Volver a hacer la pantalla del asistente siguiendo las reglas y compararla con la rama `antes`.
