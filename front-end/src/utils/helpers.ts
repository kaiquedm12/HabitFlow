import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale/pt-BR';

export const formatDate = (date: string | Date): string => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, 'dd/MM/yyyy', { locale: ptBR });
  } catch {
    return date.toString();
  }
};

export const formatDateISO = (date: Date): string => {
  return format(date, 'yyyy-MM-dd');
};

export const getTodayISO = (): string => {
  return formatDateISO(new Date());
};

export const getDayName = (dayOfWeek: number): string => {
  const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  return days[dayOfWeek] || '';
};

export const getMonthName = (date: Date): string => {
  return format(date, 'MMMM yyyy', { locale: ptBR });
};

