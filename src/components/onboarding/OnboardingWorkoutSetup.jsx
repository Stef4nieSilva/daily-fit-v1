import React, { useState } from 'react';
import { Calendar, Activity } from 'lucide-react';
import { WEEK_DAYS_FULL, WORKOUT_TYPES, WORKOUT_TYPE_ICONS } from '../../utils/helpers';

const OnboardingWorkoutSetup = ({ onNext, onBack, userData }) => {
  const [weeklyDays, setWeeklyDays] = useState(5);
  const [selectedDays, setSelectedDays] = useState({
    monday: true,
    tuesday: true,
    wednesday: true,
    thursday: true,
    friday: true,
    saturday: false,
    sunday: false
  });
  const [workoutTypes, setWorkoutTypes] = useState({
    monday: 'musculacao',
    tuesday: 'musculacao',
    wednesday: 'cardio',
    thursday: 'musculacao',
    friday: 'musculacao',
    saturday: null,
    sunday: null
  });
  const [step, setStep] = useState(1); // 1: quantos dias, 2: configurar dias

  const daysArray = Object.keys(WEEK_DAYS_FULL);

  const handleDaysChange = (value) => {
    const days = parseInt(value);
    setWeeklyDays(days);
    
    // Auto-selecionar os primeiros N dias da semana
    const newSelectedDays = {};
    daysArray.forEach((day, index) => {
      newSelectedDays[day] = index < days;
    });
    setSelectedDays(newSelectedDays);
  };

  const toggleDay = (day) => {
    setSelectedDays(prev => ({ ...prev, [day]: !prev[day] }));
    
    // Se desmarcar um dia, remove o tipo de treino
    if (selectedDays[day]) {
      setWorkoutTypes(prev => ({ ...prev, [day]: null }));
    } else {
      // Se marcar, define como musculação por padrão
      setWorkoutTypes(prev => ({ ...prev, [day]: 'musculacao' }));
    }
  };

  const handleWorkoutTypeChange = (day, type) => {
    setWorkoutTypes(prev => ({ ...prev, [day]: type }));
  };

  const handleContinue = () => {
    if (step === 1) {
      setStep(2);
    } else {
      // Preparar dados para enviar
      const workoutSchedule = {};
      Object.keys(selectedDays).forEach(day => {
        workoutSchedule[day] = selectedDays[day] ? workoutTypes[day] : null;
      });
      
      onNext({
        weeklyWorkoutDays: Object.values(selectedDays).filter(Boolean).length,
        workoutSchedule
      });
    }
  };

  const selectedCount = Object.values(selectedDays).filter(Boolean).length;
  const canContinue = step === 1 || (step === 2 && selectedCount > 0);

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-dark-bg">
      <div className="max-w-2xl w-full animate-slide-in">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Configuração de Treinos</h1>
          <p className="text-gray-400">
            {step === 1 
              ? 'Quantos dias por semana você pretende treinar?'
              : 'Configure o tipo de treino para cada dia'
            }
          </p>
        </div>

        {step === 1 ? (
          /* STEP 1: Quantos dias */
          <div className="bg-dark-surface p-8 rounded-xl">
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="text-primary" size={24} />
              <span className="text-lg font-medium">Dias de treino na semana</span>
            </div>
            
            <div className="flex items-center gap-6 mb-8">
              <input
                type="range"
                min="1"
                max="7"
                value={weeklyDays}
                onChange={(e) => handleDaysChange(e.target.value)}
                className="flex-1 h-2 bg-dark-border rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="text-4xl font-bold text-primary w-16 text-center">
                {weeklyDays}
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {daysArray.map((day, index) => (
                <div
                  key={day}
                  className={`text-center p-3 rounded-lg transition-colors ${
                    index < weeklyDays
                      ? 'bg-primary text-white'
                      : 'bg-dark-bg text-gray-500'
                  }`}
                >
                  <div className="text-xs font-medium">
                    {WEEK_DAYS_FULL[day].substring(0, 3)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* STEP 2: Configurar tipos de treino */
          <div className="space-y-4">
            {daysArray.map(day => (
              <div
                key={day}
                className={`bg-dark-surface p-4 rounded-xl transition-all ${
                  selectedDays[day] ? 'opacity-100' : 'opacity-50'
                }`}
              >
                <div className="flex items-center gap-4 mb-3">
                  <input
                    type="checkbox"
                    checked={selectedDays[day]}
                    onChange={() => toggleDay(day)}
                    className="w-5 h-5 rounded accent-primary cursor-pointer"
                  />
                  <span className="font-medium text-lg flex-1">
                    {WEEK_DAYS_FULL[day]}
                  </span>
                </div>
                
                {selectedDays[day] && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 ml-9">
                    {Object.keys(WORKOUT_TYPES).map(type => (
                      <button
                        key={type}
                        onClick={() => handleWorkoutTypeChange(day, type)}
                        className={`p-3 rounded-lg text-sm font-medium transition-colors ${
                          workoutTypes[day] === type
                            ? 'bg-primary text-white'
                            : 'bg-dark-bg hover:bg-dark-hover text-gray-400'
                        }`}
                      >
                        <div className="text-xl mb-1">{WORKOUT_TYPE_ICONS[type]}</div>
                        {WORKOUT_TYPES[type]}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Botões */}
        <div className="flex gap-3 mt-8">
          <button
            onClick={() => step === 1 ? onBack() : setStep(1)}
            className="flex-1 bg-dark-surface hover:bg-dark-hover text-white font-semibold py-3 px-6 rounded-xl transition-colors"
          >
            Voltar
          </button>
          <button
            onClick={handleContinue}
            disabled={!canContinue}
            className={`flex-1 font-semibold py-3 px-6 rounded-xl transition-colors ${
              canContinue
                ? 'bg-primary hover:bg-primary-hover text-white'
                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            {step === 1 ? 'Continuar' : 'Finalizar'}
          </button>
        </div>

        {/* Progress indicator */}
        <div className="flex justify-center gap-2 mt-8">
          <div className="w-2 h-2 rounded-full bg-primary"></div>
          <div className="w-2 h-2 rounded-full bg-primary"></div>
          <div className={`w-2 h-2 rounded-full ${step === 2 ? 'bg-primary' : 'bg-gray-600'}`}></div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingWorkoutSetup;
