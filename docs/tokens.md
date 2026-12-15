<!-- Archivo generado por scripts/build-tokens.mjs a partir de tokens/tokens.json. No lo edites a mano: cambia tokens.json y ejecuta npm run tokens. -->

# Tokens y clases de Tailwind

Cada token semantic y de componente se convierte en una clase de Tailwind: **la utilidad de Tailwind + el nombre del token**. Por ejemplo, `color.background.brand` es `bg-background-brand`. Los colores sirven con cualquier utilidad de color (`bg-`, `text-`, `border-`, `outline-`…) y los espacios con cualquier utilidad de espacio (`p-`, `px-`, `m-`, `gap-`, `left-`…); la tabla enseña la que se usa normalmente.

Los primitivos no tienen clase: solo se usan a través de los semantic.

## Semánticos

| Token | Apunta a | Clase de Tailwind |
| --- | --- | --- |
| `color.background.neutral` | `{color.slate.50}` | `bg-background-neutral` |
| `color.background.neutral.subtle` | `{color.slate.100}` | `bg-background-neutral-subtle` |
| `color.background.neutral.strong` | `{color.slate.200}` | `bg-background-neutral-strong` |
| `color.background.neutral.inverted` | `{color.slate.900}` | `bg-background-neutral-inverted` |
| `color.background.neutral.hover` | `{color.slate.100}` | `bg-background-neutral-hover` |
| `color.background.neutral.pressed` | `{color.slate.200}` | `bg-background-neutral-pressed` |
| `color.background.neutral.disabled` | `{color.slate.100}` | `bg-background-neutral-disabled` |
| `color.background.brand` | `{color.faro.600}` | `bg-background-brand` |
| `color.background.brand.subtle` | `{color.faro.50}` | `bg-background-brand-subtle` |
| `color.background.brand.hover` | `{color.faro.700}` | `bg-background-brand-hover` |
| `color.background.brand.pressed` | `{color.faro.800}` | `bg-background-brand-pressed` |
| `color.background.info` | `{color.faro.600}` | `bg-background-info` |
| `color.background.info.subtle` | `{color.faro.50}` | `bg-background-info-subtle` |
| `color.background.success` | `{color.green.700}` | `bg-background-success` |
| `color.background.success.subtle` | `{color.green.50}` | `bg-background-success-subtle` |
| `color.background.warning` | `{color.orange.700}` | `bg-background-warning` |
| `color.background.warning.subtle` | `{color.orange.50}` | `bg-background-warning-subtle` |
| `color.background.error` | `{color.red.700}` | `bg-background-error` |
| `color.background.error.subtle` | `{color.red.50}` | `bg-background-error-subtle` |
| `color.background.error.hover` | `{color.red.800}` | `bg-background-error-hover` |
| `color.background.error.pressed` | `{color.red.900}` | `bg-background-error-pressed` |
| `color.text.neutral` | `{color.slate.900}` | `text-text-neutral` |
| `color.text.neutral.subtle` | `{color.slate.600}` | `text-text-neutral-subtle` |
| `color.text.neutral.inverted` | `{color.slate.50}` | `text-text-neutral-inverted` |
| `color.text.neutral.disabled` | `{color.slate.400}` | `text-text-neutral-disabled` |
| `color.text.brand` | `{color.faro.700}` | `text-text-brand` |
| `color.text.brand.inverted` | `{color.faro.50}` | `text-text-brand-inverted` |
| `color.text.info` | `{color.faro.700}` | `text-text-info` |
| `color.text.info.inverted` | `{color.faro.50}` | `text-text-info-inverted` |
| `color.text.success` | `{color.green.700}` | `text-text-success` |
| `color.text.success.inverted` | `{color.green.50}` | `text-text-success-inverted` |
| `color.text.warning` | `{color.orange.800}` | `text-text-warning` |
| `color.text.warning.inverted` | `{color.orange.50}` | `text-text-warning-inverted` |
| `color.text.error` | `{color.red.700}` | `text-text-error` |
| `color.text.error.inverted` | `{color.red.50}` | `text-text-error-inverted` |
| `color.icon.neutral` | `{color.slate.900}` | `text-icon-neutral` |
| `color.icon.neutral.subtle` | `{color.slate.500}` | `text-icon-neutral-subtle` |
| `color.icon.neutral.inverted` | `{color.slate.50}` | `text-icon-neutral-inverted` |
| `color.icon.neutral.disabled` | `{color.slate.400}` | `text-icon-neutral-disabled` |
| `color.icon.brand` | `{color.faro.700}` | `text-icon-brand` |
| `color.icon.brand.inverted` | `{color.faro.50}` | `text-icon-brand-inverted` |
| `color.icon.info` | `{color.faro.700}` | `text-icon-info` |
| `color.icon.info.inverted` | `{color.faro.50}` | `text-icon-info-inverted` |
| `color.icon.success` | `{color.green.700}` | `text-icon-success` |
| `color.icon.success.inverted` | `{color.green.50}` | `text-icon-success-inverted` |
| `color.icon.warning` | `{color.orange.800}` | `text-icon-warning` |
| `color.icon.warning.inverted` | `{color.orange.50}` | `text-icon-warning-inverted` |
| `color.icon.error` | `{color.red.700}` | `text-icon-error` |
| `color.icon.error.inverted` | `{color.red.50}` | `text-icon-error-inverted` |
| `color.border.neutral` | `{color.slate.200}` | `border-border-neutral` |
| `color.border.neutral.strong` | `{color.slate.500}` | `border-border-neutral-strong` |
| `color.border.brand` | `{color.faro.600}` | `border-border-brand` |
| `color.border.info` | `{color.faro.600}` | `border-border-info` |
| `color.border.success` | `{color.green.600}` | `border-border-success` |
| `color.border.warning` | `{color.orange.600}` | `border-border-warning` |
| `color.border.error` | `{color.red.600}` | `border-border-error` |
| `color.border.focus` | `{color.faro.600}` | `outline-border-focus` |
| `radius.none` | `{radius.0}` | `rounded-radius-none` |
| `radius.sm` | `{radius.100}` | `rounded-radius-sm` |
| `radius.md` | `{radius.200}` | `rounded-radius-md` |
| `radius.lg` | `{radius.300}` | `rounded-radius-lg` |
| `radius.xl` | `{radius.400}` | `rounded-radius-xl` |
| `radius.full` | `{radius.pill}` | `rounded-radius-full` |
| `border-width.default` | `{border-width.1}` | `border-width-default`, `border-t-width-default`, `outline-width-default`, `outline-offset-default` |
| `border-width.strong` | `{border-width.2}` | `border-width-strong`, `border-t-width-strong`, `outline-width-strong`, `outline-offset-strong` |
| `border-width.focus` | `{border-width.2}` | `border-width-focus`, `border-t-width-focus`, `outline-width-focus`, `outline-offset-focus` |
| `space.none` | `{spacing.0}` | `p-space-none` |
| `space.2xs` | `{spacing.050}` | `p-space-2xs` |
| `space.xs` | `{spacing.100}` | `p-space-xs` |
| `space.sm` | `{spacing.200}` | `p-space-sm` |
| `space.md` | `{spacing.300}` | `p-space-md` |
| `space.lg` | `{spacing.400}` | `p-space-lg` |
| `space.xl` | `{spacing.600}` | `p-space-xl` |
| `space.2xl` | `{spacing.800}` | `p-space-2xl` |
| `space.3xl` | `{spacing.1200}` | `p-space-3xl` |
| `space.4xl` | `{spacing.1600}` | `p-space-4xl` |
| `elevation.sm` | `[object Object]` | `shadow-elevation-sm` |
| `elevation.md` | `[object Object]` | `shadow-elevation-md` |
| `elevation.lg` | `[object Object]` | `shadow-elevation-lg` |
| `typography.display` | `{font-size.4xl} · {line-height.1000} · {font-weight.700}` | `text-display` |
| `typography.heading` | `{font-size.3xl} · {line-height.900} · {font-weight.700}` | `text-heading` |
| `typography.title` | `{font-size.xl} · {line-height.700} · {font-weight.600}` | `text-title` |
| `typography.body` | `{font-size.base} · {line-height.600} · {font-weight.400}` | `text-body` |
| `typography.label` | `{font-size.sm} · {line-height.500} · {font-weight.500}` | `text-label` |
| `typography.caption` | `{font-size.xs} · {line-height.400} · {font-weight.400}` | `text-caption` |

## Componente Button

| Token | Apunta a | Clase de Tailwind |
| --- | --- | --- |
| `button.background.brand` | `{color.background.brand}` | `bg-button-background-brand` |
| `button.background.brand.hover` | `{color.background.brand.hover}` | `bg-button-background-brand-hover` |
| `button.background.brand.pressed` | `{color.background.brand.pressed}` | `bg-button-background-brand-pressed` |
| `button.background.brand.subtle.hover` | `{color.background.brand.subtle}` | `bg-button-background-brand-subtle-hover` |
| `button.background.brand.subtle.pressed` | `{color.background.brand.subtle}` | `bg-button-background-brand-subtle-pressed` |
| `button.background.neutral` | `{color.background.neutral}` | `bg-button-background-neutral` |
| `button.background.neutral.hover` | `{color.background.neutral.hover}` | `bg-button-background-neutral-hover` |
| `button.background.neutral.pressed` | `{color.background.neutral.pressed}` | `bg-button-background-neutral-pressed` |
| `button.background.neutral.disabled` | `{color.background.neutral.disabled}` | `bg-button-background-neutral-disabled` |
| `button.background.error` | `{color.background.error}` | `bg-button-background-error` |
| `button.background.error.hover` | `{color.background.error.hover}` | `bg-button-background-error-hover` |
| `button.background.error.pressed` | `{color.background.error.pressed}` | `bg-button-background-error-pressed` |
| `button.text.brand` | `{color.text.brand}` | `text-button-text-brand` |
| `button.text.brand.inverted` | `{color.text.brand.inverted}` | `text-button-text-brand-inverted` |
| `button.text.neutral` | `{color.text.neutral}` | `text-button-text-neutral` |
| `button.text.neutral.disabled` | `{color.text.neutral.disabled}` | `text-button-text-neutral-disabled` |
| `button.text.error.inverted` | `{color.text.error.inverted}` | `text-button-text-error-inverted` |
| `button.icon.brand` | `{color.icon.brand}` | `text-button-icon-brand` |
| `button.icon.brand.inverted` | `{color.icon.brand.inverted}` | `text-button-icon-brand-inverted` |
| `button.icon.neutral` | `{color.icon.neutral}` | `text-button-icon-neutral` |
| `button.icon.neutral.disabled` | `{color.icon.neutral.disabled}` | `text-button-icon-neutral-disabled` |
| `button.icon.error.inverted` | `{color.icon.error.inverted}` | `text-button-icon-error-inverted` |
| `button.border.neutral.strong` | `{color.border.neutral.strong}` | `border-button-border-neutral-strong` |
| `button.border.focus` | `{color.border.focus}` | `outline-button-border-focus` |
| `button.border-width.default` | `{border-width.default}` | `border-button-border-width-default`, `border-t-button-border-width-default`, `outline-button-border-width-default`, `outline-offset-button-border-width-default` |
| `button.border-width.focus` | `{border-width.focus}` | `border-button-border-width-focus`, `border-t-button-border-width-focus`, `outline-button-border-width-focus`, `outline-offset-button-border-width-focus` |
| `button.radius` | `{radius.full}` | `rounded-button-radius` |
| `button.padding-x.sm` | `{space.md}` | `px-button-padding-x-sm` |
| `button.padding-x.md` | `{space.lg}` | `px-button-padding-x-md` |
| `button.padding-x.lg` | `{space.xl}` | `px-button-padding-x-lg` |
| `button.padding-y.sm` | `{space.xs}` | `py-button-padding-y-sm` |
| `button.padding-y.md` | `{space.sm}` | `py-button-padding-y-md` |
| `button.padding-y.lg` | `{space.md}` | `py-button-padding-y-lg` |
| `button.gap.sm` | `{space.xs}` | `gap-button-gap-sm` |
| `button.gap.md` | `{space.sm}` | `gap-button-gap-md` |
| `button.gap.lg` | `{space.sm}` | `gap-button-gap-lg` |
| `button.typography.sm` | `{typography.label.font-size} · {typography.label.line-height} · {typography.label.font-weight}` | `text-button-typography-sm` |
| `button.typography.md` | `{typography.body.font-size} · {typography.body.line-height} · {typography.body.font-weight}` | `text-button-typography-md` |
| `button.typography.lg` | `{typography.body.font-size} · {typography.body.line-height} · {typography.body.font-weight}` | `text-button-typography-lg` |

## Componente Input

| Token | Apunta a | Clase de Tailwind |
| --- | --- | --- |
| `input.background.neutral` | `{color.background.neutral}` | `bg-input-background-neutral` |
| `input.background.neutral.disabled` | `{color.background.neutral.disabled}` | `bg-input-background-neutral-disabled` |
| `input.text.neutral` | `{color.text.neutral}` | `text-input-text-neutral` |
| `input.text.neutral.subtle` | `{color.text.neutral.subtle}` | `text-input-text-neutral-subtle` |
| `input.text.neutral.disabled` | `{color.text.neutral.disabled}` | `text-input-text-neutral-disabled` |
| `input.text.error` | `{color.text.error}` | `text-input-text-error` |
| `input.icon.neutral.subtle` | `{color.icon.neutral.subtle}` | `text-input-icon-neutral-subtle` |
| `input.border.neutral.strong` | `{color.border.neutral.strong}` | `border-input-border-neutral-strong` |
| `input.border.error` | `{color.border.error}` | `border-input-border-error` |
| `input.border.focus` | `{color.border.focus}` | `outline-input-border-focus` |
| `input.border-width.default` | `{border-width.default}` | `border-input-border-width-default`, `border-t-input-border-width-default`, `outline-input-border-width-default`, `outline-offset-input-border-width-default` |
| `input.border-width.focus` | `{border-width.focus}` | `border-input-border-width-focus`, `border-t-input-border-width-focus`, `outline-input-border-width-focus`, `outline-offset-input-border-width-focus` |
| `input.radius` | `{radius.md}` | `rounded-input-radius` |
| `input.padding-x` | `{space.md}` | `px-input-padding-x` |
| `input.padding-y.sm` | `{space.2xs}` | `py-input-padding-y-sm` |
| `input.padding-y.md` | `{space.sm}` | `py-input-padding-y-md` |
| `input.padding-y.lg` | `{space.md}` | `py-input-padding-y-lg` |
| `input.padding-icon` | `{space.2xl}` | `pl-input-padding-icon` |
| `input.icon-offset` | `{space.md}` | `left-input-icon-offset` |
| `input.gap` | `{space.xs}` | `gap-input-gap` |
| `input.typography` | `{typography.body.font-size} · {typography.body.line-height} · {typography.body.font-weight}` | `text-input-typography` |
| `input.label.typography` | `{typography.label.font-size} · {typography.label.line-height} · {typography.label.font-weight}` | `text-input-label-typography` |
| `input.message.typography` | `{typography.caption.font-size} · {typography.caption.line-height} · {typography.caption.font-weight}` | `text-input-message-typography` |

## Componente Card

| Token | Apunta a | Clase de Tailwind |
| --- | --- | --- |
| `card.background.neutral` | `{color.background.neutral}` | `bg-card-background-neutral` |
| `card.background.brand.subtle` | `{color.background.brand.subtle}` | `bg-card-background-brand-subtle` |
| `card.text.neutral` | `{color.text.neutral}` | `text-card-text-neutral` |
| `card.text.neutral.subtle` | `{color.text.neutral.subtle}` | `text-card-text-neutral-subtle` |
| `card.icon.brand` | `{color.icon.brand}` | `text-card-icon-brand` |
| `card.border.neutral` | `{color.border.neutral}` | `border-card-border-neutral` |
| `card.border-width.default` | `{border-width.default}` | `border-card-border-width-default`, `border-t-card-border-width-default`, `outline-card-border-width-default`, `outline-offset-card-border-width-default` |
| `card.elevation` | `{elevation.md}` | `shadow-card-elevation` |
| `card.radius` | `{radius.lg}` | `rounded-card-radius` |
| `card.padding` | `{space.xl}` | `p-card-padding` |
| `card.gap` | `{space.lg}` | `gap-card-gap` |
| `card.header.gap` | `{space.md}` | `gap-card-header-gap` |
| `card.header.text-gap` | `{space.xs}` | `gap-card-header-text-gap` |
| `card.icon-box.radius` | `{radius.md}` | `rounded-card-icon-box-radius` |
| `card.icon-box.padding` | `{space.sm}` | `p-card-icon-box-padding` |
| `card.footer.gap` | `{space.sm}` | `gap-card-footer-gap` |
| `card.footer.padding-top` | `{space.lg}` | `pt-card-footer-padding-top` |
| `card.title.typography` | `{typography.title.font-size} · {typography.title.line-height} · {typography.title.font-weight}` | `text-card-title-typography` |
| `card.typography` | `{typography.body.font-size} · {typography.body.line-height} · {typography.body.font-weight}` | `text-card-typography` |

## Componente Badge

| Token | Apunta a | Clase de Tailwind |
| --- | --- | --- |
| `badge.background.neutral.subtle` | `{color.background.neutral.subtle}` | `bg-badge-background-neutral-subtle` |
| `badge.background.info.subtle` | `{color.background.info.subtle}` | `bg-badge-background-info-subtle` |
| `badge.background.success.subtle` | `{color.background.success.subtle}` | `bg-badge-background-success-subtle` |
| `badge.background.warning.subtle` | `{color.background.warning.subtle}` | `bg-badge-background-warning-subtle` |
| `badge.background.error.subtle` | `{color.background.error.subtle}` | `bg-badge-background-error-subtle` |
| `badge.text.neutral` | `{color.text.neutral}` | `text-badge-text-neutral` |
| `badge.text.info` | `{color.text.info}` | `text-badge-text-info` |
| `badge.text.success` | `{color.text.success}` | `text-badge-text-success` |
| `badge.text.warning` | `{color.text.warning}` | `text-badge-text-warning` |
| `badge.text.error` | `{color.text.error}` | `text-badge-text-error` |
| `badge.icon.neutral` | `{color.icon.neutral}` | `text-badge-icon-neutral` |
| `badge.icon.info` | `{color.icon.info}` | `text-badge-icon-info` |
| `badge.icon.success` | `{color.icon.success}` | `text-badge-icon-success` |
| `badge.icon.warning` | `{color.icon.warning}` | `text-badge-icon-warning` |
| `badge.icon.error` | `{color.icon.error}` | `text-badge-icon-error` |
| `badge.border.focus` | `{color.border.focus}` | `outline-badge-border-focus` |
| `badge.border-width.focus` | `{border-width.focus}` | `border-badge-border-width-focus`, `border-t-badge-border-width-focus`, `outline-badge-border-width-focus`, `outline-offset-badge-border-width-focus` |
| `badge.radius` | `{radius.full}` | `rounded-badge-radius` |
| `badge.padding-x.sm` | `{space.sm}` | `px-badge-padding-x-sm` |
| `badge.padding-x.md` | `{space.md}` | `px-badge-padding-x-md` |
| `badge.padding-y.sm` | `{space.xs}` | `py-badge-padding-y-sm` |
| `badge.padding-y.md` | `{space.xs}` | `py-badge-padding-y-md` |
| `badge.gap.sm` | `{space.xs}` | `gap-badge-gap-sm` |
| `badge.gap.md` | `{space.xs}` | `gap-badge-gap-md` |
| `badge.typography.sm` | `{typography.caption.font-size} · {typography.caption.line-height} · {typography.caption.font-weight}` | `text-badge-typography-sm` |
| `badge.typography.md` | `{typography.label.font-size} · {typography.label.line-height} · {typography.label.font-weight}` | `text-badge-typography-md` |
