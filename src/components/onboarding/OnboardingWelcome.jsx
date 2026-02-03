import React from 'react';
import { Dumbbell } from 'lucide-react';

const OnboardingWelcome = ({ onNext }) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-dark-bg">
      <div className="max-w-md w-full text-center animate-fade-in">
        <div className="mb-8 flex justify-center">
          <div className="bg-primary rounded-full p-6">
            <Dumbbell size={48} className="text-white" />
          </div>
        </div>
        
        <h1 className="text-4xl font-bold mb-4">Daily Fit</h1>
        <p className="text-gray-400 text-lg mb-8">
          Seu controle completo de treino, hábitos e evolução física
        </p>
        
        <div className="space-y-4 mb-12 text-left bg-dark-surface p-6 rounded-xl">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🏋️</span>
            <div>
              <h3 className="font-semibold mb-1">Planeje seus treinos</h3>
              <p className="text-sm text-gray-400">
                Crie treinos personalizados para cada dia da semana
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="text-2xl">📊</span>
            <div>
              <h3 className="font-semibold mb-1">Acompanhe seu progresso</h3>
              <p className="text-sm text-gray-400">
                Veja sua evolução com gráficos e estatísticas
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="text-2xl">💧</span>
            <div>
              <h3 className="font-semibold mb-1">Controle seus hábitos</h3>
              <p className="text-sm text-gray-400">
                Registre hidratação e suplementação diária
              </p>
            </div>
          </div>
        </div>
        
        <button
          onClick={onNext}
          className="w-full bg-primary hover:bg-primary-hover text-white font-semibold py-4 px-6 rounded-xl transition-colors"
        >
          Começar
        </button>
      </div>
    </div>
  );
};

export default OnboardingWelcome;
