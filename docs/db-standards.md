# Estándares de Base de Datos RPSoft

Este documento centraliza las reglas de oro para el manejo de Supabase en proyectos RPSoft.

## 1. Estructura de Tablas
- Nombres en plural (`usuarios`, `jornadas`).
- Campos `created_at` y `updated_at` obligatorios.
- Soft Delete preferido (columna `deleted_at`) sobre borrado físico en datos críticos.

## 2. Seguridad (RLS)
El principio de "Privilegio Mínimo" rige nuestras políticas.
- Por defecto, denegar todo.
- Habilitar acceso por rol (`authenticated`).
- Usar `check` para validaciones de datos complejas.

## 3. Manejo de Migraciones
- Todas las alteraciones de esquema deben documentarse en archivos de migración SQL.
- No realizar cambios directos desde el Dashboard de Supabase en producción.

## 4. Conexión desde el Cliente
- Usar el singleton `src/services/supabase.js`.
- El manejo de errores debe ser centralizado para capturar fallos de red o permisos.
