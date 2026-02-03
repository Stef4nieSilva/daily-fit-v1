import React, { useState } from 'react';
import { Plus, Trash2, Info, ChevronDown, ChevronUp, PlayCircle } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { WEEK_DAYS_FULL, WORKOUT_TYPES } from '../../utils/helpers';
import Header from '../layout/Header';

const CriarEditarTreino = ({ workout, dayOfWeek, onSave, onCancel }) => {
  const { addWorkout, updateWorkout, exercises: exercisesLibrary } = useApp();

  const safeExercisesLibrary =
    Array.isArray(exercisesLibrary) && exercisesLibrary.length > 0
      ? exercisesLibrary
      : [];

  const isEditing = !!workout;

  const [openHelpId, setOpenHelpId] = useState(null);

  const [formData, setFormData] = useState({
    name: workout?.name || '',
    dayOfWeek: workout?.dayOfWeek || dayOfWeek || 'monday',
    type: workout?.type || 'musculacao',
    exercises: workout?.exercises || []
  });

  const addExercise = () => {
    const first = safeExercisesLibrary[0];

    setFormData(prev => ({
      ...prev,
      exercises: [
        ...prev.exercises,
        {
          id: `ex_temp_${Date.now()}`,
          order: prev.exercises.length + 1,

          // vínculo com a biblioteca
          exerciseLibraryId: first ? String(first.id) : '',
          name: first ? first.name : '',

          // parâmetros do treino
          sets: 3,
          reps: 12,
          weight: 0,
          notes: '',

          // detalhes do exercício (para exibir no botão Ajuda)
          muscleGroup: first?.muscleGroup || '',
          exerciseType: first?.type || '',
          description: first?.description || '',
          tips: first?.tips || '',
          equipment: first?.equipment || '',
          videoUrl: first?.videoUrl || ''
        }
      ]
    }));
  };

  const updateExercise = (index, field, value) => {
    setFormData(prev => {
      const updated = [...prev.exercises];
      updated[index][field] = value;

      // Se mudou o exercício da biblioteca, puxa tudo dele
      if (field === 'exerciseLibraryId') {
        const selectedId = String(value);
        const libEx = safeExercisesLibrary.find(e => String(e.id) === selectedId);

        if (libEx) {
          updated[index].name = libEx.name || '';
          updated[index].muscleGroup = libEx.muscleGroup || '';
          updated[index].exerciseType = libEx.type || '';
          updated[index].description = libEx.description || '';
          updated[index].tips = libEx.tips || '';
          updated[index].equipment = libEx.equipment || '';
          updated[index].videoUrl = libEx.videoUrl || '';
        } else {
          updated[index].name = '';
          updated[index].muscleGroup = '';
          updated[index].exerciseType = '';
          updated[index].description = '';
          updated[index].tips = '';
          updated[index].equipment = '';
          updated[index].videoUrl = '';
        }

        // ao trocar o exercício, fecha o painel de ajuda pra evitar confusão
        setOpenHelpId(null);
      }

      return { ...prev, exercises: updated };
    });
  };

  const removeExercise = (index) => {
    setFormData(prev => ({
      ...prev,
      exercises: prev.exercises.filter((_, i) => i !== index)
    }));
  };

  const handleSave = () => {
    if (!formData.name.trim()) {
      alert('Digite um nome para o treino');
      return;
    }

    if (isEditing) {
      updateWorkout(workout.id, formData);
    } else {
      addWorkout(formData);
    }

    onSave();
  };

  return (
    <div className="pb-20 bg-dark-bg min-h-screen">
      <Header
        title={isEditing ? 'Editar Treino' : 'Novo Treino'}
        onBack={onCancel}
      />

      <div className="px-6 py-6 space-y-6">
        {/* Nome do treino */}
        <div>
          <label className="text-sm font-medium block mb-2">Nome do Treino *</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            className="w-full bg-dark-surface border border-dark-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
            placeholder="Ex: Treino A - Peito e Tríceps"
          />
        </div>

        {/* Dia da semana */}
        <div>
          <label className="text-sm font-medium block mb-2">Dia da Semana</label>
          <select
            value={formData.dayOfWeek}
            onChange={(e) => setFormData(prev => ({ ...prev, dayOfWeek: e.target.value }))}
            className="w-full bg-dark-surface border border-dark-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
          >
            {Object.keys(WEEK_DAYS_FULL).map(day => (
              <option key={day} value={day}>{WEEK_DAYS_FULL[day]}</option>
            ))}
          </select>
        </div>

        {/* Tipo de treino */}
        <div>
          <label className="text-sm font-medium block mb-2">Tipo de Treino</label>
          <div className="grid grid-cols-2 gap-2">
            {Object.keys(WORKOUT_TYPES).map(type => (
              <button
                key={type}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, type }))}
                className={`p-3 rounded-xl font-medium transition-colors ${
                  formData.type === type
                    ? 'bg-primary text-white'
                    : 'bg-dark-surface hover:bg-dark-hover text-gray-400 border border-dark-border'
                }`}
              >
                {WORKOUT_TYPES[type]}
              </button>
            ))}
          </div>
        </div>

        {/* Exercícios */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="text-sm font-medium">Exercícios</label>
            <button
              type="button"
              onClick={addExercise}
              disabled={safeExercisesLibrary.length === 0}
              className="bg-primary hover:bg-primary-hover disabled:opacity-60 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
            >
              <Plus size={16} />
              Adicionar
            </button>
          </div>

          {safeExercisesLibrary.length === 0 ? (
            <div className="bg-dark-surface border border-dark-border rounded-xl p-6 text-center text-gray-400">
              Sua biblioteca de exercícios está vazia. Verifique <b>src/data/exercisesLibrary.js</b>.
              <br />
              Se você mudou a base e não atualizou, apague o localStorage (ou use versionamento no AppContext).
            </div>
          ) : formData.exercises.length === 0 ? (
            <div className="bg-dark-surface border border-dark-border rounded-xl p-8 text-center text-gray-400">
              Nenhum exercício adicionado
            </div>
          ) : (
            <div className="space-y-3">
              {formData.exercises.map((exercise, index) => {
                const isHelpOpen = openHelpId === exercise.id;

                return (
                  <div key={exercise.id} className="bg-dark-surface border border-dark-border rounded-xl p-4">
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-primary font-bold">{index + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeExercise(index)}
                        className="text-red-500 hover:text-red-400"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="space-y-3">
                      <select
                        value={exercise.exerciseLibraryId || ''}
                        onChange={(e) => updateExercise(index, 'exerciseLibraryId', e.target.value)}
                        className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-sm"
                      >
                        <option value="">Selecione um exercício</option>
                        {safeExercisesLibrary.map(libEx => (
                          <option key={libEx.id} value={String(libEx.id)}>
                            {libEx.name} ({libEx.muscleGroup})
                          </option>
                        ))}
                      </select>

                      {/* Botão Ajuda/Curiosidades (UI clean) */}
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setOpenHelpId(isHelpOpen ? null : exercise.id)}
                          className="text-xs text-gray-300 hover:text-white flex items-center gap-2"
                        >
                          <Info size={14} />
                          Ajuda e curiosidades
                          {isHelpOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>

                        {exercise.videoUrl ? (
                          <a
                            href={exercise.videoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-primary hover:underline flex items-center gap-1"
                          >
                            <PlayCircle size={14} />
                            Ver execução
                          </a>
                        ) : null}
                      </div>

                      {/* Painel que abre ao clicar */}
                      {isHelpOpen ? (
                        <div className="bg-dark-bg border border-dark-border rounded-lg p-3 space-y-2">
                          {(exercise.muscleGroup || exercise.exerciseType || exercise.equipment) ? (
                            <div className="text-xs text-gray-400 flex flex-wrap gap-2">
                              {exercise.exerciseType ? <span>Tipo: {exercise.exerciseType}</span> : null}
                              {exercise.muscleGroup ? <span>Músculo: {exercise.muscleGroup}</span> : null}
                              {exercise.equipment ? <span>Equipamento: {exercise.equipment}</span> : null}
                            </div>
                          ) : null}

                          {exercise.description ? (
                            <p className="text-xs text-gray-300">{exercise.description}</p>
                          ) : (
                            <p className="text-xs text-gray-500">Sem descrição cadastrada.</p>
                          )}

                          {exercise.tips ? (
                            <p className="text-xs text-gray-400">Dica: {exercise.tips}</p>
                          ) : null}
                        </div>
                      ) : null}

                      {/* Séries/Reps/Peso */}
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="text-xs text-gray-400 block mb-1">Séries</label>
                          <input
                            type="number"
                            value={exercise.sets}
                            onChange={(e) => updateExercise(index, 'sets', parseInt(e.target.value) || 0)}
                            className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-sm"
                          />
                        </div>

                        <div>
                          <label className="text-xs text-gray-400 block mb-1">Reps</label>
                          <input
                            type="number"
                            value={exercise.reps}
                            onChange={(e) => updateExercise(index, 'reps', parseInt(e.target.value) || 0)}
                            className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-sm"
                          />
                        </div>

                        <div>
                          <label className="text-xs text-gray-400 block mb-1">Peso (kg)</label>
                          <input
                            type="number"
                            value={exercise.weight}
                            onChange={(e) => updateExercise(index, 'weight', parseFloat(e.target.value) || 0)}
                            className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-sm"
                          />
                        </div>
                      </div>

                      {/* Observação */}
                      <div>
                        <label className="text-xs text-gray-400 block mb-1">Observação</label>
                        <input
                          type="text"
                          value={exercise.notes || ''}
                          onChange={(e) => updateExercise(index, 'notes', e.target.value)}
                          className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-sm"
                          placeholder="Ex: pausa 60s, drop set, etc."
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Botões */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-dark-surface hover:bg-dark-hover text-white font-medium py-3 rounded-xl"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-xl"
          >
            {isEditing ? 'Salvar Alterações' : 'Criar Treino'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CriarEditarTreino;
