import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useHabits } from '../contexts/HabitContext';
import { useToast } from '../contexts/ToastContext';
import type { Habit } from '../types';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Loading } from '../components/ui/Loading';
import { Modal } from '../components/ui/Modal';
import { FiPlus, FiEdit, FiTrash, FiEye, FiFilter } from 'react-icons/fi';
import { formatDate } from '../utils/helpers';

export const Habits = () => {
  const { habits, loading, fetchHabits, deleteHabit } = useHabits();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState<
    'all' | 'active' | 'paused' | 'completed'
  >('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    habit: Habit | null;
  }>({ isOpen: false, habit: null });

  useEffect(() => {
    fetchHabits();
  }, [fetchHabits]);

  const handleDelete = async () => {
    if (!deleteModal.habit) return;

    try {
      await deleteHabit(deleteModal.habit.id);
      showToast('Hábito deletado com sucesso!', 'success');
      setDeleteModal({ isOpen: false, habit: null });
    } catch (error: any) {
      showToast(error.message || 'Erro ao deletar hábito', 'error');
    }
  };

  const categories = Array.from(
    new Set(habits.map((h) => h.category).filter(Boolean))
  );

  const filteredHabits = habits.filter((habit) => {
    if (filterStatus !== 'all' && habit.status !== filterStatus) {
      return false;
    }
    if (
      filterCategory !== 'all' &&
      habit.category !== filterCategory
    ) {
      return false;
    }
    return true;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loading size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Meus Hábitos</h1>
          <p className="text-gray-600 mt-1">
            Gerencie e acompanhe seus hábitos
          </p>
        </div>
        <Link to="/habits/new">
          <Button>
            <FiPlus className="w-5 h-5" />
            Novo Hábito
          </Button>
        </Link>
      </div>

      {/* Filters */}
      {(categories.length > 0 || habits.length > 0) && (
        <Card>
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <FiFilter className="w-5 h-5 text-gray-600" />
              <span className="font-medium text-gray-700">Filtros:</span>
            </div>

            <select
              value={filterStatus}
              onChange={(e) =>
                setFilterStatus(
                  e.target.value as 'all' | 'active' | 'paused' | 'completed'
                )
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-purple"
            >
              <option value="all">Todos os Status</option>
              <option value="active">Ativo</option>
              <option value="paused">Pausado</option>
              <option value="completed">Concluído</option>
            </select>

            {categories.length > 0 && (
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-purple"
              >
                <option value="all">Todas as Categorias</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            )}

            {(filterStatus !== 'all' || filterCategory !== 'all') && (
              <Button
                variant="outline"
                onClick={() => {
                  setFilterStatus('all');
                  setFilterCategory('all');
                }}
              >
                Limpar Filtros
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* Habits Grid */}
      {filteredHabits.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">
              {habits.length === 0
                ? 'Você ainda não tem hábitos criados.'
                : 'Nenhum hábito encontrado com os filtros selecionados.'}
            </p>
            {habits.length === 0 && (
              <Link to="/habits/new">
                <Button>
                  <FiPlus className="w-5 h-5" />
                  Criar Primeiro Hábito
                </Button>
              </Link>
            )}
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHabits.map((habit) => (
            <Card key={habit.id} hover className="flex flex-col">
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-1">
                      {habit.title}
                    </h3>
                    {habit.category && (
                      <span className="inline-block px-2 py-1 bg-primary-purple/10 text-primary-purple text-xs font-medium rounded">
                        {habit.category}
                      </span>
                    )}
                  </div>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded ${
                      habit.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : habit.status === 'paused'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {habit.status === 'active'
                      ? 'Ativo'
                      : habit.status === 'paused'
                      ? 'Pausado'
                      : 'Concluído'}
                  </span>
                </div>

                {habit.description && (
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {habit.description}
                  </p>
                )}

                <p className="text-xs text-gray-500">
                  Iniciado em: {formatDate(habit.start_date)}
                </p>
              </div>

              <div className="flex gap-2 mt-4 pt-4 border-t">
                <Link
                  to={`/habits/${habit.id}`}
                  className="flex-1"
                >
                  <Button variant="outline" className="w-full">
                    <FiEye className="w-4 h-4" />
                    Ver
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  onClick={() => navigate(`/habits/${habit.id}/edit`)}
                  className="flex-1"
                >
                  <FiEdit className="w-4 h-4" />
                  Editar
                </Button>
                <Button
                  variant="danger"
                  onClick={() =>
                    setDeleteModal({ isOpen: true, habit })
                  }
                >
                  <FiTrash className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, habit: null })}
        title="Confirmar Exclusão"
      >
        <p className="text-gray-700 mb-6">
          Tem certeza que deseja excluir o hábito "{deleteModal.habit?.title}"?
          Esta ação não pode ser desfeita.
        </p>
        <div className="flex gap-3 justify-end">
          <Button
            variant="outline"
            onClick={() => setDeleteModal({ isOpen: false, habit: null })}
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


