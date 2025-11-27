import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { useToast } from '../contexts/ToastContext';
import type { Habit, HabitTracking, StreakData } from '../types';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Loading } from '../components/ui/Loading';
import { Modal } from '../components/ui/Modal';
import {
  FiEdit,
  FiTrash,
  FiCalendar,
  FiTrendingUp,
  FiCheck,
  FiX,
} from 'react-icons/fi';
import { formatDate, formatDateISO } from '../utils/helpers';
import { startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from 'date-fns';
import { useHabits } from '../contexts/HabitContext';

export const HabitDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { deleteHabit } = useHabits();

  const [habit, setHabit] = useState<Habit | null>(null);
  const [streaks, setStreaks] = useState<StreakData | null>(null);
  const [trackings, setTrackings] = useState<HabitTracking[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  useEffect(() => {
    if (id) {
      loadData();
    }
  }, [id]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [habitRes, streaksRes] = await Promise.all([
        api.get<Habit>(`/habits/${id}`),
        api.get<StreakData>(`/dashboard/streaks/${id}`),
      ]);

      setHabit(habitRes.data);
      setStreaks(streaksRes.data);

      // Load trackings for current month
      loadMonthTrackings();
    } catch (error: any) {
      showToast(error.response?.data?.error || 'Erro ao carregar hábito', 'error');
      navigate('/habits');
    } finally {
      setLoading(false);
    }
  };

  const loadMonthTrackings = async () => {
    if (!id) return;

    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);
    const days = eachDayOfInterval({ start, end });

    // Load tracking for each day of the month
    const trackingPromises = days.map(async (day) => {
      const dateStr = formatDateISO(day);
      try {
        const res = await api.get<HabitTracking>(
          `/habits/${id}/track/${dateStr}`
        );
        return res.data;
      } catch {
        return null;
      }
    });

    const results = await Promise.all(trackingPromises);
    setTrackings(results.filter(Boolean) as HabitTracking[]);
  };

  useEffect(() => {
    loadMonthTrackings();
  }, [currentMonth, id]);

  const handleToggleTracking = async (date: Date) => {
    if (!id) return;

    const dateStr = formatDateISO(date);
    const existing = trackings.find(
      (t) => t.date === dateStr || new Date(t.date).toISOString().split('T')[0] === dateStr
    );

    const completed = existing ? !existing.completed : true;

    try {
      await api.post(`/habits/${id}/track`, {
        date: dateStr,
        completed,
      });

      showToast(
        completed
          ? 'Hábito marcado como concluído!'
          : 'Hábito desmarcado.',
        'success'
      );

      loadMonthTrackings();
      if (streaks) {
        const streaksRes = await api.get<StreakData>(`/dashboard/streaks/${id}`);
        setStreaks(streaksRes.data);
      }
    } catch (error: any) {
      showToast(
        error.response?.data?.error || 'Erro ao atualizar tracking',
        'error'
      );
    }
  };

  const handleDelete = async () => {
    if (!id) return;

    try {
      await deleteHabit(parseInt(id));
      showToast('Hábito deletado com sucesso!', 'success');
      navigate('/habits');
    } catch (error: any) {
      showToast(error.message || 'Erro ao deletar hábito', 'error');
    }
  };

  const isTracked = (date: Date): HabitTracking | undefined => {
    const dateStr = formatDateISO(date);
    return trackings.find(
      (t) => t.date === dateStr || new Date(t.date).toISOString().split('T')[0] === dateStr
    );
  };

  const isCompleted = (date: Date): boolean => {
    const tracking = isTracked(date);
    return tracking ? tracking.completed : false;
  };

  const getCalendarDays = () => {
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);
    const days = eachDayOfInterval({ start, end });

    // Add empty cells for days before month starts
    const startDay = start.getDay();
    const emptyDays = Array(startDay).fill(null);

    return [...emptyDays, ...days];
  };

  const previousMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1)
    );
  };

  const nextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1)
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loading size="lg" />
      </div>
    );
  }

  if (!habit) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Hábito não encontrado.</p>
      </div>
    );
  }

  const calendarDays = getCalendarDays();
  const monthName = currentMonth.toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <Link
            to="/habits"
            className="text-primary-purple hover:text-primary-purple-dark text-sm font-medium mb-2 inline-block"
          >
            ← Voltar para Hábitos
          </Link>
          <h1 className="text-3xl font-bold text-gray-800">{habit.title}</h1>
          {habit.description && (
            <p className="text-gray-600 mt-1">{habit.description}</p>
          )}
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => navigate(`/habits/${habit.id}/edit`)}
          >
            <FiEdit className="w-5 h-5" />
            Editar
          </Button>
          <Button
            variant="danger"
            onClick={() => setDeleteModal(true)}
          >
            <FiTrash className="w-5 h-5" />
            Excluir
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Habit Info */}
        <Card>
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Informações
          </h2>
          <div className="space-y-3">
            {habit.category && (
              <div>
                <span className="text-sm text-gray-600">Categoria</span>
                <p className="font-medium">{habit.category}</p>
              </div>
            )}
            <div>
              <span className="text-sm text-gray-600">Status</span>
              <p className="font-medium">
                {habit.status === 'active'
                  ? 'Ativo'
                  : habit.status === 'paused'
                  ? 'Pausado'
                  : 'Concluído'}
              </p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Data de Início</span>
              <p className="font-medium">{formatDate(habit.start_date)}</p>
            </div>
            {streaks && (
              <>
                <div className="pt-3 border-t">
                  <div className="flex items-center gap-2 text-primary-purple mb-2">
                    <FiTrendingUp className="w-5 h-5" />
                    <span className="font-bold">Sequências</span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <span className="text-sm text-gray-600">
                        Sequência Atual
                      </span>
                      <p className="text-2xl font-bold">{streaks.currentStreak} dias</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">
                        Maior Sequência
                      </span>
                      <p className="text-2xl font-bold">{streaks.longestStreak} dias</p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </Card>

        {/* Calendar */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <FiCalendar className="w-5 h-5" />
              {monthName.charAt(0).toUpperCase() + monthName.slice(1)}
            </h2>
            <div className="flex gap-2">
              <Button variant="outline" onClick={previousMonth}>
                ←
              </Button>
              <Button
                variant="outline"
                onClick={() => setCurrentMonth(new Date())}
              >
                Hoje
              </Button>
              <Button variant="outline" onClick={nextMonth}>
                →
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((day) => (
              <div
                key={day}
                className="text-center text-sm font-medium text-gray-600 py-2"
              >
                {day}
              </div>
            ))}
            {calendarDays.map((day, index) => {
              if (!day) {
                return <div key={`empty-${index}`} />;
              }

              const tracked = isTracked(day);
              const completed = isCompleted(day);
              const today = isSameDay(day, new Date());
              const isPast = day < new Date() && !today;

              return (
                <button
                  key={day.toISOString()}
                  onClick={() => handleToggleTracking(day)}
                  disabled={!isPast && !today}
                  className={`
                    aspect-square rounded-lg transition-all
                    ${completed
                      ? 'bg-green-500 text-white hover:bg-green-600'
                      : tracked
                      ? 'bg-red-200 text-red-800 hover:bg-red-300'
                      : isPast || today
                      ? 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      : 'bg-gray-50 text-gray-400 cursor-not-allowed'}
                    ${today ? 'ring-2 ring-primary-purple' : ''}
                    flex items-center justify-center
                  `}
                  title={formatDate(day)}
                >
                  {completed ? (
                    <FiCheck className="w-5 h-5" />
                  ) : tracked ? (
                    <FiX className="w-5 h-5" />
                  ) : (
                    <span>{day.getDate()}</span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded" />
              <span>Completo</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-200 rounded" />
              <span>Não completo</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gray-100 rounded ring-2 ring-primary-purple" />
              <span>Hoje</span>
            </div>
          </div>
        </Card>
      </div>

      <Modal
        isOpen={deleteModal}
        onClose={() => setDeleteModal(false)}
        title="Confirmar Exclusão"
      >
        <p className="text-gray-700 mb-6">
          Tem certeza que deseja excluir o hábito "{habit.title}"? Esta ação
          não pode ser desfeita.
        </p>
        <div className="flex gap-3 justify-end">
          <Button
            variant="outline"
            onClick={() => setDeleteModal(false)}
          >
            Cancelar
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Excluir
          </Button>
        </div>
      </Modal>
    </div>
  );
};

