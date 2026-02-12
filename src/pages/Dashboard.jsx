import React, { useState, useEffect } from 'react';
import {
    Clock,
    Calendar,
    Zap,
    TrendingUp,
    History,
    BarChart2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import MetricCard from '../components/dashboard/MetricCard.jsx';
import ProductivityChart from '../components/dashboard/ProductivityChart.jsx';
import Loading from '../components/common/Loading.jsx';
import Alert from '../components/common/Alert.jsx';
import * as metricasService from '../services/metricasService.js';
import './Dashboard.css';

import { useDashboardStats } from '../hooks/useDashboardStats.js';

/**
 * Dashboard page — time control and productivity overview.
 */
export default function Dashboard() {
    const { user } = useAuth();
    const { stats, loading, error, setError } = useDashboardStats(user);

    if (loading) {
        return (
            <div className="dashboard">
                <Loading size="lg" text="Cargando dashboard..." />
            </div>
        );
    }

    return (
        <div className="dashboard">
            <div className="dashboard__header">
                <h1>Dashboard</h1>
                <p>Resumen de control horario y productividad</p>
            </div>

            {error && <Alert message={error} type="warning" onClose={() => setError(null)} />}

            <div className="dashboard__grid">
                {/* ... existing cards ... */}
                <MetricCard
                    // I'll keep the existing cards and add the holidays section below
                    title="Horas del Mes"
                    value={`${stats.totalHorasMes.toFixed(1)}h`}
                    color="primary"
                    Icon={Clock}
                />
                <MetricCard
                    title="Promedio Diario"
                    value={`${stats.promedioDiario.toFixed(1)}h`}
                    subtitle="Horas por día trabajado"
                    color="secondary"
                    Icon={TrendingUp}
                />
                <MetricCard
                    title="Días Trabajados"
                    value={`${stats.diasTrabajados}`}
                    subtitle="En el mes actual"
                    color="info"
                    Icon={Calendar}
                />
                <MetricCard
                    title="Jornada Máxima"
                    value={`${stats.jornadaMax.toFixed(1)}h`}
                    subtitle="Récord personal"
                    color="accent"
                    Icon={Zap}
                />
                <MetricCard
                    title="Carga Semanal"
                    value={`${stats.progreso.current.toFixed(1)}h`}
                    trend={`${stats.progreso.percentage.toFixed(0)}%`}
                    trendDirection={stats.progreso.percentage >= 80 ? 'up' : 'neutral'}
                    subtitle={`Meta: ${stats.progreso.target}h`}
                    color="success"
                    Icon={BarChart2}
                />
                <MetricCard
                    title="Eficiencia"
                    value={stats.eficiencia}
                    subtitle="Vs jornada de 8h"
                    color="warning"
                    Icon={History}
                />
            </div>

            <div className="dashboard__sections">
                <div className="dashboard__chart-section">
                    <ProductivityChart data={stats.grafico} />
                </div>

                <div className="dashboard__holidays-section">
                    <Card className="holidays-card">
                        <div className="holidays-card__header">
                            <h3>Próximos Feriados</h3>
                            <Calendar size={18} />
                        </div>
                        <div className="holidays-card__list">
                            {stats.feriados.length > 0 ? (
                                stats.feriados.map((f, i) => (
                                    <div key={i} className="holiday-item">
                                        <div className="holiday-item__date">
                                            {new Date(f.date).toLocaleDateString('es-PE', { day: '2-digit', month: 'short' })}
                                        </div>
                                        <div className="holiday-item__name">{f.localName}</div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-muted">No hay feriados próximos</p>
                            )}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
