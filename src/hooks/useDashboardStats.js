import { useState, useEffect } from 'react';
import * as metricasService from '../services/metricasService.js';

/**
 * useDashboardStats Hook
 * Extracts data fetching and business calculations from the UI layer.
 * Complies with Architecture Rule I (SoC).
 */
export function useDashboardStats(user) {
    const [stats, setStats] = useState({
        totalHorasMes: 0,
        promedioDiario: 0,
        diasTrabajados: 0,
        jornadaMax: 0,
        progreso: { current: 0, target: 40, percentage: 0 },
        grafico: [],
        eficiencia: '0%'
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!user) return;

        setLoading(true);
        Promise.all([
            metricasService.getStatsTiempo(user.id),
            metricasService.getProgresoSemanal(user.id),
            metricasService.getGraficoProductividad(user.id),
        ])
            .then(([statsRes, progresoRes, graficoRes]) => {
                const firstError = [statsRes, progresoRes, graficoRes].find((r) => r.error);
                if (firstError?.error) {
                    setError(firstError.error);
                    setLoading(false);
                    return;
                }

                const statsData = statsRes.data;

                // Business logic moved to service/logic layer
                const eficiencia = statsData.diasTrabajados > 0
                    ? `${((statsData.totalHorasMes / (statsData.diasTrabajados * 8)) * 100).toFixed(0)}%`
                    : '0%';

                setStats({
                    ...statsData,
                    progreso: progresoRes.data,
                    grafico: graficoRes.data,
                    eficiencia
                });
                setLoading(false);
            })
            .catch((err) => {
                setError('Error al cargar métricas del dashboard');
                setLoading(false);
            });
    }, [user]);

    return { stats, loading, error, setError };
}
