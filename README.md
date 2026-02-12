# 🕒 Control Horario App - MVP

Una aplicación web moderna y profesional diseñada para la gestión y control de jornadas laborales, permitiendo a los usuarios registrar sus entradas, salidas, pausas y visualizar métricas financieras clave.

## 🚀 Características Principales

-   **Gestión de Autenticación**: Registro e inicio de sesión seguro mediante **Supabase Auth**.
-   **Control de Jornadas**: Registro preciso de inicio, pausa y fin de jornada con cálculo automático de horas.
-   **Dashboard de Productividad**: Visualización de horas totales, promedio diario, días trabajados y feriados próximos (API Integration).
-   **Identidad Visual**: Marca renovada con logo premium y layout optimizado (Visual Feedback).
-   **Sincronización Automática**: Integración profunda con Supabase y APIs externas.
-   **Diseño Responsive**: Interfaz optimizada para dispositivos móviles, tablets y desktop.
-   **Iconografía Profesional**: Uso de la librería `lucide-react` para una estética premium y consistente.

## 🛠️ Tech Stack

-   **Frontend**: React (Vite)
-   **Routing**: React Router DOM v7
-   **Backend & Auth**: Supabase
-   **Estilos**: CSS nativo (Variables semánticas y diseño atómico)
-   **Gráficos**: Recharts
-   **Iconos**: Lucide React

## 🏗️ Arquitectura del Sistema

```mermaid
graph TD
    User((Usuario)) <--> Frontend[Frontend React/Vite]
    Frontend <--> Router[React Router DOM]
    Router <--> Pages[Vistas / Páginas]
    Pages <--> Components[Componentes Atómicos]
    Pages <--> Hooks[Custom Hooks]
    Hooks <--> Services[Servicios de API]
    Services <--> SupabaseSDK[Supabase SDK]
    SupabaseSDK <-->|Auth| Auth[Supabase Auth]
    SupabaseSDK <-->|Data| DB[(PostgreSQL Database)]
    DB <--> Policies[Row Level Security]
```

## 📊 Modelo de Datos

```mermaid
erDiagram
    USERS ||--o{ JORNADAS : "realiza"
    USERS ||--o{ ESTADISTICAS_PRODUCTIVIDAD : "actualiza (vía Trigger)"

    USERS {
        uuid id PK
        string email
    }

    JORNADAS {
        uuid id PK
        uuid user_id FK
        date fecha
        timestamp hora_inicio
        timestamp hora_pausa
        timestamp hora_fin
        decimal horas_trabajadas
        string estado "activa | pausada | finalizada"
    }

    ESTADISTICAS_PRODUCTIVIDAD {
        uuid id PK
        uuid user_id FK
        decimal total_horas_mes
        decimal promedio_diario
        int dias_trabajados
        decimal jornada_max
        date periodo
    }
```

## ⚙️ Configuración e Instalación

### Requisitos Previos

-   Node.js (v18 o superior)
-   Cuenta en [Supabase](https://supabase.com/)

### Pasos para el Setup Local

1.  **Clonar el repositorio**:
    ```bash
    git clone <url-del-repositorio>
    cd aaqa
    ```

2.  **Instalar dependencias**:
    ```bash
    npm install
    ```

3.  **Configurar variables de entorno**:
    Crea un archivo `.env` en la raíz basado en `.env.example`:
    ```env
    VITE_SUPABASE_URL=tu_url_de_supabase
    VITE_SUPABASE_ANON_KEY=tu_anon_key_de_supabase
    ```

4.  **Iniciar el servidor de desarrollo**:
    ```bash
    npm run dev
    ```

## 🤖 RPSoft Agent Skills (Multi-Agent Architecture)

Este proyecto utiliza **Agent Skills** para garantizar que tanto los desarrolladores como los agentes de IA (como Antigravity) sigan los mismos estándares de calidad y diseño de forma automática.

### Skills Configurados (`.agent/skills/`)

1.  **[rpsoft-ui](file:///.agent/skills/rpsoft-ui/skill.md)**:
    -   **Propósito**: Estandarizar la interfaz visual.
    -   **Reglas**: Uso obligatorio de variables en `src/styles/variables.css`, arquitectura atómica de componentes, y principios de diseño premium (glassmorphism, micro-animaciones).
    -   **DoD**: Responsive, sin errores de consola y 100% tokenizado.

2.  **[rpsoft-supabase](file:///.agent/skills/rpsoft-supabase/skill.md)**:
    -   **Propósito**: Garantizar la integridad y seguridad de la base de datos.
    -   **Reglas**: Naming en `snake_case`, uso de UUIDs, RLS (Row Level Security) obligatorio en todas las tablas y auditoría de políticas.

Estas skills permiten que el agente sea proactivo en la detección de errores (ej. colores hardcodeados o lógica mezclada en la UI) y proponga refactorizaciones alineadas con el "backbone" del sistema.

## 🤝 Coordinación Multi-Agente (Secciones 4 y 5)

Este proyecto demuestra flujos de trabajo paralelos y coordinación entre agentes:
- **API Task**: Integración de [Nager.Date](https://date.nager.at/) para planificación de descansos.
- **UI Task**: Implementación de feedback visual y branding dinámico.
- **Debug Task**: Resolución guiada de errores de integración (ver [debug-log-v2.md](file:///d:/aaqa/docs/debug-log-v2.md)).

## 📁 Estructura del Proyecto

```text
src/
├── components/     # Componentes reutilizables (Atómicos)
├── context/        # Context Providers (Auth, Jornada)
├── hooks/          # React Hooks personalizados
├── pages/          # Vistas principales de la aplicación
├── services/       # Integración con Supabase y lógica de negocio
├── styles/         # CSS Global y variables de diseño
└── utils/          # Helpers y constantes
```

## 📜 Scripts Disponibles

-   `npm run dev`: Inicia el servidor de desarrollo con Vite.
-   `npm run build`: Genera el bundle de producción.
-   `npm run preview`: Previsualiza la versión de producción localmente.

---
Proyecto desarrollado como parte del **Sprint 0 - MVP**.
