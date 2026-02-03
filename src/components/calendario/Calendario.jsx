import React from 'react';
import { Flame } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { calculateStreak, formatDuration, WORKOUT_TYPE_ICONS } from '../../utils/helpers';
import Header from '../layout/Header';

const Calendario = () => {
  const { workoutHistory, workouts, calculateMonthlyWorkouts } = useApp();
  
  const completedHistory = workoutHistory.filter(h => h.completed);
  const streak = calculateStreak(completedHistory);
  const monthlyCount = calculateMonthlyWorkouts ? calculateMonthlyWorkouts(completedHistory) : 0;

  return (
    <div className="pb-20 bg-dark-bg min-h-screen">
      <Header title="Calendário" subtitle="Histórico de treinos" />

      <div className="px-6 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-dark-surface p-5 rounded-xl border border-dark-border text-center">
            <div className="text-orange-500 text-3xl font-bold mb-1 flex items-center justify-center gap-1">
              <Flame size={24} />
              {streak}
            </div>
            <div className="text-sm text-gray-400">Dias seguidos</div>
          </div>
          
          <div className="bg-dark-surface p-5 rounded-xl border border-dark-border text-center">
            <div className="text-primary text-3xl font-bold mb-1">{monthlyCount}</div>
            <div className="text-sm text-gray-400">Treinos no mês</div>
          </div>
        </div>

        {/* Histórico */}
        <div className="bg-dark-surface p-6 rounded-xl border border-dark-border">
          <h3 className="text-lg font-semibold mb-4">Histórico Completo</h3>
          
          {completedHistory.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <div className="text-4xl mb-3">📅</div>
              <p>Nenhum treino realizado ainda</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {completedHistory
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .map(history => {
                  const workout = workouts.find(w => w.id === history.workoutId);
                  const date = new Date(history.date);
                  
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
                          <div className="font-medium">{workout?.name || 'Treino'}</div>
                          <div className="text-sm text-gray-400">
                            {date.toLocaleDateString('pt-BR', { 
                              day: '2-digit', 
                              month: 'short', 
                              year: 'numeric' 
                            })} • {formatDuration(history.duration)}
                          </div>
                        </div>
                      </div>
                      <div className="text-green-500 text-xl">✓</div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Calendario;
