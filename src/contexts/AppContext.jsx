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

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadData = () => {
    setIsLoading(true);

    try {
      // 1) Biblioteca de exercícios (sempre garante)
      const fileExercises = Array.isArray(exercisesLibrary) ? exercisesLibrary : [];
      let loadedExercises = exercisesLibraryStorage.getAll();

      // Se não existe nada OU se a base do arquivo está maior, atualiza
      if (!Array.isArray(loadedExercises) || loadedExercises.length < fileExercises.length) {
        exercisesLibraryStorage.set(fileExercises);
        loadedExercises = fileExercises;
      }

      // Normalização
      loadedExercises = loadedExercises.map((e) => ({
        ...e,
        id: String(e.id),
        muscleGroup: e.muscleGroup || e.muscle || e.grupo || 'Geral',
      }));

      setExercises(loadedExercises);

      // 2) Usuário
      const loadedUser = userStorage.get();
      setUser(loadedUser);

      // Se não tem usuário, fica em onboarding e não carrega o resto
      if (!loadedUser) {
        setIsOnboarding(true);
        return;
      }

      setIsOnboarding(false);

      // 3) Config
      const loadedConfig = configStorage.get();
      setConfig(loadedConfig);

      // 4) Treinos
      const loadedWorkouts = workoutsStorage.getAll();
      setWorkouts(loadedWorkouts);

      // 5) Histórico
      const loadedHistory = workoutHistoryStorage.getAll();
      setWorkoutHistory(loadedHistory);

      // 6) Suplementos
      const loadedSupplements = supplementsStorage.getAll();
      setSupplements(loadedSupplements);
    } finally {
      setIsLoading(false);
    }
  };

  // USER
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

  // CONFIG
  const updateConfig = (updates) => {
    const updated = { ...config, ...updates };
    configStorage.set(updated);
    setConfig(updated);
    return updated;
  };

  // WORKOUTS
  const addWorkout = (workoutData) => {
    const newWorkout = workoutsStorage.add(workoutData);
    setWorkouts((prev) => [...prev, newWorkout]);
    return newWorkout;
  };

  const updateWorkout = (id, updates) => {
    const updated = workoutsStorage.update(id, updates);
    if (updated) {
      setWorkouts((prev) => prev.map((w) => (w.id === id ? updated : w)));
    }
    return updated;
  };

  const deleteWorkout = (id) => {
    workoutsStorage.delete(id);
    setWorkouts((prev) => prev.filter((w) => w.id !== id));
  };

  const getWorkoutByDay = (dayOfWeek) => {
    return workouts.find((w) => w.dayOfWeek === dayOfWeek);
  };

  // HISTORY
  const addWorkoutHistory = (historyData) => {
    const newHistory = workoutHistoryStorage.add(historyData);
    setWorkoutHistory((prev) => [...prev, newHistory]);
    return newHistory;
  };

  const updateWorkoutHistory = (id, updates) => {
    const updated = workoutHistoryStorage.update(id, updates);
    if (updated) {
      setWorkoutHistory((prev) => prev.map((h) => (h.id === id ? updated : h)));
    }
    return updated;
  };

  const getWorkoutHistoryByDate = (date) => {
    return workoutHistory.filter((h) => h.date === date);
  };

  // HABITS
  const getTodayHabits = () => {
    const today = getTodayISO();
    const habits = habitsStorage.getByDate(today);

    const supplementsWithStatus = supplements.map((supp) => {
      const existing = habits.supplements.find((s) => s.id === supp.id);
      return (
        existing || {
          ...supp,
          taken: false,
          takenAt: null
        }
      );
    });

    return {
      ...habits,
      supplements: supplementsWithStatus
    };
  };

  const addWaterGlass = () => {
    const today = getTodayISO();
    habitsStorage.addWaterGlass(today);
    setUser((prev) => ({ ...prev }));
  };

  const toggleSupplement = (supplementId) => {
    const today = getTodayISO();
    habitsStorage.toggleSupplement(today, supplementId);
    setUser((prev) => ({ ...prev }));
  };

  // SUPPLEMENTS
  const addSupplement = (supplementData) => {
    const newSupplement = supplementsStorage.add(supplementData);
    setSupplements((prev) => [...prev, newSupplement]);
    return newSupplement;
  };

  const updateSupplement = (id, updates) => {
    const updated = supplementsStorage.update(id, updates);
    if (updated) {
      setSupplements((prev) => prev.map((s) => (s.id === id ? updated : s)));
    }
    return updated;
  };

  const deleteSupplement = (id) => {
    supplementsStorage.delete(id);
    setSupplements((prev) => prev.filter((s) => s.id !== id));
  };

  // EXERCISES
  const getExerciseById = (id) => {
    return exercises.find((e) => String(e.id) === String(id));
  };

  const value = {
    user,
    config,
    workouts,
    exercises,
    workoutHistory,
    supplements,
    isOnboarding,
    isLoading,

    createUser,
    updateUser,

    updateConfig,

    addWorkout,
    updateWorkout,
    deleteWorkout,
    getWorkoutByDay,

    addWorkoutHistory,
    updateWorkoutHistory,
    getWorkoutHistoryByDate,

    getTodayHabits,
    addWaterGlass,
    toggleSupplement,

    addSupplement,
    updateSupplement,
    deleteSupplement,

    getExerciseById,

    reload: loadData
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;
