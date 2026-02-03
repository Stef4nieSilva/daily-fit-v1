import React, { useState } from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import Onboarding from './components/onboarding/Onboarding';
import Navbar from './components/layout/Navbar';
import Dashboard from './components/dashboard/Dashboard';
import Treinos from './components/treinos/Treinos';
import ExecutarTreino from './components/treinos/ExecutarTreino';
import CriarEditarTreino from './components/treinos/CriarEditarTreino';
import Calendario from './components/calendario/Calendario';
import Habitos from './components/habitos/Habitos';
import Perfil from './components/perfil/Perfil';
import { Loader } from 'lucide-react';

const AppContent = () => {
  const { isOnboarding, isLoading } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentView, setCurrentView] = useState('main'); // main, executingWorkout, criarTreino, editarTreino
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [editingDay, setEditingDay] = useState(null);

  // Loading
  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <Loader className="animate-spin text-primary mx-auto mb-4" size={48} />
          <p className="text-gray-400">Carregando...</p>
        </div>
      </div>
    );
  }

  // Onboarding
  if (isOnboarding) {
    return <Onboarding />;
  }

  // Executar treino
  if (currentView === 'executingWorkout' && selectedWorkout) {
    return (
      <ExecutarTreino
        workout={selectedWorkout}
        onComplete={() => {
          setCurrentView('main');
          setSelectedWorkout(null);
          setActiveTab('dashboard');
        }}
        onCancel={() => {
          setCurrentView('main');
          setSelectedWorkout(null);
        }}
      />
    );
  }

  // Criar/Editar treino
  if (currentView === 'criarTreino' || currentView === 'editarTreino') {
    return (
      <CriarEditarTreino
        workout={currentView === 'editarTreino' ? selectedWorkout : null}
        dayOfWeek={editingDay}
        onSave={() => {
          setCurrentView('main');
          setSelectedWorkout(null);
          setEditingDay(null);
          setActiveTab('treinos');
        }}
        onCancel={() => {
          setCurrentView('main');
          setSelectedWorkout(null);
          setEditingDay(null);
        }}
      />
    );
  }

  // Funções de navegação
  const handleStartWorkout = (workout) => {
    setSelectedWorkout(workout);
    setCurrentView('executingWorkout');
  };

  const handleCreateWorkout = (day = null) => {
    setEditingDay(day);
    setCurrentView('criarTreino');
  };

  const handleEditWorkout = (workout) => {
    setSelectedWorkout(workout);
    setCurrentView('editarTreino');
  };

  // Renderizar tela ativa
  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onStartWorkout={handleStartWorkout} />;
      case 'treinos':
        return (
          <Treinos
            onCreateWorkout={handleCreateWorkout}
            onEditWorkout={handleEditWorkout}
            onStartWorkout={handleStartWorkout}
          />
        );
      case 'calendario':
        return <Calendario />;
      case 'habitos':
        return <Habitos />;
      case 'perfil':
        return <Perfil />;
      default:
        return <Dashboard onStartWorkout={handleStartWorkout} />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg">
      {renderActiveTab()}
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
