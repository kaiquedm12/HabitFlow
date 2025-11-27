import { useState, useEffect, FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useHabits } from '../contexts/HabitContext';
import { useToast } from '../contexts/ToastContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Loading } from '../components/ui/Loading';
import type { HabitFormData } from '../types';
import { formatDateISO } from '../utils/helpers';

export const HabitForm = () => {
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  const { createHabit, updateHabit, getHabit } = useHabits();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [loadingHabit, setLoadingHabit] = useState(isEdit);
  const [formData, setFormData] = useState<HabitFormData>({
    title: '',
    description: '',
    category: '',
    frequency: { type: 'daily' },
    start_date: formatDateISO(new Date()),
    status: 'active',
  });

  useEffect(() => {
    if (isEdit && id) {
      loadHabit();
    }
  }, [id, isEdit]);

  const loadHabit = async () => {
    try {
      setLoadingHabit(true);
      const habit = await getHabit(parseInt(id!));
      setFormData({
        title: habit.title,
        description: habit.description || '',
        category: habit.category || '',
        frequency: habit.frequency || { type: 'daily' },
        start_date: habit.start_date,
        status: habit.status,
      });
    } catch (error: any) {
      showToast(error.message || 'Erro ao carregar hábito', 'error');
      navigate('/habits');
    } finally {
      setLoadingHabit(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      showToast('O título é obrigatório', 'error');
      return;
    }

    setLoading(true);
    try {
      const data: HabitFormData = {
        ...formData,
        description: formData.description || undefined,
        category: formData.category || undefined,
      };

      if (isEdit && id) {
        await updateHabit(parseInt(id), data);
        showToast('Hábito atualizado com sucesso!', 'success');
      } else {
        await createHabit(data);
        showToast('Hábito criado com sucesso!', 'success');
      }
      navigate('/habits');
    } catch (error: any) {
      showToast(error.message || 'Erro ao salvar hábito', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (loadingHabit) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loading size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
          {isEdit ? 'Editar Hábito' : 'Novo Hábito'}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          {isEdit
            ? 'Atualize as informações do seu hábito'
            : 'Crie um novo hábito para acompanhar'}
        </p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Título *"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            placeholder="Ex: Exercitar-se 30 minutos"
            required
            disabled={loading}
          />

          <Textarea
            label="Descrição"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            placeholder="Descreva seu hábito..."
            rows={4}
            disabled={loading}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Categoria"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              placeholder="Ex: Saúde, Trabalho, Estudo"
              disabled={loading}
            />

            <Input
              label="Data de Início *"
              type="date"
              value={formData.start_date}
              onChange={(e) =>
                setFormData({ ...formData, start_date: e.target.value })
              }
              required
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Frequência
            </label>
            <select
              value={formData.frequency?.type || 'daily'}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  frequency: { type: e.target.value as 'daily' | 'weekly' },
                })
              }
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-purple dark:focus:ring-primary-blue bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
              disabled={loading}
            >
              <option value="daily">Diário</option>
              <option value="weekly">Semanal</option>
            </select>
          </div>

          {isEdit && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Status
              </label>
              <select
                value={formData.status || 'active'}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value as 'active' | 'paused' | 'completed',
                  })
                }
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-purple dark:focus:ring-primary-blue bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
                disabled={loading}
              >
                <option value="active">Ativo</option>
                <option value="paused">Pausado</option>
                <option value="completed">Concluído</option>
              </select>
            </div>
          )}

          <div className="flex gap-3 justify-end pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/habits')}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button type="submit" loading={loading}>
              {isEdit ? 'Atualizar' : 'Criar'} Hábito
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};


