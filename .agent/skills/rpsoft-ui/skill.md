---
name: rpsoft-ui
description: Estándares de interfaz y diseño para proyectos RPSoft.
---

# RPSoft UI Skill

Esta skill define cómo se deben construir las interfaces en RPSoft para garantizar consistencia y "vibe" premium.

## Stack Tecnológico
- **Core**: React 19 / JavaScript (ESM)
- **Styling**: Vanilla CSS con Custom Properties (Variables)
- **Icons**: Lucide React
- **Charts**: Recharts

## Reglas de UI (The Vibe)

### 1. Sistema de Tokens
NUNCA uses colores hardcodeados. Usa siempre las variables definidas en `src/styles/variables.css`.
- Fondos: `--color-bg-primary`, `--color-bg-secondary`, `--color-bg-surface`
- Acentos: `--color-accent-primary` (Violeta), `--color-accent-secondary` (Indigo)
- Semántica: `--color-success`, `--color-danger`, `--color-warning`

### 2. Layout Dashboard
- Sidebar: Ancho fijo de `260px` (`--sidebar-width`).
- Header: Altura fija de `64px` (`--header-height`).
- Espaciado: Usa la escala `--space-1` a `--space-16`.

### 3. Componentización
- Si un elemento tiene más de 20 líneas de código visual, EXTRÁELO.
- Todos los componentes deben ser resilientes: manejar `Loading`, `Error` y `Empty`.

### 4. Estética Premium
- Usa `glassmorphism` sutil para overlays y cards.
- Implementa micro-animaciones con transiciones de variables CSS (`--transition-base`).
- Bordes redondeados: Predomina `--radius-lg` (14px) para contenedores principales.

## DoD UI (Definition of Done)
- [ ] No hay errores ni warnings en la consola.
- [ ] El componente es responsive (móvil y desktop).
- [ ] Se utilizan exclusivamente variables CSS para colores y espaciado.
- [ ] Los estados de carga y error están implementados.
