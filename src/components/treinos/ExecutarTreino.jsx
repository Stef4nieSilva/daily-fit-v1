import React, { useState, useEffect } from 'react';
import { X, Check, Clock, Info } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { formatTime, getTodayISO } from '../../utils/helpers';
import Header from '../layout/Header';

const ExecutarTreino = ({ workout, onComplete, onCancel }) => {
  const { getExerciseById, addWorkoutHistory } = useApp();
  const [startTime] = useState(new Date());
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [exercisesState, setExercisesState] = useState(
    workout.exercises.map(ex => ({
      ...ex,
      completed: false,
      actualWeight: ex.weight || '',
      notes: ex.notes || ''
    }))
  );
  const [generalNotes, setGeneralNotes] = useState('');
  const [showExerciseInfo, setShowExerciseInfo] = useState(null);

  // Cronômetro
  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedSeconds(Math.floor((new Date() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime]);

  const formatElapsed = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const toggleExerciseComplete = (index) => {
    setExercisesState(prev => {
      const updated = [...prev];
      updated[index].completed = !updated[index].completed;
      return updated;
    });
  };

  const updateExerciseWeight = (index, weight) => {
    setExercisesState(prev => {
      const updated = [...prev];
      updated[index].actualWeight = weight;
      return updated;
    });
  };

  const updateExerciseNotes = (index, notes) => {
    setExercisesState(prev => {
      const updated = [...prev];
      updated[index].notes = notes;
      return updated;
    });
  };

  const completedCount = exercisesState.filter(e => e.completed).length;
  const progressPercent = (completedCount / exercisesState.length) * 100;

  const handleComplete = () => {
    const endTime = new Date();
    const duration = Math.floor((endTime - startTime) / 1000);

    const historyData = {
      workoutId: workout.id,
      date: getTodayISO(),
      startTime: formatTime(startTime),
      endTime: formatTime(endTime),
      duration,
      completed: true,
      exercises: exercisesState.map(ex => ({
        exerciseId: ex.id,
        completed: ex.completed,
        weight: ex.actualWeight,
        notes: ex.notes,
        completedAt: ex.completed ? formatTime(new Date()) : null
      })),
      generalNotes,
      shareImageGenerated: false
    };

    addWorkoutHistory(historyData);
    onComplete(historyData);
  };

  return (
    <div className="pb-20 bg-dark-bg min-h-screen">
      <Header
        title={workout.name}
        subtitle={`${completedCount}/${exercisesState.length} exercícios`}
        onBack={onCancel}
        rightAction={
          <div className="flex items-center gap-2 text-primary font-mono font-bold">
            <Clock size={18} />
            {formatElapsed(elapsedSeconds)}
          </div>
        }
      />

      <div className="px-6 py-6 space-y-4">
        {/* Barra de progresso */}
        <div className="bg-dark-surface p-4 rounded-xl border border-dark-border">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">Progresso</span>
            <span className="font-semibold">{Math.round(progressPercent)}%</span>
          </div>
          <div className="h-3 bg-dark-bg rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-green-500 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Lista de exercícios */}
        {exercisesState.map((exercise, index) => {
          const libraryEx = getExerciseById(exercise.exerciseLibraryId);
          
          return (
            <div
              key={exercise.id}
              className={`bg-dark-surface rounded-xl border transition-all ${
                exercise.completed
                  ? 'border-green-500/50 bg-green-500/5'
                  : 'border-dark-border'
              }`}
            >
              <div className="p-4">
                {/* Cabeçalho do exercício */}
                <div className="flex items-start gap-3 mb-3">
                  <button
                    onClick={() => toggleExerciseComplete(index)}
                    className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      exercise.completed
                        ? 'bg-green-500 border-green-500'
                        : 'border-gray-600 hover:border-primary'
                    }`}
                  >
                    {exercise.completed && <Check size={16} className="text-white" />}
                  </button>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className={`font-semibold ${exercise.completed ? 'line-through text-gray-500' : ''}`}>
                        {index + 1}. {libraryEx?.name || exercise.name || 'Exercício'}
                      </h4>
                      {libraryEx && (
                        <button
                          onClick={() => setShowExerciseInfo(showExerciseInfo === exercise.id ? null : exercise.id)}
                          className="text-gray-400 hover:text-primary transition-colors"
                        >
                          <Info size={18} />
                        </button>
                      )}
                    </div>
                    <div className="text-sm text-gray-400 mb-3">
                      {exercise.sets}x{exercise.reps} • {libraryEx?.muscleGroup || 'Músculo'}
                    </div>

                    {/* Info do exercício expandido */}
                    {showExerciseInfo === exercise.id && libraryEx && (
                      <div className="mb-3 p-3 bg-dark-bg rounded-lg text-sm space-y-2">
                        <p className="text-gray-300">{libraryEx.description}</p>
                        {libraryEx.tips && (
                          <p className="text-gray-400">💡 {libraryEx.tips}</p>
                        )}
                        {libraryEx.videoUrl && (
                          <a
                            href={libraryEx.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline inline-flex items-center gap-1"
                          >
                            🎥 Ver vídeo demonstrativo
                          </a>
                        )}
                      </div>
                    )}

                    {/* Peso */}
                    <div className="mb-2">
                      <label className="text-xs text-gray-400 block mb-1">Peso (kg)</label>
                      <input
                        type="number"
                        value={exercise.actualWeight}
                        onChange={(e) => updateExerciseWeight(index, e.target.value)}
                        className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
                        placeholder="0"
                        disabled={exercise.completed}
                      />
                    </div>

                    {/* Observações */}
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">Observações</label>
                      <input
                        type="text"
                        value={exercise.notes}
                        onChange={(e) => updateExerciseNotes(index, e.target.value)}
                        className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
                        placeholder="Como se sentiu neste exercício?"
                        disabled={exercise.completed}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Observações gerais */}
        <div className="bg-dark-surface p-4 rounded-xl border border-dark-border">
          <label className="text-sm font-medium block mb-2">Observações Gerais do Treino</label>
          <textarea
            value={generalNotes}
            onChange={(e) => setGeneralNotes(e.target.value)}
            className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary resize-none"
            rows="3"
            placeholder="Como foi o treino de hoje? Energia, dificuldades..."
          />
        </div>

        {/* Botão concluir */}
        <button
          onClick={handleComplete}
          disabled={completedCount === 0}
          className={`w-full font-bold py-4 px-6 rounded-xl transition-colors ${
            completedCount > 0
              ? 'bg-green-500 hover:bg-green-600 text-white'
              : 'bg-gray-700 text-gray-500 cursor-not-allowed'
          }`}
        >
          {completedCount === exercisesState.length
            ? '✓ Concluir Treino'
            : `Concluir (${completedCount}/${exercisesState.length})`
          }
        </button>

        <button
          onClick={onCancel}
          className="w-full bg-dark-surface hover:bg-dark-hover text-gray-300 font-medium py-3 px-6 rounded-xl transition-colors"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
};

export default ExecutarTreino;
