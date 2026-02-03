import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  userStorage,
  configStorage,
  workoutsStorage,
  exercisesLibraryStorage,
  workoutHistoryStorage,
  habitsStorage,
  supplementsStorage
} from '../utils/storage';
import exercisesLibrary from '../data/exercisesLibrary';
import { getTodayISO } from '../utils/helpers';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // Estados principais
  const [user, setUser] = useState(null);
  const [config, setConfig] = useState(null);
  const [workouts, setWorkouts] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [workoutHistory, setWorkoutHistory] = useState([]);
  const [supplements, setSupplements] = useState([]);
  const [isOnboarding, setIsOnboarding] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  // Inicializar dados do localStorage
  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
  setIsLoading(true);

  try {
    // 1) SEMPRE carrega e garante a biblioteca de exercícios
    let loadedExercises = exercisesLibraryStorage.getAll();

    const fileExercises = Array.isArray(exercisesLibrary) ? exercisesLibrary : [];

    // Se não existir nada OU se estiver menor que a base do arquivo, atualiza
    if (!Array.isArray(loadedExercises) || loadedExercises.length < fileExercises.length) {
      exercisesLibraryStorage.set(fileExercises);
      loadedExercises = fileExercises;
    }

    // Normaliza id e muscleGroup (evita bug no select)
    loadedExercises = loadedExercises.map((e) => ({
      ...e,
      id: String(e.id),
      muscleGroup: e.muscleGroup || e.muscle || e.grupo || 'Geral',
    }));

    setExercises(loadedExercises);

    // 2) Carregar usuário
    const loadedUser = userStorage.get();
    setUser(loadedUser);

    // Se não tem usuário, está em onboarding
    if (!loadedUser) {
      setIsOnboarding(true);
      return;
    }

    setIsOnboarding(false);

    // 3) Carregar configurações
    const loadedConfig = configStorage.get();
    setConfig(loadedConfig);

    // 4) Carregar treinos
    const loadedWorkouts = workoutsStorage.getAll();
    setWorkouts(loadedWorkouts);

    // 5) Carregar histórico de treinos
    const loadedHistory = workoutHistoryStorage.getAll();
    setWorkoutHistory(loadedHistory);

    // 6) Carregar suplementos
    const loadedSupplements = supplementsStorage.getAll();
    setSupplements(loadedSupplements);

  } finally {
    setIsLoading(false);
  }
};

    // Carregar configurações
    const loadedConfig = configStorage.get();
    setConfig(loadedConfig);

    // Carregar treinos
    const loadedWorkouts = workoutsStorage.getAll();
    setWorkouts(loadedWorkouts);

    // Carregar biblioteca de exercícios (se não existir, usar a padrão)
let loadedExercises = exercisesLibraryStorage.getAll();

// Se não existir nada salvo, usa a base padrão do arquivo /data/exercisesLibrary
if (!loadedExercises || loadedExercises.length === 0) {
  exercisesLibraryStorage.set(exercisesLibrary);
  loadedExercises = exercisesLibrary;
}

// Normaliza (resolve 99% dos bugs de select)
loadedExercises = loadedExercises.map((e) => ({
  ...e,
  id: String(e.id),
  // garante o campo muscleGroup
  muscleGroup: e.muscleGroup || e.muscle || e.grupo || 'Geral',
}));

setExercises(loadedExercises);

    // Carregar histórico de treinos
    const loadedHistory = workoutHistoryStorage.getAll();
    setWorkoutHistory(loadedHistory);

    // Carregar suplementos
    const loadedSupplements = supplementsStorage.getAll();
    setSupplements(loadedSupplements);

    setIsLoading(false);
  };

  // Funções de manipulação de usuário
  const createUser = (userData) => {
    const newUser = {
      id: `user_${Date.now()}`,
      ...userData,
      createdAt: new Date().toISOString(),
      onboardingCompleted: true
    };
    userStorage.set(newUser);
    setUser(newUser);
    setIsOnboarding(false);
    return newUser;
  };

  const updateUser = (updates) => {
    const updated = { ...user, ...updates };
    userStorage.set(updated);
    setUser(updated);
    return updated;
  };

  // Funções de manipulação de config
  const updateConfig = (updates) => {
    const updated = { ...config, ...updates };
    configStorage.set(updated);
    setConfig(updated);
    return updated;
  };

  // Funções de manipulação de treinos
  const addWorkout = (workoutData) => {
    const newWorkout = workoutsStorage.add(workoutData);
    setWorkouts([...workouts, newWorkout]);
    return newWorkout;
  };

  const updateWorkout = (id, updates) => {
    const updated = workoutsStorage.update(id, updates);
    if (updated) {
      setWorkouts(workouts.map(w => w.id === id ? updated : w));
    }
    return updated;
  };

  const deleteWorkout = (id) => {
    workoutsStorage.delete(id);
    setWorkouts(workouts.filter(w => w.id !== id));
  };

  const getWorkoutByDay = (dayOfWeek) => {
    return workouts.find(w => w.dayOfWeek === dayOfWeek);
  };

  // Funções de manipulação de histórico
  const addWorkoutHistory = (historyData) => {
    const newHistory = workoutHistoryStorage.add(historyData);
    setWorkoutHistory([...workoutHistory, newHistory]);
    return newHistory;
  };

  const updateWorkoutHistory = (id, updates) => {
    const updated = workoutHistoryStorage.update(id, updates);
    if (updated) {
      setWorkoutHistory(workoutHistory.map(h => h.id === id ? updated : h));
    }
    return updated;
  };

  const getWorkoutHistoryByDate = (date) => {
    return workoutHistory.filter(h => h.date === date);
  };

  // Funções de manipulação de hábitos
  const getTodayHabits = () => {
    const today = getTodayISO();
    const habits = habitsStorage.getByDate(today);
    
    // Adicionar suplementos da lista ao hábito do dia
    const supplementsWithStatus = supplements.map(supp => {
      const existing = habits.supplements.find(s => s.id === supp.id);
      return existing || {
        ...supp,
        taken: false,
        takenAt: null
      };
    });
    
    return {
      ...habits,
      supplements: supplementsWithStatus
    };
  };

  const addWaterGlass = () => {
    const today = getTodayISO();
    habitsStorage.addWaterGlass(today);
    // Forçar re-render
    setUser({ ...user });
  };

  const toggleSupplement = (supplementId) => {
    const today = getTodayISO();
    habitsStorage.toggleSupplement(today, supplementId);
    // Forçar re-render
    setUser({ ...user });
  };

  // Funções de manipulação de suplementos
  const addSupplement = (supplementData) => {
    const newSupplement = supplementsStorage.add(supplementData);
    setSupplements([...supplements, newSupplement]);
    return newSupplement;
  };

  const updateSupplement = (id, updates) => {
    const updated = supplementsStorage.update(id, updates);
    if (updated) {
      setSupplements(supplements.map(s => s.id === id ? updated : s));
    }
    return updated;
  };

  const deleteSupplement = (id) => {
    supplementsStorage.delete(id);
    setSupplements(supplements.filter(s => s.id !== id));
  };

  // Função para buscar exercício da biblioteca
  const getExerciseById = (id) => {
    return exercises.find(e => e.id === id);
  };

  const value = {
    // Estados
    user,
    config,
    workouts,
    exercises,
    workoutHistory,
    supplements,
    isOnboarding,
    isLoading,
    
    // Funções de usuário
    createUser,
    updateUser,
    
    // Funções de config
    updateConfig,
    
    // Funções de treinos
    addWorkout,
    updateWorkout,
    deleteWorkout,
    getWorkoutByDay,
    
    // Funções de histórico
    addWorkoutHistory,
    updateWorkoutHistory,
    getWorkoutHistoryByDate,
    
    // Funções de hábitos
    getTodayHabits,
    addWaterGlass,
    toggleSupplement,
    
    // Funções de suplementos
    addSupplement,
    updateSupplement,
    deleteSupplement,
    
    // Funções de exercícios
    getExerciseById,
    
    // Utilitários
    reload: loadData
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContext;
