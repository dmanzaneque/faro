# ADR-001 · Alcance y principios

| | |
| --- | --- |
| **Estado** | Aceptado |
| **Fecha** | 2 de diciembre de 2026 |
| **Autora** | [@dmanzaneque](https://github.com/dmanzaneque) |

> Un **ADR** (registro de decisión de arquitectura) es un documento corto que deja por escrito una decisión importante: por qué se tomó, qué se decidió y qué consecuencias tiene. Si más adelante la decisión cambia, no se borra este documento: se escribe uno nuevo que lo sustituye.

## Estado

**Aceptado.** Es la primera decisión de faro y sirve de base para las siguientes.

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

Cada principio se puede comprobar: se puede decir con un sí o un no si un cambio lo cumple.

#### 1. Todo valor visual sale de un token

Ningún componente ni pantalla escribe directamente un color de la paleta de Tailwind (`blue-600`, `gray-200`…), un valor entre corchetes (`max-w-[80%]`), un color hexadecimal ni un tamaño en píxeles. Se usan tokens con significado, por ejemplo «color principal», «borde» o «texto secundario».

**Cómo se comprueba:** en `src/components/` y `src/screens/` no aparece ningún nombre de color de la paleta de Tailwind con número (`red-500`, `blue-600`…), ningún `[…]` en las clases, ningún `#` de color y ningún `size={número}` en los iconos.

#### 2. Las pantallas solo se montan con componentes de faro

Una pantalla de `src/screens/` no copia los estilos de un componente ni crea uno propio dentro. Si hace falta una pieza que no existe (una burbuja de mensaje, un estado vacío…), primero se crea en `src/components/` y después se usa.

**Cómo se comprueba:** en `src/screens/` no hay funciones que pinten interfaz aparte de la propia pantalla. La pantalla solo coloca y combina componentes importados de `src/components/`.

#### 3. Los mismos nombres de props en todos los componentes

Todos los componentes usan los mismos nombres para lo mismo:
- `variant` para el aspecto;
- `size` para el tamaño;
- `onClick` para las acciones;
- `children` para el contenido;
- `iconLeft` / `iconRight` para los iconos.

**Cómo se comprueba:** ningún componente tiene props con otro nombre para esas funciones, como `icon`, `onPick`, `author` o `type` para el aspecto.

#### 4. Todo componente tiene su historia y su fila

Cada componente de `src/components/` tiene:
- un archivo `.stories.tsx` en Storybook, con todas sus variantes, tamaños y estados;
- su fila en `docs/componentes.md`.

**Cómo se comprueba:**
- hay tantos archivos `.stories.tsx` como componentes en `src/components/`;
- cada variante y cada tamaño aparecen al menos en una historia;
- cada componente tiene ✅ en la columna Storybook de `docs/componentes.md`.

#### 5. Accesibilidad AA en todos los componentes

Todos los componentes cumplen **WCAG 2.2 nivel AA**:
- el **texto** tiene un contraste de al menos 4,5:1 con su fondo (3:1 si es texto grande o un borde que indica un control);
- todo lo que se puede pulsar tiene un **foco visible** al moverse con el teclado;
- todo lo que se puede pulsar mide al menos **24 × 24 px**;
- los **iconos decorativos** se ocultan a los lectores de pantalla y los campos tienen un **título** que lee el lector de pantalla.

**Cómo se comprueba:**
- se mide el contraste de cada variante en Storybook;
- se recorre cada historia con la tecla Tab y se ve el foco;
- se mide el alto y el ancho de cada elemento que se puede pulsar.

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

1. **ADR-002:** tokens de marca, con el color de marca, la tipografía y los nombres de los tokens.
2. Pasar Button, Input, Card y Badge a tokens y a los nombres comunes de props.
3. Crear los componentes que faltan, con sus historias y sus filas en `docs/componentes.md`.
4. Volver a hacer la pantalla del asistente siguiendo las reglas y compararla con la rama `antes`.
