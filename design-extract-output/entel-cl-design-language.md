# Design Language: Entel: Telefonía Móvil, Internet Hogar Fibra y Celulares | Entel

> Extracted from `https://www.entel.cl` on April 21, 2026
> 5000 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#002eff` | rgb(0, 46, 255) | hsl(229, 100%, 50%) | 675 |
| Secondary | `#f3f5ff` | rgb(243, 245, 255) | hsl(230, 100%, 98%) | 126 |
| Accent | `#42e8b4` | rgb(66, 232, 180) | hsl(161, 78%, 58%) | 33 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 4034 |
| `#0c0c0c` | hsl(0, 0%, 5%) | 3639 |
| `#ffffff` | hsl(0, 0%, 100%) | 887 |
| `#a4a4a6` | hsl(240, 1%, 65%) | 95 |
| `#66686c` | hsl(220, 3%, 41%) | 82 |
| `#d7d7d7` | hsl(0, 0%, 84%) | 69 |
| `#e9e9e9` | hsl(0, 0%, 91%) | 52 |
| `#353444` | hsl(244, 13%, 24%) | 4 |
| `#7c949c` | hsl(195, 14%, 55%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`, `#002eff`, `#e9e9e9`, `#f7f7f7`

### Text Colors

Text color palette: `#000000`, `#002eff`, `#ffffff`, `#0000ee`, `#0c0c0c`, `#66686c`, `#007aff`, `#a4a4a6`, `#f3f5ff`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 4034 |
| `#0c0c0c` | text, border, background | 3639 |
| `#ffffff` | background, text, border | 887 |
| `#002eff` | text, border, background | 675 |
| `#0000ee` | text, border | 434 |
| `#f3f5ff` | background, border, text | 126 |
| `#a4a4a6` | text, border, background | 95 |
| `#66686c` | border, text, background | 82 |
| `#007aff` | text, border | 72 |
| `#d7d7d7` | border, background | 69 |
| `#e9e9e9` | border, background | 52 |
| `#42e8b4` | background, border | 33 |
| `#ff9e80` | background, border | 16 |
| `#ffcfbf` | background | 12 |
| `#ff3d00` | border | 12 |
| `#a0f3d9` | background, border | 5 |
| `#353444` | background | 4 |
| `#d0f9ec` | background | 3 |
| `#31ae87` | border | 3 |
| `#00bb2d` | background | 2 |
| `#276787` | background | 2 |
| `#7c949c` | background | 1 |
| `#d2bda7` | background | 1 |

## Typography

### Font Families

- **Times** — used for all (3250 elements)
- **Inter** — used for all (1090 elements)
- **Barlow** — used for all (511 elements)
- **Arial** — used for body (149 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 46px | 2.875rem | 400 | 56px | 0.23008px | p, strong, eds-text-styler, span |
| 42px | 2.625rem | 400 | 44px | -0.63008px | span |
| 36px | 2.25rem | 400 | 40px | 4px | p, span, br, h2 |
| 32px | 2rem | 500 | 40px | normal | span |
| 24px | 1.5rem | 400 | 32px | normal | p, andino-text-styler, slot, span |
| 20px | 1.25rem | 400 | 24px | 0.1px | andino-text-styler, slot, p, span |
| 18px | 1.125rem | 600 | 24px | 0.13504px | p, eds-text-styler, span, andino-text-styler |
| 16px | 1rem | 400 | normal | normal | html, head, meta, script |
| 14px | 0.875rem | 400 | 18px | 0.03504px | p, button, andino-icons, andino-icon-svg |
| 13.3333px | 0.8333rem | 400 | normal | normal | button, andino-icons, andino-icon-svg, svg |
| 12px | 0.75rem | 400 | 16px | 0.06px | span, p, andino-text-styler, slot |
| 10px | 0.625rem | 600 | 14px | 0.05008px | p |
| 9px | 0.5625rem | 400 | 12px | normal | p |

### Heading Scale

```css
h2 { font-size: 46px; font-weight: 400; line-height: 56px; }
h2 { font-size: 36px; font-weight: 400; line-height: 40px; }
h5 { font-size: 24px; font-weight: 400; line-height: 32px; }
h3 { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`400` (4451x), `600` (394x), `500` (124x), `700` (31x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-24 | 24px | 1.5rem |
| spacing-30 | 30px | 1.875rem |
| spacing-40 | 40px | 2.5rem |
| spacing-45 | 45px | 2.8125rem |
| spacing-58 | 58px | 3.625rem |
| spacing-64 | 64px | 4rem |
| spacing-69 | 69px | 4.3125rem |
| spacing-80 | 80px | 5rem |
| spacing-324 | 324px | 20.25rem |
| spacing-353 | 353px | 22.0625rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 4px | 67 |
| md | 8px | 20 |
| lg | 12px | 78 |
| lg | 16px | 6 |
| xl | 24px | 10 |
| full | 50px | 19 |
| full | 100px | 70 |

## Box Shadows

**sm** — blur: 4px
```css
box-shadow: rgba(0, 0, 0, 0.2) 0px 1px 4px 0px;
```

**sm** — blur: 4px
```css
box-shadow: rgba(0, 0, 0, 0.125) 0px 1px 4px 0px;
```

**md** — blur: 8px
```css
box-shadow: rgba(0, 0, 0, 0.2) 0px 2px 8px 0px;
```

**md** — blur: 7px
```css
box-shadow: rgba(0, 0, 0, 0.2) 0px 7px 7px -5px;
```

**lg** — blur: 16px
```css
box-shadow: rgba(0, 0, 0, 0.2) 0px 4px 16px 0px;
```

## CSS Custom Properties

### Colors

```css
--color-azul-entel-800: #001780;
--color-primary-bg-fill-current: #002eff;
--color-verde-eco-400: #71eec7;
--color-whatsapp-default: #25d366;
--color-primary-bg-fill-brand: #002eff;
--color-primary-bg-fill-hover: #4062ff;
--color-whatsapp-hover: #075e54;
--color-secondary-icon-default: #ff3d00;
--color-base-stroke-on-white: #0c0c0c;
--color-base-shadow-light: rgba(0, 0, 0, 0.1254901961);
--color-error-bg-fill-default: #db110a;
--color-neutral-10: #141414;
--color-neutral-bg-fill-hover: #66686c;
--color-tertiary-stroke-dark: #31ae87;
--color-primary-bg-stroke-default: #f3f5ff;
--color-whatsapp-bg-stroke-500: #042f2a;
--color-base-bg-surface-default-contrast: #ffffff;
--color-tertiary-icon-on-color: #21745a;
--color-business-stroke-default: #4c44b7;
--color-primary-stroke-hover: #4062ff;
--color-azul-negocios-600: #0c0477;
--color-azul-negocios-500: #10069f;
--color-whatsapp-bg-stroke-600: #0c5f55;
--color-naranjo-entel-600: #bf2e00;
--color-bg-xl: #ffffff;
--color-green-500: #1ea67b;
--color-neutral-bg-stroke-default: #d7d7d7;
--color-success-stroke-default: #1ea67b;
--color-neutral-7: #303030;
--color-base-icon-default: #0c0c0c;
--color-azul-negocios-300: #8783cf;
--color-tertiary-icon-default: #42e8b4;
--color-neutral-bg-fill-light: #e9e9e9;
--color-bg-l: #ffffff;
--color-primary-icon: #0022bf;
--color-neutral-stroke-disabled: #a4a4a6;
--color-secondary-stroke-default: #ff3d00;
--color-primary-icon-default: #002eff;
--color-text-default: #0c0c0c;
--color-warning-icon-default: #916802;
--color-neutral-stroke-light: #e9e9e9;
--color-primary-bg-stroke-selected: #bfcbff;
--color-azul-entel-600: #0022bf;
--color-neutral-bg-fill-default: #66686c;
--color-azul-entel-500: #002eff;
--color-error-stroke-default: #db110a;
--color-neutral-bg-fill-disabled: #e9e9e9;
--color-verde-eco-200: #d0f9ec;
--color-base-bg-stroke-default: #ffffff;
--color-primary-stroke-active: #002eff;
--color-primary-bg-fill-subtle-hover: #f3f5ff;
--color-verde-eco-800: #21745a;
--color-base-icon-on-color: #ffffff;
--color-primary-bg-stroke-hover: #f3f5ff;
--color-neutral-stroke-default: #66686c;
--color-neutral-5: #3b3d3f;
--color-base-illustration-white: #ffffff;
--color-azul-negocios-800: #08034f;
--color-neutral-bg-fill-dark: #212121;
--color-illustration-azul-dark: #001780;
--color-text-error-on-color: #db110a;
--color-tertiary-bg-fill-hover: #a0f3d9;
--color-neutral-bg-fill-subtle: #a4a4a6;
--border-radius-soft: 0.25rem;
--color-success-bg-stroke-default: #e6fffa;
--color-business-illustration: #10069f;
--color-red-300: #f1675a;
--color-primary-bg-stroke-pressed: #bfcbff;
--color-whatsapp-400: #128c7e;
--color-naranjo-entel-400: #ff6e40;
--color-business-bg-fill-default: #10069f;
--color-verde-eco-300: #a0f3d9;
--border-radius-medium: 1rem;
--color-error-stroke-on-color: #db110a;
--color-whatsapp-text-selected: #128c7e;
--color-text-link-pressed-button: #ffffff;
--color-whatsapp-bg-stroke-selected: #e9fbf0;
--color-tertiary-bg-stroke-default: #d0f9ec;
--color-text-on-color-important: #ffffff;
--color-primary-bg-fill-brand-default: #002eff;
--color-base-bg-fill-dark: #0c0c0c;
--color-neutral-1: #e9e9e9;
--color-whatsapp-bg-stroke-hover: #a8f0c3;
--border-radius-none: 0rem;
--color-whatsapp-050: #d0fbf6;
--color-neutral-0: #f7f7f7;
--color-text-placeholder-active: #a4a4a6;
--color-primary-bg-fill-default: #002eff;
--color-base-white: #ffffff;
--color-text-link-pressed-on-color: #0022bf;
--color-secondary-bg-fill-default: #ff3d00;
--color-yellow-200: #fbeabb;
--color-neutral-4: #66686c;
--color-green-200: #93ebcf;
--color-primary-bg-fill-light-default: #f3f5ff;
--color-neutral-bg-stroke-light: #f7f7f7;
--color-primary-icon-hover: #4062ff;
--border-radius-large: 1.5rem;
--color-primary-shadow-highlight: rgba(0, 0, 0, 0.1254901961);
--color-primary-bg-rare: #8097ff;
--color-neutral-9: #212121;
--color-base-icon-important: #ffffff;
--color-success-icon-on-color: #137e5d;
--color-azul-entel-100: #f3f5ff;
--color-neutral-3: #a4a4a6;
--border-radius-circle: 100%;
--color-bg-m: #ffffff;
--color-whatsapp-100: #7ceee1;
--color-base-black: #0c0c0c;
--color-neutral-bg-fill-selected: #3b3d3f;
--color-whatsapp-200: #0ebeaa;
--color-base-backdrop: #ffffff 50%;
--color-bg-s: #ffffff;
--color-warning-icon-light: #f5b207;
--color-bg-xs: #ffffff;
--color-azul-entel-300: #8097ff;
--color-success-stroke-on-color: #1ea67b;
--color-primary-bg-surface-default: #f3f5ff;
--color-whatsapp-300: #075e54;
--color-base-shadow: rgba(0, 0, 0, 0.1254901961);
--color-base-bg-default: #ffffff;
--color-tertiary-bg-fill-default: #42e8b4;
--color-neutral-stroke-dark: #303030;
--color-primary-stroke-default: #002eff;
--color-warning-bg-stroke-default: #fef9ec;
--color-base-bg-fill-on-color: #ffffff;
--color-green-100: #e6fffa;
--color-text-subtle: #66686c;
--color-text-important: #002eff;
--color-base-bg-stroke-focus: #ffffff;
--color-text-link-hover: #4062ff;
--color-verde-eco-500: #42e8b4;
--color-red-200: #fac7c2;
--color-primary-bg-fill-hover-light: #bfcbff;
--color-whatsapp-500: #25d366;
--color-warning-bg-fill-default: #f5b207;
--color-text-on-color: #ffffff;
--color-naranjo-entel-300: #ff9e80;
--color-tertiary-illustration: #42e8b4;
--color-whatsapp-selected: #128c7e;
--color-primary-bg-fill-light: #f3f5ff;
--color-success-bg-fill-default: #1ea67b;
--color-neutral-stroke-modal-default: #d7d7d7;
--color-neutral-icon-default: #66686c;
--color-text-success-default: #137e5d;
--color-text-link-pressed: #0022bf;
--color-azul-negocios-200: #c3c1e7;
--color-primary-bg-stroke-active: #f3f5ff;
--color-tertiary-stroke-default: #42e8b4;
--color-base-bg-skim: #ffffff;
--color-azul-entel-400: #4062ff;
--color-text-label-active: #002eff;
--color-business-bg-fill-subtle: #4c44b7;
--color-neutral-bg-fill-lighter: #f7f7f7;
--color-text-error-default: #db110a;
--color-primary-bg-fill-subtle: #bfcbff;
--color-whatsapp-text: #075e54;
--color-warning-stroke-default: #916802;
--color-primary-stroke-highlight: #bfcbff;
--color-base-stroke-focus: #ffffff;
--color-base-illustration-black: #0c0c0c;
--color-azul-negocios-400: #4c44b7;
--color-neutral-2: #d7d7d7;
--color-base-shadow-dark: #000000;
--color-red-500: #db110a;
--color-primary-bg-stroke-focus: #f3f5ff;
--color-secondary-bg-fill-subtle: #ff9e80;
--color-error-bg-stroke-default: #fef4f3;
--color-text-on-color-contrast: #ffffff;
--color-whatsapp-bg-stroke-300: #e9fbf0;
--color-base-bg-fill-default: #ffffff;
--color-primary-icon-on-color: #0022bf;
--color-primary-stroke-focus: #002eff;
--color-error-icon-default: #db110a;
--color-primary-bg-surface: #002eff;
--color-success-icon-default: #137e5d;
--color-primary-bg-fill-pressed: #0022bf;
--color-text-label-disabled: #bfcbff;
--color-base-bg-lifted: #ffffff;
--color-business-stroke-subtle: #c3c1e7;
--color-verde-eco-600: #31ae87;
--color-primary-illustration: #002eff;
--color-primary-bg-light-default: #f3f5ff;
--color-naranjo-entel-500: #ff3d00;
--color-yellow-100: #fef9ec;
--color-text-tertiary-default: #42e8b4;
--color-primary-stroke-pressed: #0022bf;
--color-tertiary-stroke-subtle: #71eec7;
--color-text-link-default: #002eff;
--color-whatsapp-bg-stroke-200: #a8f0c3;
--color-text-link-on-color: #ffffff;
--color-primary-stroke-light: #f3f5ff;
--color-warning-stroke-light: #916802;
--color-secondary-bg-stroke-default: #ffcfbf;
--color-tertiary-bg-fill-subtle: #a0f3d9;
--color-text-placeholder: #66686c;
--color-text-warning-default: #916802;
--color-neutral-bg-surface-default: #f7f7f7;
--color-yellow-700: #916802;
--color-neutral-6: #343537;
--color-whatsapp-bg-stroke-default: #f2fdf6;
--color-base-bg-floating: #ffffff;
--color-primary-illustration-light: #f3f5ff;
--color-red-700: #b40c06;
--color-neutral-stroke-modal-default-contrast: #d7d7d7;
--color-whatsapp-bg-stroke-400: #0b411f;
--color-whatsapp-bg-stroke-100: #f2fdf6;
--border-radius-tiny: 0.5rem;
--color-naranjo-entel-200: #ffcfbf;
--color-azul-entel-shadow: rgba(128, 151, 255, 0.5019607843);
--color-primary-ilustration: #002eff;
--color-neutral-icon-disabled: #a4a4a6;
--border-radius-full: 1000%;
--color-primary-bg-fill-dark: #001780;
--color-red-100: #fef4f3;
--border-radius-small: 0.75rem;
--color-base-stroke-on-color: #ffffff;
--color-text-disabled: #a4a4a6;
--color-base-bg-raised: #ffffff;
--color-neutral-stroke-subtle: #66686c;
--color-azul-entel-900: #000e4d;
--color-business-bg-stroke-default: #8783cf;
--color-neutral-8: #292929;
--color-primary-icon-dark: #001780;
--color-base-icon-dark: #0c0c0c;
--color-neutral-bg-stroke-disabled: #f7f7f7;
--color-naranjo-entel-800: #801e00;
--color-base-transparent: #ffffff 0%;
--color-light-box-bg: #353444;
--color-green-700: #137e5d;
--color-base-bg-surface-default: #ffffff;
--color-lightbox-bg: #353444;
--color-yellow-500: #f5b207;
--color-primary-stroke-filled: #002eff;
--color-azul-entel-200: #bfcbff;
--border-radius-rounded: 100px;
--color-text-default-contrast: #0c0c0c;
--color-error-icon-on-color: #db110a;
```

### Spacing

```css
--space-base: 1rem;
--space-m: 1.5rem;
--space-auto: auto;
--space-xxl: 3rem;
--space-xxs: 0.125rem;
--space-4xl: 5rem;
--space-3xl: 4rem;
--space-sm: 0.75rem;
--space-xl: 2.5rem;
--space-none: 0rem;
--space-l: 2rem;
--space-5xl: 6rem;
--space-6xl: 10rem;
--space-xs: 0.25rem;
--space-s: 0.5rem;
```

### Shadows

```css
--shadow-xs: 0 1px 2px 0 rgba(0, 0, 0, 0.2);
--shadow-m: 0 2px 8px 0 rgba(0, 0, 0, 0.2);
--shadow-xl: 0 4px 24px 0 rgba(0, 0, 0, 0.2);
--shadow-s: 0 1px 4px 0 rgba(0, 0, 0, 0.2);
--shadow-none: none;
--shadow-l: 0 3px 16px 0 rgba(0, 0, 0, 0.2);
```

### Other

```css
--motion-delay-300: 300ms;
--motion-duration-superslow: 800ms;
--motion-easing-easein: cubic-bezier(0.3, 0, 1, 1);
--motion-delay-500: 500ms;
--motion-duration-instant: 0ms;
--motion-delay-800: 800ms;
--motion-easing-easeinandout: cubic-bezier(0.3, 0, 0.4, 1);
--motion-delay-50: 50ms;
--motion-duration-gentle-01: 400ms;
--motion-easing-linear: cubic-bezier(0, 0, 1, 1);
--motion-duration-fast-02: 160ms;
--motion-duration-medium-02: 320ms;
--motion-delay-100: 100ms;
--motion-duration-medium-01: 240ms;
--motion-easing-easeout: cubic-bezier(0, 0, 0.4, 1);
--motion-duration-fast-01: 80ms;
--motion-duration-gentle-02: 560ms;
--motion-delay-400: 400ms;
--motion-delay-200: 200ms;
```

### Semantic

```css
success: [object Object];
warning: [object Object];
error: [object Object];
info: [object Object];
```

## Breakpoints

| Name | Value | Type |
|------|-------|------|
| 0px | 0px | min-width |
| xs | 320px | min-width |
| xs | 360px | min-width |
| xs | 375px | min-width |
| xs | 384px | min-width |
| 400px | 400px | min-width |
| sm | 425px | min-width |
| sm | 426px | min-width |
| sm | 476px | max-width |
| sm | 481px | min-width |
| sm | 516px | min-width |
| sm | 530px | max-width |
| 550px | 550px | max-width |
| 567px | 567px | min-width |
| sm | 576px | max-width |
| sm | 577px | min-width |
| sm | 600px | max-width |
| sm | 696px | min-width |
| md | 736px | min-width |
| md | 744px | min-width |
| md | 767px | max-width |
| md | 768px | min-width |
| md | 769px | min-width |
| 856px | 856px | min-width |
| 890px | 890px | min-width |
| 896px | 896px | max-width |
| 897px | 897px | min-width |
| 935px | 935px | min-width |
| lg | 960px | min-width |
| lg | 991px | max-width |
| lg | 992px | min-width |
| lg | 1023px | max-width |
| lg | 1024px | max-width |
| lg | 1025px | min-width |
| lg | 1070px | min-width |
| 1199px | 1199px | min-width |
| 1200px | 1200px | min-width |
| xl | 1280px | min-width |
| 1400px | 1400px | min-width |
| 1440px | 1440px | min-width |
| 1920px | 1920px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`

**Durations:** `0.15s`, `0.4s`, `0.2s`, `0.5s`, `0.3s`

### Common Transitions

```css
transition: all;
transition: opacity 0.15s linear;
transition: 0.4s;
transition: 0.2s ease-in-out;
transition: transform 0.4s;
transition: visibility 0.15s linear, opacity 0.15s linear;
transition: opacity 0.5s;
transition: transform;
transition: opacity 0.3s;
transition: background-image 0.3s;
```

### Keyframe Animations

**onetrust-fade-in**
```css
@keyframes onetrust-fade-in {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**slide-down-custom**
```css
@keyframes slide-down-custom {
  0% {  }
  100% { bottom: 0px; }
}
```

**slide-down-custom**
```css
@keyframes slide-down-custom {
  0% {  }
  100% { bottom: 0px; }
}
```

**loading**
```css
@keyframes loading {
  0% { background-position: 200% 0px; }
  100% { background-position: -200% 0px; }
}
```

**slide**
```css
@keyframes slide {
  0% { transform: translateX(-2rem) translateY(-50%) rotate(2deg); }
  100% { transform: translateX(20rem) translateY(-50%) rotate(2deg); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (142 instances)

```css
.button {
  background-color: rgb(0, 46, 255);
  color: rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (117 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 12px;
  box-shadow: rgba(0, 0, 0, 0.125) 0px 1px 4px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (5 instances)

```css
.input {
  color: rgb(12, 12, 12);
  border-radius: 0px;
  font-size: 16px;
  padding-top: 1px;
  padding-right: 2px;
}
```

### Links (325 instances)

```css
.link {
  color: rgb(12, 12, 12);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (66 instances)

```css
.navigatio {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
  box-shadow: rgba(0, 0, 0, 0.2) 0px 1px 4px 0px;
}
```

### Footer (125 instances)

```css
.foote {
  background-color: rgb(0, 46, 255);
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 14px;
}
```

### Modals (53 instances)

```css
.modal {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Dropdowns (119 instances)

```css
.dropdown {
  background-color: rgb(0, 46, 255);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.2) 0px 1px 4px 0px;
  border-color: rgb(255, 255, 255);
  padding-top: 0px;
}
```

### Badges (25 instances)

```css
.badge {
  background-color: rgb(255, 207, 191);
  color: rgb(12, 12, 12);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 4px;
}
```

### Tabs (8 instances)

```css
.tab {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 16px;
  border-color: rgb(0, 0, 0);
  border-radius: 0px;
}
```

### Accordions (32 instances)

```css
.accordion {
  background-color: rgb(0, 46, 255);
  color: rgb(0, 0, 0);
  font-size: 16px;
  padding-top: 0px;
  padding-right: 0px;
  border-color: rgb(0, 0, 0);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Card — 7 instances, 1 variant

**Variant 1** (7 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Card — 7 instances, 1 variant

**Variant 1** (7 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(12, 12, 12);
  padding: 0px 0px 0px 0px;
  border-radius: 12px;
  border: 1px solid rgb(233, 233, 233);
  font-size: 16px;
  font-weight: 400;
```

### Button — 11 instances, 1 variant

**Variant 1** (11 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 46, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 100px;
  border: 0px none rgb(0, 46, 255);
  font-size: 16px;
  font-weight: 600;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 16px 0px 64px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 6px 0px 20px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Card — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(12, 12, 12);
  padding: 0px 0px 0px 0px;
  border-radius: 12px;
  border: 1px solid rgb(233, 233, 233);
  font-size: 16px;
  font-weight: 400;
```

### Link — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(12, 12, 12);
  padding: 16px 16px 16px 16px;
  border-radius: 12px;
  border: 1px solid rgb(164, 164, 166);
  font-size: 16px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(66, 232, 180);
  color: rgb(0, 0, 0);
  padding: 12px 24px 12px 12px;
  border-radius: 100px;
  border: 0px outset rgb(0, 0, 0);
  font-size: 13.3333px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(12, 12, 12);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(12, 12, 12);
  font-size: 16px;
  font-weight: 600;
```

### Button — 9 instances, 3 variants

**Variant 1** (7 instances)

```css
  background: rgb(0, 46, 255);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px outset rgb(0, 0, 0);
  font-size: 24px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(66, 232, 180);
  padding: 0px 0px 0px 0px;
  border-radius: 2px;
  border: 0px none rgb(66, 232, 180);
  font-size: 14px;
  font-weight: 500;
```

**Variant 3** (1 instance)

```css
  background: rgb(66, 232, 180);
  color: rgb(25, 25, 25);
  padding: 12px 10px 12px 10px;
  border-radius: 20px;
  border: 1px solid rgb(66, 232, 180);
  font-size: 16px;
  font-weight: 600;
```

## Layout System

**9 grid containers** and **770 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1920px | 0px |
| 1140px | 0px |
| 100% | 12px |
| 1116px | 0px |
| 306px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 3-column | 5x |
| 2-column | 3x |
| 1-column | 1x |

### Grid Templates

```css
grid-template-columns: 272px 272px;
grid-template-columns: 272px 272px;
grid-template-columns: 618px 618px;
gap: 16px 12px;
grid-template-columns: 1216px;
gap: 24px;
grid-template-columns: 163.172px 889.656px 163.172px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 616x |
| column/nowrap | 129x |
| row/wrap | 25x |

**Gap values:** `12px`, `16px`, `16px 12px`, `24px`, `32px`, `4px`, `8px`, `8px normal`, `normal 8px`

## Accessibility (WCAG 2.1)

**Overall Score: 85%** — 22 passing, 4 failing color pairs

### Failing Color Pairs

| Foreground | Background | Ratio | Level | Used On |
|------------|------------|-------|-------|---------|
| `#a4a4a6` | `#e9e9e9` | 2.05:1 | FAIL | button (3x) |
| `#a4a4a6` | `#f7f7f7` | 2.32:1 | FAIL | button (1x) |

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#ffffff` | `#002eff` | 7.41:1 | AAA |
| `#002eff` | `#ffffff` | 7.41:1 | AAA |

## Design System Score

**Overall: 79/100 (Grade: C)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 50/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 85/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Good CSS variable tokenization

**Issues:**
- 4 font families — consider limiting to 2 (heading + body)
- 4 WCAG contrast failures
- 2243 !important rules — prefer specificity over overrides
- 94% of CSS is unused — consider purging
- 28118 duplicate CSS declarations

## Z-Index Map

**12 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1051,99999 | div.e.d.s.-.m.o.d.a.l.-.p.a.s.s.i.v.e._._.c.o.n.t.e.n.t. .c.o.l.-.1.2. .c.o.l.-.s.m.-.1.2. .c.o.l.-.m.d.-.1.2. .c.o.l.-.l.g.-.8. .c.o.l.-.x.l.-.8. .c.o.l.-.x.x.l.-.6, div.e.d.s.-.m.o.d.a.l.-.p.a.s.s.i.v.e._._.c.o.n.t.e.n.t. .c.o.l.-.1.2. .c.o.l.-.s.m.-.1.2. .c.o.l.-.m.d.-.1.2. .c.o.l.-.l.g.-.8. .c.o.l.-.x.l.-.8. .c.o.l.-.x.x.l.-.6, div.e.d.s.-.m.o.d.a.l.-.p.a.s.s.i.v.e._._.c.o.n.t.e.n.t. .c.o.l.-.1.2. .c.o.l.-.s.m.-.1.2. .c.o.l.-.m.d.-.1.2. .c.o.l.-.l.g.-.8. .c.o.l.-.x.l.-.8. .c.o.l.-.x.x.l.-.6 |
| dropdown | 999,999 | eds-fab |
| sticky | 10,20 | div.m.e.n.u.-.e.n.t.e.l, div.s.w.i.p.e.r.-.b.u.t.t.o.n.-.p.r.e.v, div.s.w.i.p.e.r.-.b.u.t.t.o.n.-.n.e.x.t |
| base | -1000,9 | span.s.w.i.p.e.r.-.n.o.t.i.f.i.c.a.t.i.o.n, span.s.w.i.p.e.r.-.n.o.t.i.f.i.c.a.t.i.o.n, span.s.w.i.p.e.r.-.n.o.t.i.f.i.c.a.t.i.o.n |

**Issues:**
- [object Object]

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| OpenDyslexic | self-hosted | bold, normal | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 7 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:2 (7x)

## Motion Language

**Feel:** smooth · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |

### Easing Families

- **linear** (12 uses) — `linear`
- **ease-in-out** (29 uses) — `ease`

## Component Anatomy

### card — 22 instances

**Slots:** media
**Sizes:** md

### button — 22 instances

**Slots:** label
**Variants:** link
**Sizes:** xs

| variant | count | sample label |
|---|---|---|
| link | 11 | Conocer más |
| default | 11 | ¿Quieres contratar? |

### link — 4 instances

**Sizes:** small

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **conocer** (7)
- **ir** (2)
- **quieres** (2)
- **servicios** (2)
- **consultar** (1)
- **descargar** (1)
- **gestiona** (1)
- **conoce** (1)

### Button Copy Patterns

- "conocer más" (7×)
- "¿quieres contratar?" (2×)
- "consultar información" (1×)
- "ir a recargar" (1×)
- "ir a pagar" (1×)
- "descargar la app" (1×)
- "gestiona tu internet fibra

revisa recomendaciones para tu conexión." (1×)
- "conoce tu servicio móvil

explora consejos para tener la mejor experiencia." (1×)
- "centro de ayuda

explora las preguntas frecuentes." (1×)
- "canales de atención

conoce cómo contactarnos para brindarte asistencia." (1×)

### Sample Headings

> Aprovecha dctos. por pocos días
> +Entel
> PVC Roaming
> Recargas
> Pago fácil
> Aprovecha dctos. por pocos días
> +Entel
> PVC Roaming
> Recargas
> Pago fácil

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Times` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
