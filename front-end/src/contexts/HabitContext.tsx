import { createContext, useContext, useState, ReactNode, useCallback, useMemo } from 'react';
import api from '../services/api';
import type { Habit, HabitFormData } from '../types';

interface HabitContextType {
  habits: Habit[];
  loading: boolean;
  error: string | null;
  fetchHabits: () => Promise<void>;
  createHabit: (data: HabitFormData) => Promise<Habit>;
  updateHabit: (id: number, data: Partial<HabitFormData>) => Promise<Habit>;
  deleteHabit: (id: number) => Promise<void>;
  getHabit: (id: number) => Promise<Habit>;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export const HabitProvider = ({ children }: { children: ReactNode }) => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchHabits = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get<Habit[]>('/habits');
      setHabits(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao carregar hábitos');
    } finally {
      setLoading(false);
    }
  }, []);

  const createHabit = useCallback(async (data: HabitFormData): Promise<Habit> => {
    setError(null);
    try {
      const response = await api.post<Habit>('/habits', data);
      setHabits((prev) => [response.data, ...prev]);
      return response.data;
    } catch (err: any) {
      const errorMsg = err.response?.data?.error || 'Erro ao criar hábito';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  }, []);

  const updateHabit = useCallback(async (id: number, data: Partial<HabitFormData>): Promise<Habit> => {
    setError(null);
    try {
      const response = await api.put<Habit>(`/habits/${id}`, data);
      setHabits((prev) =>
        prev.map((habit) => (habit.id === id ? response.data : habit))
      );
      return response.data;
    } catch (err: any) {
      const errorMsg = err.response?.data?.error || 'Erro ao atualizar hábito';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  }, []);

  const deleteHabit = useCallback(async (id: number): Promise<void> => {
    setError(null);
    try {
      await api.delete(`/habits/${id}`);
      setHabits((prev) => prev.filter((habit) => habit.id !== id));
    } catch (err: any) {
      const errorMsg = err.response?.data?.error || 'Erro ao deletar hábito';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  }, []);

  const getHabit = useCallback(async (id: number): Promise<Habit> => {
    setError(null);
    try {
      const response = await api.get<Habit>(`/habits/${id}`);
      return response.data;
    } catch (err: any) {
      const errorMsg = err.response?.data?.error || 'Erro ao carregar hábito';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  }, []);

  const contextValue = useMemo(() => ({
    habits,
    loading,
    error,
    fetchHabits,
    createHabit,
    updateHabit,
    deleteHabit,
    getHabit,
  }), [habits, loading, error, fetchHabits, createHabit, updateHabit, deleteHabit, getHabit]);

  return (
    <HabitContext.Provider value={contextValue}>
      {children}
    </HabitContext.Provider>
  );
};

export const useHabits = () => {
  const context = useContext(HabitContext);
  if (context === undefined) {
    throw new Error('useHabits must be used within a HabitProvider');
  }
  return context;
};


