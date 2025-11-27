import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import type { DashboardOverview, HabitStat, BestDay } from '../types';
import { Card } from '../components/ui/Card';
import { Loading } from '../components/ui/Loading';
import { FiTrendingUp, FiCalendar, FiTarget, FiArrowRight } from 'react-icons/fi';
import { getDayName } from '../utils/helpers';

export const Dashboard = () => {
  const [overview, setOverview] = useState<DashboardOverview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOverview();
  }, []);

  const fetchOverview = async () => {
    try {
      const response = await api.get<DashboardOverview>('/dashboard/overview');
      setOverview(response.data);
    } catch (error) {
      console.error('Erro ao carregar dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loading size="lg" />
      </div>
    );
  }

  if (!overview) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Erro ao carregar dados do dashboard.</p>
      </div>
    );
  }

  const totalHabits = overview.habits.length;
  const avgCompletion =
    totalHabits > 0
      ? overview.habits.reduce((acc, h) => acc + h.completion_percent, 0) /
        totalHabits
      : 0;

  const topHabits = [...overview.habits]
    .sort((a, b) => b.completion_percent - a.completion_percent)
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600 mt-1">Visão geral dos seus hábitos</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="gradient-primary text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Total de Hábitos</p>
              <p className="text-3xl font-bold mt-1">{totalHabits}</p>
            </div>
            <FiCalendar className="w-12 h-12 text-white/80" />
          </div>
        </Card>

        <Card className="bg-primary-blue text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Taxa Média</p>
              <p className="text-3xl font-bold mt-1">
                {avgCompletion.toFixed(1)}%
              </p>
            </div>
            <FiTarget className="w-12 h-12 text-white/80" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Melhor Dia</p>
              <p className="text-3xl font-bold mt-1">
                {overview.bestDays.length > 0
                  ? getDayName(overview.bestDays[0].dow)
                  : '-'}
              </p>
            </div>
            <FiTrendingUp className="w-12 h-12 text-white/80" />
          </div>
        </Card>
      </div>

      {/* Top Habits */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">
              Hábitos com Melhor Performance
            </h2>
            <Link
              to="/habits"
              className="text-primary-purple hover:text-primary-purple-dark text-sm font-medium"
            >
              Ver todos
            </Link>
          </div>
          <div className="space-y-4">
            {topHabits.length > 0 ? (
              topHabits.map((habit) => (
                <div key={habit.habit_id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-800">
                      {habit.title}
                    </span>
                    <span className="text-sm font-bold text-primary-purple">
                      {habit.completion_percent}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="gradient-primary h-2 rounded-full transition-all"
                      style={{
                        width: `${habit.completion_percent}%`,
                      }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p>Nenhum hábito encontrado.</p>
                <Link
                  to="/habits/new"
                  className="text-primary-purple hover:text-primary-purple-dark font-medium mt-2 inline-block"
                >
                  Criar primeiro hábito
                </Link>
              </div>
            )}
          </div>
        </Card>

        {/* Best Days */}
        <Card>
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Melhores Dias da Semana
          </h2>
          <div className="space-y-3">
            {overview.bestDays.length > 0 ? (
              overview.bestDays.map((day) => {
                const percentage =
                  day.total > 0 ? (day.completed_count / day.total) * 100 : 0;
                return (
                  <div key={day.dow} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-800">
                        {getDayName(day.dow)}
                      </span>
                      <span className="text-sm text-gray-600">
                        {day.completed_count}/{day.total} completos
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary-blue h-2 rounded-full transition-all"
                        style={{
                          width: `${percentage}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-gray-500 text-center py-4">
                Ainda não há dados suficientes
              </p>
            )}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="bg-gradient-to-r from-primary-purple to-primary-blue text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold mb-2">
              Pronto para criar um novo hábito?
            </h3>
            <p className="text-white/80">
              Comece sua jornada de desenvolvimento pessoal hoje mesmo
            </p>
          </div>
          <Link to="/habits/new">
            <button className="bg-white text-primary-purple px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center gap-2">
              Criar Hábito
              <FiArrowRight />
            </button>
          </Link>
        </div>
      </Card>
    </div>
  );
};


