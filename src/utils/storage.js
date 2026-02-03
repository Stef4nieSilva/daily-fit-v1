// Utilitários para gerenciamento de dados no localStorage
// Preparado para migração futura para backend

const STORAGE_KEYS = {
  USER: 'dailyfit_user',
  WORKOUTS: 'dailyfit_workouts',
  EXERCISES_LIBRARY: 'dailyfit_exercises_library',
  WORKOUT_HISTORY: 'dailyfit_workout_history',
  HABITS: 'dailyfit_habits',
  HABITS_HISTORY: 'dailyfit_habits_history',
  SUPPLEMENTS: 'dailyfit_supplements',
  CONFIG: 'dailyfit_config',
};

// Funções genéricas de storage
export const storage = {
  // Salvar dados
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Erro ao salvar ${key}:`, error);
      return false;
    }
  },

  // Buscar dados
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Erro ao buscar ${key}:`, error);
      return defaultValue;
    }
  },

  // Remover dados
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Erro ao remover ${key}:`, error);
      return false;
    }
  },

  // Limpar tudo
  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Erro ao limpar storage:', error);
      return false;
    }
  }
};

// Funções específicas para cada entidade

// USER
export const userStorage = {
  get: () => storage.get(STORAGE_KEYS.USER),
  set: (user) => storage.set(STORAGE_KEYS.USER, user),
  update: (updates) => {
    const user = userStorage.get();
    if (user) {
      return storage.set(STORAGE_KEYS.USER, { ...user, ...updates });
    }
    return false;
  }
};

// CONFIG
export const configStorage = {
  get: () => storage.get(STORAGE_KEYS.CONFIG, {
    weeklyWorkoutDays: 5,
    workoutSchedule: {
      monday: 'musculacao',
      tuesday: 'musculacao',
      wednesday: 'cardio',
      thursday: 'musculacao',
      friday: 'musculacao',
      saturday: null,
      sunday: null
    },
    hydrationGoal: 3000, // ml
    glassSize: 250, // ml
    darkMode: true
  }),
  set: (config) => storage.set(STORAGE_KEYS.CONFIG, config),
  update: (updates) => {
    const config = configStorage.get();
    return storage.set(STORAGE_KEYS.CONFIG, { ...config, ...updates });
  }
};

// WORKOUTS
export const workoutsStorage = {
  getAll: () => storage.get(STORAGE_KEYS.WORKOUTS, []),
  
  getById: (id) => {
    const workouts = workoutsStorage.getAll();
    return workouts.find(w => w.id === id);
  },

  getByDay: (dayOfWeek) => {
    const workouts = workoutsStorage.getAll();
    return workouts.find(w => w.dayOfWeek === dayOfWeek);
  },
  
  add: (workout) => {
    const workouts = workoutsStorage.getAll();
    const newWorkout = {
      ...workout,
      id: `workout_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    workouts.push(newWorkout);
    storage.set(STORAGE_KEYS.WORKOUTS, workouts);
    return newWorkout;
  },
  
  update: (id, updates) => {
    const workouts = workoutsStorage.getAll();
    const index = workouts.findIndex(w => w.id === id);
    if (index !== -1) {
      workouts[index] = {
        ...workouts[index],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      storage.set(STORAGE_KEYS.WORKOUTS, workouts);
      return workouts[index];
    }
    return null;
  },
  
  delete: (id) => {
    const workouts = workoutsStorage.getAll();
    const filtered = workouts.filter(w => w.id !== id);
    return storage.set(STORAGE_KEYS.WORKOUTS, filtered);
  }
};

// EXERCISES LIBRARY
export const exercisesLibraryStorage = {
  getAll: () => storage.get(STORAGE_KEYS.EXERCISES_LIBRARY, []),
  
  getById: (id) => {
    const exercises = exercisesLibraryStorage.getAll();
    return exercises.find(e => e.id === id);
  },
  
  set: (exercises) => storage.set(STORAGE_KEYS.EXERCISES_LIBRARY, exercises),
  
  add: (exercise) => {
    const exercises = exercisesLibraryStorage.getAll();
    const newExercise = {
      ...exercise,
      id: `lib_ex_${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    exercises.push(newExercise);
    storage.set(STORAGE_KEYS.EXERCISES_LIBRARY, exercises);
    return newExercise;
  }
};

// WORKOUT HISTORY
export const workoutHistoryStorage = {
  getAll: () => storage.get(STORAGE_KEYS.WORKOUT_HISTORY, []),
  
  getById: (id) => {
    const history = workoutHistoryStorage.getAll();
    return history.find(h => h.id === id);
  },

  getByDate: (date) => {
    const history = workoutHistoryStorage.getAll();
    return history.filter(h => h.date === date);
  },

  getByDateRange: (startDate, endDate) => {
    const history = workoutHistoryStorage.getAll();
    return history.filter(h => h.date >= startDate && h.date <= endDate);
  },
  
  add: (workoutHistory) => {
    const history = workoutHistoryStorage.getAll();
    const newHistory = {
      ...workoutHistory,
      id: `history_${Date.now()}`,
    };
    history.push(newHistory);
    storage.set(STORAGE_KEYS.WORKOUT_HISTORY, history);
    return newHistory;
  },
  
  update: (id, updates) => {
    const history = workoutHistoryStorage.getAll();
    const index = history.findIndex(h => h.id === id);
    if (index !== -1) {
      history[index] = { ...history[index], ...updates };
      storage.set(STORAGE_KEYS.WORKOUT_HISTORY, history);
      return history[index];
    }
    return null;
  }
};

// HABITS (Daily habits by date)
export const habitsStorage = {
  getByDate: (date) => {
    const habits = storage.get(STORAGE_KEYS.HABITS_HISTORY, {});
    return habits[date] || {
      hydration: {
        goal: configStorage.get().hydrationGoal,
        consumed: 0,
        glasses: 0,
        records: []
      },
      supplements: []
    };
  },
  
  setByDate: (date, habitData) => {
    const habits = storage.get(STORAGE_KEYS.HABITS_HISTORY, {});
    habits[date] = habitData;
    return storage.set(STORAGE_KEYS.HABITS_HISTORY, habits);
  },
  
  addWaterGlass: (date) => {
    const habits = habitsStorage.getByDate(date);
    const glassSize = configStorage.get().glassSize;
    
    habits.hydration.glasses += 1;
    habits.hydration.consumed += glassSize;
    habits.hydration.records.push({
      time: new Date().toISOString(),
      amount: glassSize
    });
    
    return habitsStorage.setByDate(date, habits);
  },

  toggleSupplement: (date, supplementId) => {
    const habits = habitsStorage.getByDate(date);
    const supplement = habits.supplements.find(s => s.id === supplementId);
    
    if (supplement) {
      supplement.taken = !supplement.taken;
      supplement.takenAt = supplement.taken ? new Date().toISOString() : null;
    }
    
    return habitsStorage.setByDate(date, habits);
  }
};

// SUPPLEMENTS LIST
export const supplementsStorage = {
  getAll: () => storage.get(STORAGE_KEYS.SUPPLEMENTS, []),
  
  add: (supplement) => {
    const supplements = supplementsStorage.getAll();
    const newSupplement = {
      ...supplement,
      id: `supp_${Date.now()}`,
      active: true,
      createdAt: new Date().toISOString()
    };
    supplements.push(newSupplement);
    storage.set(STORAGE_KEYS.SUPPLEMENTS, supplements);
    return newSupplement;
  },
  
  update: (id, updates) => {
    const supplements = supplementsStorage.getAll();
    const index = supplements.findIndex(s => s.id === id);
    if (index !== -1) {
      supplements[index] = { ...supplements[index], ...updates };
      storage.set(STORAGE_KEYS.SUPPLEMENTS, supplements);
      return supplements[index];
    }
    return null;
  },
  
  delete: (id) => {
    const supplements = supplementsStorage.getAll();
    const filtered = supplements.filter(s => s.id !== id);
    return storage.set(STORAGE_KEYS.SUPPLEMENTS, filtered);
  }
};

export default {
  storage,
  userStorage,
  configStorage,
  workoutsStorage,
  exercisesLibraryStorage,
  workoutHistoryStorage,
  habitsStorage,
  supplementsStorage
};
