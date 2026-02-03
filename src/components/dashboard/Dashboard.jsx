import React from 'react';
import { Play, Flame, Clock, TrendingUp, Calendar as CalendarIcon } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import {
  getTodayWeekDay,
  WEEK_DAYS_FULL,
  WORKOUT_TYPE_ICONS,
  WORKOUT_TYPES,
  calculateStreak,
  calculateWeeklyDuration,
  calculateMonthlyWorkouts,
  formatDuration
} from '../../utils/helpers';

const Dashboard = ({ onStartWorkout }) => {
  const { user, workouts, workoutHistory, config } = useApp();
  
  const todayWeekDay = getTodayWeekDay();
  const todayWorkout = workouts.find(w => w.dayOfWeek === todayWeekDay);
  
  // Calcular estatísticas
  const streak = calculateStreak(workoutHistory);
  const weeklyDuration = calculateWeeklyDuration(workoutHistory);
  const monthlyWorkouts = calculateMonthlyWorkouts(workoutHistory);
  const weeklyGoal = config?.weeklyWorkoutDays || 5;
  
  // Treinos completados na semana
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay() + 1); // Segunda-feira
  weekStart.setHours(0, 0, 0, 0);
  
  const weeklyCompletedWorkouts = workoutHistory.filter(h => {
    const workoutDate = new Date(h.date);
    return workoutDate >= weekStart && workoutDate <= now && h.completed;
  }).length;

  return (
    <div className="pb-20 bg-dark-bg min-h-screen">
      {/* Header com saudação */}
      <div className="bg-gradient-to-b from-dark-surface to-dark-bg px-6 py-8">
        <h1 className="text-2xl font-bold mb-1">
          Olá, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <p className="text-gray-400">
          {WEEK_DAYS_FULL[todayWeekDay]}
        </p>
      </div>

      <div className="px-6 space-y-6">
        {/* Card Treinar Hoje */}
        {todayWorkout ? (
          <div className="bg-gradient-to-br from-primary to-primary-hover p-6 rounded-2xl shadow-lg animate-slide-in">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-3xl">{WORKOUT_TYPE_ICONS[todayWorkout.type]}</span>
                  <span className="text-white/80 text-sm font-medium uppercase tracking-wide">
                    {WORKOUT_TYPES[todayWorkout.type]}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">
                  {todayWorkout.name}
                </h2>
                <p className="text-white/80 text-sm">
                  {todayWorkout.exercises?.length || 0} exercícios
                </p>
              </div>
            </div>
            
            <button
              onClick={() => onStartWorkout(todayWorkout)}
              className="w-full bg-white text-primary font-bold py-4 px-6 rounded-xl hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
            >
              <Play size={20} fill="currentColor" />
              Iniciar Treino
            </button>
          </div>
        ) : (
          <div className="bg-dark-surface p-6 rounded-2xl border border-dark-border">
            <div className="text-center py-4">
              <CalendarIcon className="mx-auto mb-3 text-gray-500" size={48} />
              <h3 className="text-lg font-semibold mb-2">Nenhum treino hoje</h3>
              <p className="text-gray-400 text-sm">
                Aproveite para descansar ou adicione um treino para hoje
              </p>
            </div>
          </div>
        )}

        {/* Resumo da Semana */}
        <div className="bg-dark-surface p-6 rounded-2xl border border-dark-border">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp size={20} className="text-primary" />
            Resumo da Semana
          </h3>
          
          <div className="grid grid-cols-3 gap-4">
            {/* Treinos */}
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-1">
                {weeklyCompletedWorkouts}/{weeklyGoal}
              </div>
              <div className="text-xs text-gray-400">Treinos</div>
            </div>
            
            {/* Sequência */}
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-500 mb-1 flex items-center justify-center gap-1">
                <Flame size={24} />
                {streak}
              </div>
              <div className="text-xs text-gray-400">Dias seguidos</div>
            </div>
            
            {/* Tempo */}
            <div className="text-center">
              <div className="text-3xl font-bold text-green-500 mb-1 flex items-center justify-center gap-1">
                <Clock size={20} />
                <span className="text-2xl">{formatDuration(weeklyDuration)}</span>
              </div>
              <div className="text-xs text-gray-400">Tempo total</div>
            </div>
          </div>

          {/* Barra de progresso */}
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Meta semanal</span>
              <span className="font-semibold">
                {Math.round((weeklyCompletedWorkouts / weeklyGoal) * 100)}%
              </span>
            </div>
            <div className="h-2 bg-dark-bg rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-primary-light rounded-full transition-all duration-500"
                style={{ width: `${Math.min((weeklyCompletedWorkouts / weeklyGoal) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Últimos Treinos */}
        {workoutHistory.length > 0 && (
          <div className="bg-dark-surface p-6 rounded-2xl border border-dark-border">
            <h3 className="text-lg font-semibold mb-4">Últimos Treinos</h3>
            <div className="space-y-3">
              {workoutHistory
                .filter(h => h.completed)
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .slice(0, 5)
                .map(history => {
                  const workout = workouts.find(w => w.id === history.workoutId);
                  return (
                    <div
                      key={history.id}
                      className="flex items-center justify-between py-3 border-b border-dark-border last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">
                          {workout ? WORKOUT_TYPE_ICONS[workout.type] : '💪'}
                        </span>
                        <div>
                          <div className="font-medium">
                            {workout?.name || 'Treino'}
                          </div>
                          <div className="text-sm text-gray-400">
                            {new Date(history.date).toLocaleDateString('pt-BR')} • {formatDuration(history.duration)}
                          </div>
                        </div>
                      </div>
                      <div className="text-green-500 text-xl">✓</div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* Estatística do Mês */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-dark-surface p-5 rounded-xl border border-dark-border">
            <div className="text-primary text-3xl font-bold mb-1">
              {monthlyWorkouts}
            </div>
            <div className="text-sm text-gray-400">Treinos no mês</div>
          </div>
          
          <div className="bg-dark-surface p-5 rounded-xl border border-dark-border">
            <div className="text-primary text-3xl font-bold mb-1">
              {workoutHistory.length}
            </div>
            <div className="text-sm text-gray-400">Total de treinos</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
