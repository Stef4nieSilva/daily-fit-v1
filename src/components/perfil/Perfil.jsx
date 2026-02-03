import React from 'react';
import { User, Mail, Phone, TrendingUp, Flame, Clock } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { calculateStreak, calculateWeeklyDuration, formatDuration, formatPhone } from '../../utils/helpers';
import Header from '../layout/Header';

const Perfil = () => {
  const { user, workoutHistory, config } = useApp();
  
  const completedHistory = workoutHistory.filter(h => h.completed);
  const streak = calculateStreak(completedHistory);
  const weeklyDuration = calculateWeeklyDuration(completedHistory);
  const totalDuration = completedHistory.reduce((sum, h) => sum + (h.duration || 0), 0);

  return (
    <div className="pb-20 bg-dark-bg min-h-screen">
      <Header title="Perfil" subtitle="Suas informações e estatísticas" />

      <div className="px-6 py-6 space-y-6">
        {/* Dados pessoais */}
        <div className="bg-dark-surface p-6 rounded-xl border border-dark-border">
          <h3 className="text-lg font-semibold mb-4">Dados Pessoais</h3>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-dark-bg p-3 rounded-lg">
                <User className="text-primary" size={20} />
              </div>
              <div>
                <div className="text-xs text-gray-400">Nome</div>
                <div className="font-medium">{user?.name || '-'}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-dark-bg p-3 rounded-lg">
                <Mail className="text-primary" size={20} />
              </div>
              <div>
                <div className="text-xs text-gray-400">Email</div>
                <div className="font-medium">{user?.email || '-'}</div>
              </div>
            </div>

            {user?.phone && (
              <div className="flex items-center gap-3">
                <div className="bg-dark-bg p-3 rounded-lg">
                  <Phone className="text-primary" size={20} />
                </div>
                <div>
                  <div className="text-xs text-gray-400">Telefone</div>
                  <div className="font-medium">{formatPhone(user.phone)}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Estatísticas gerais */}
        <div className="bg-dark-surface p-6 rounded-xl border border-dark-border">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="text-primary" size={20} />
            Estatísticas Gerais
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-dark-bg p-4 rounded-lg text-center">
              <div className="text-3xl font-bold text-primary mb-1">
                {completedHistory.length}
              </div>
              <div className="text-xs text-gray-400">Total de treinos</div>
            </div>

            <div className="bg-dark-bg p-4 rounded-lg text-center">
              <div className="text-3xl font-bold text-orange-500 mb-1 flex items-center justify-center gap-1">
                <Flame size={20} />
                {streak}
              </div>
              <div className="text-xs text-gray-400">Maior sequência</div>
            </div>

            <div className="bg-dark-bg p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-green-500 mb-1 flex items-center justify-center gap-1">
                <Clock size={18} />
                {formatDuration(totalDuration)}
              </div>
              <div className="text-xs text-gray-400">Tempo total</div>
            </div>

            <div className="bg-dark-bg p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-blue-500 mb-1">
                {formatDuration(weeklyDuration)}
              </div>
              <div className="text-xs text-gray-400">Esta semana</div>
            </div>
          </div>
        </div>

        {/* Configurações */}
        <div className="bg-dark-surface p-6 rounded-xl border border-dark-border">
          <h3 className="text-lg font-semibold mb-4">Configurações</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-300">Dias de treino na semana</span>
              <span className="font-semibold text-primary">{config?.weeklyWorkoutDays || 0}</span>
            </div>
            
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-300">Meta de hidratação</span>
              <span className="font-semibold text-blue-500">{(config?.hydrationGoal || 0) / 1000}L</span>
            </div>

            <div className="flex justify-between items-center py-2">
              <span className="text-gray-300">Tamanho do copo</span>
              <span className="font-semibold">{config?.glassSize || 0}ml</span>
            </div>
          </div>
        </div>

        {/* Info da versão */}
        <div className="text-center text-gray-500 text-xs pt-4">
          Daily Fit v1.0.0 MVP
        </div>
      </div>
    </div>
  );
};

export default Perfil;
