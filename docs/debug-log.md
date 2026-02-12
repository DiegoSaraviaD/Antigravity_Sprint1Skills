# Debug Log — Sprint 1

Este log documenta los ajustes y correcciones realizados durante la implementación de las Skills de RPSoft.

## 1. UI: Resiliencia Visual en MetricCard
- **Bug**: Las tarjetas de métricas se sentían planas y no reaccionaban a la interacción del usuario.
- **Solución**: Se implementó un estado de hover con elevación (`translateY`) y un brillo sutil (`shadow-glow-primary`) siguiendo la nueva `rpsoft-ui` skill. Se añadió `backdrop-filter` para un efecto premium.
- **Archivo**: [MetricCard.css](file:///d:/aaqa/src/components/Dashboard/MetricCard.css)

## 2. Seguridad: Verificación de RLS (Supabase)
- **Bug**: Potencial riesgo de seguridad si las tablas nuevas no tienen RLS habilitado.
- **Acción**: Debido a restricciones de permisos en el entorno del agente, se solicita al usuario verificar que la tabla `estadisticas_productividad` tenga RLS habilitado.
- **Comando Sugerido**:
```sql
ALTER TABLE public.estadisticas_productividad ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access" ON public.estadisticas_productividad FOR SELECT USING (true);
```

## 3. UI: Consistencia de Tokens
- **Bug**: Algunos componentes podrían estar usando valores hardcodeados en lugar de variables.
- **Acción**: Auditoría parcial de `styles/variables.css` para asegurar que el violeta (`#8b5cf6`) sea el acento principal.
