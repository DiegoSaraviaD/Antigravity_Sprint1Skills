---
name: rpsoft-supabase
description: Estándares de base de datos y seguridad para Supabase en RPSoft.
---

# RPSoft Supabase Skill

Esta skill define la arquitectura de datos y seguridad para garantizar que el backend sea sólido y escalable.

## Convenciones de Datos
- **Naming**: Todas las tablas y campos deben usar `snake_case`.
- **Primary Keys**: Usa `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`.
- **Timestamps**: Todas las tablas deben tener `created_at` y `updated_at` (con triggers para actualización automática).
- **Relaciones**: Usa Foreign Keys explícitas con integridad referencial.

## Seguridad y RLS (Row Level Security)
- **RLS Obligatorio**: Todas las tablas deben tener RLS habilitado (`ALTER TABLE name ENABLE ROW LEVEL SECURITY`).
- **Políticas Base**:
    - `SELECT`: Filtrar por `auth.uid() = user_id` a menos que sea data pública.
    - `INSERT/UPDATE`: Validar propiedad de los datos mediante `auth.uid()`.
- **Service Role**: Nunca uses la `service_role_key` en el cliente frontend.

## Checklist de Seguridad
- [ ] RLS habilitado en todas las tablas.
- [ ] Políticas de RLS verificadas con el rol `anon` y `authenticated`.
- [ ] Variables de entorno (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) configuradas correctamente.
- [ ] No hay secretos en el código fuente.

## Ejemplo de Esquema (SQL)
```sql
CREATE TABLE public.ejemplo (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users NOT NULL,
  titulo text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Triggers de actualización automática
CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.ejemplo 
FOR EACH ROW EXECUTE FUNCTION moddatetime('updated_at');

-- RLS
ALTER TABLE public.ejemplo ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can only access their own data" ON public.ejemplo
  FOR ALL USING (auth.uid() = user_id);
```
