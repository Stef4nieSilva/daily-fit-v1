import React, { useState } from 'react';
import { Plus, Edit, Trash2, Play } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import {
  WEEK_DAYS_FULL,
  WORKOUT_TYPE_ICONS,
  WORKOUT_TYPES
} from '../../utils/helpers';
import Header from '../layout/Header';

const Treinos = ({ onCreateWorkout, onEditWorkout, onStartWorkout }) => {
  const { workouts, deleteWorkout, config } = useApp();
  const [confirmDelete, setConfirmDelete] = useState(null);

  const daysArray = Object.keys(WEEK_DAYS_FULL);
  const workoutsByDay = {};
  
  daysArray.forEach(day => {
    workoutsByDay[day] = workouts.find(w => w.dayOfWeek === day);
  });

  const handleDelete = (id) => {
    deleteWorkout(id);
    setConfirmDelete(null);
  };

  return (
    <div className="pb-20 bg-dark-bg min-h-screen">
      <Header
        title="Meus Treinos"
        subtitle={`${workouts.length} treino${workouts.length !== 1 ? 's' : ''} cadastrado${workouts.length !== 1 ? 's' : ''}`}
        rightAction={
          <button
            onClick={() => onCreateWorkout()}
            className="bg-primary hover:bg-primary-hover text-white p-2 rounded-lg transition-colors"
          >
            <Plus size={20} />
          </button>
        }
      />

      <div className="px-6 py-6 space-y-4">
        {daysArray.map(day => {
          const workout = workoutsByDay[day];
          const isActive = config?.workoutSchedule?.[day];

          if (!isActive && !workout) return null;

          return (
            <div
              key={day}
              className="bg-dark-surface rounded-xl border border-dark-border overflow-hidden"
            >
              {/* Cabeçalho do dia */}
              <div className="bg-dark-bg px-5 py-3 border-b border-dark-border">
                <h3 className="font-semibold text-gray-300">
                  {WEEK_DAYS_FULL[day]}
                </h3>
              </div>

              {workout ? (
                /* Treino existente */
                <div className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">{WORKOUT_TYPE_ICONS[workout.type]}</span>
                        <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">
                          {WORKOUT_TYPES[workout.type]}
                        </span>
                      </div>
                      <h4 className="text-lg font-bold mb-1">{workout.name}</h4>
                      <p className="text-sm text-gray-400">
                        {workout.exercises?.length || 0} exercício{workout.exercises?.length !== 1 ? 's' : ''}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => onStartWorkout(workout)}
                        className="bg-primary hover:bg-primary-hover text-white p-2 rounded-lg transition-colors"
                        title="Iniciar treino"
                      >
                        <Play size={18} fill="currentColor" />
                      </button>
                      <button
                        onClick={() => onEditWorkout(workout)}
                        className="bg-dark-bg hover:bg-dark-hover text-gray-300 p-2 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => setConfirmDelete(workout.id)}
                        className="bg-dark-bg hover:bg-red-500/20 text-red-500 p-2 rounded-lg transition-colors"
                        title="Excluir"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Lista de exercícios */}
                  {workout.exercises && workout.exercises.length > 0 && (
                    <div className="space-y-2">
                      {workout.exercises.slice(0, 3).map((exercise, index) => (
                        <div
                          key={exercise.id}
                          className="flex items-center gap-3 text-sm text-gray-400 bg-dark-bg px-3 py-2 rounded-lg"
                        >
                          <span className="font-semibold text-primary">
                            {index + 1}
                          </span>
                          <span className="flex-1">{exercise.name || 'Exercício'}</span>
                          <span className="text-xs">
                            {exercise.sets}x{exercise.reps}
                          </span>
                        </div>
                      ))}
                      {workout.exercises.length > 3 && (
                        <div className="text-center text-sm text-gray-500 pt-2">
                          +{workout.exercises.length - 3} exercício{workout.exercises.length - 3 !== 1 ? 's' : ''}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Confirmação de exclusão */}
                  {confirmDelete === workout.id && (
                    <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                      <p className="text-sm text-red-400 mb-3">
                        Tem certeza que deseja excluir este treino?
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleDelete(workout.id)}
                          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                        >
                          Sim, excluir
                        </button>
                        <button
                          onClick={() => setConfirmDelete(null)}
                          className="flex-1 bg-dark-bg hover:bg-dark-hover text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Sem treino cadastrado */
                <div className="p-5 text-center">
                  <p className="text-gray-400 text-sm mb-3">
                    Nenhum treino cadastrado
                  </p>
                  <button
                    onClick={() => onCreateWorkout(day)}
                    className="bg-primary hover:bg-primary-hover text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors inline-flex items-center gap-2"
                  >
                    <Plus size={16} />
                    Adicionar Treino
                  </button>
                </div>
              )}
            </div>
          );
        })}

        {workouts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🏋️</div>
            <h3 className="text-xl font-semibold mb-2">Nenhum treino cadastrado</h3>
            <p className="text-gray-400 mb-6">
              Comece criando seu primeiro treino
            </p>
            <button
              onClick={() => onCreateWorkout()}
              className="bg-primary hover:bg-primary-hover text-white font-medium py-3 px-6 rounded-xl transition-colors inline-flex items-center gap-2"
            >
              <Plus size={20} />
              Criar Primeiro Treino
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Treinos;
