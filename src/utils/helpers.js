// Utilitários para formatação e helpers gerais

// Formatação de data
export const formatDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
};

// Formato ISO YYYY-MM-DD para uso em input date
export const formatDateISO = (date) => {
  if (!date) return '';
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Data de hoje em formato ISO
export const getTodayISO = () => {
  return formatDateISO(new Date());
};

// Formatação de horário
export const formatTime = (date) => {
  if (!date) return '';
  const d = new Date(date);
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

// Formatação de duração em segundos para string legível
export const formatDuration = (seconds) => {
  if (!seconds) return '0min';
  
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes}min`;
  }
  return `${minutes}min`;
};

// Converter duração string "HH:MM:SS" para segundos
export const durationToSeconds = (timeString) => {
  const parts = timeString.split(':').map(Number);
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  return 0;
};

// Nomes dos dias da semana
export const WEEK_DAYS = {
  monday: 'Segunda',
  tuesday: 'Terça',
  wednesday: 'Quarta',
  thursday: 'Quinta',
  friday: 'Sexta',
  saturday: 'Sábado',
  sunday: 'Domingo'
};

export const WEEK_DAYS_FULL = {
  monday: 'Segunda-feira',
  tuesday: 'Terça-feira',
  wednesday: 'Quarta-feira',
  thursday: 'Quinta-feira',
  friday: 'Sexta-feira',
  saturday: 'Sábado',
  sunday: 'Domingo'
};

// Obter dia da semana atual
export const getTodayWeekDay = () => {
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const today = new Date().getDay();
  return days[today];
};

// Tipos de treino
export const WORKOUT_TYPES = {
  musculacao: 'Musculação',
  cardio: 'Cardio',
  esporte: 'Esporte',
  misto: 'Misto'
};

export const WORKOUT_TYPE_ICONS = {
  musculacao: '🏋️',
  cardio: '🏃',
  esporte: '⚽',
  misto: '💪'
};

// Grupos musculares disponíveis
export const MUSCLE_GROUPS = [
  'Peitoral',
  'Costas',
  'Pernas',
  'Ombros',
  'Bíceps',
  'Tríceps',
  'Abdômen',
  'Glúteos',
  'Panturrilha',
  'Cardio',
  'Corpo Todo'
];

// Validação de email simples
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Validação de telefone brasileiro
export const isValidPhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length >= 10 && cleaned.length <= 11;
};

// Formatar telefone
export const formatPhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 11) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`;
  }
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)}-${cleaned.slice(6)}`;
  }
  return phone;
};

// Gerar ID único
export const generateId = (prefix = 'id') => {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Calcular sequência de dias (streak)
export const calculateStreak = (workoutHistory) => {
  if (!workoutHistory || workoutHistory.length === 0) return 0;
  
  // Ordenar por data decrescente
  const sorted = [...workoutHistory]
    .filter(h => h.completed)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  
  if (sorted.length === 0) return 0;
  
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  for (let i = 0; i < sorted.length; i++) {
    const workoutDate = new Date(sorted[i].date);
    workoutDate.setHours(0, 0, 0, 0);
    
    const expectedDate = new Date(today);
    expectedDate.setDate(today.getDate() - streak);
    
    if (workoutDate.getTime() === expectedDate.getTime()) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
};

// Calcular tempo total de treino na semana
export const calculateWeeklyDuration = (workoutHistory) => {
  const today = new Date();
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
  
  return workoutHistory
    .filter(h => {
      const workoutDate = new Date(h.date);
      return workoutDate >= weekAgo && workoutDate <= today && h.completed;
    })
    .reduce((total, h) => total + (h.duration || 0), 0);
};

// Calcular total de treinos no mês
export const calculateMonthlyWorkouts = (workoutHistory) => {
  const today = new Date();
  const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  
  return workoutHistory.filter(h => {
    const workoutDate = new Date(h.date);
    return workoutDate >= firstDayOfMonth && workoutDate <= today && h.completed;
  }).length;
};

export default {
  formatDate,
  formatDateISO,
  getTodayISO,
  formatTime,
  formatDuration,
  durationToSeconds,
  WEEK_DAYS,
  WEEK_DAYS_FULL,
  getTodayWeekDay,
  WORKOUT_TYPES,
  WORKOUT_TYPE_ICONS,
  MUSCLE_GROUPS,
  isValidEmail,
  isValidPhone,
  formatPhone,
  generateId,
  calculateStreak,
  calculateWeeklyDuration,
  calculateMonthlyWorkouts
};
