import * as metricasService from '../services/metricasService.js';
import * as holidayService from '../services/holidayService.js';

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
        eficiencia: '0%',
        feriados: []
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
            holidayService.getHolidays('PE')
        ])
            .then(([statsRes, progresoRes, graficoRes, holidayRes]) => {
                const firstError = [statsRes, progresoRes, graficoRes, holidayRes].find((r) => r.error);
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
                    eficiencia,
                    feriados: holidayRes.data.slice(0, 3) // Only show next 3 holidays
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
