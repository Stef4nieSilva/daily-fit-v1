import React, { useState } from 'react';
import OnboardingWelcome from './OnboardingWelcome';
import OnboardingPersonalData from './OnboardingPersonalData';
import OnboardingWorkoutSetup from './OnboardingWorkoutSetup';
import { useApp } from '../../contexts/AppContext';

const Onboarding = () => {
  const { createUser, updateConfig } = useApp();
  const [currentStep, setCurrentStep] = useState(0);
  const [userData, setUserData] = useState({});

  const handleWelcomeNext = () => {
    setCurrentStep(1);
  };

  const handlePersonalDataNext = (data) => {
    setUserData(prev => ({ ...prev, ...data }));
    setCurrentStep(2);
  };

  const handlePersonalDataBack = () => {
    setCurrentStep(0);
  };

  const handleWorkoutSetupNext = (configData) => {
    // Criar usuário
    createUser(userData);
    
    // Atualizar configurações
    updateConfig(configData);
    
    // Onboarding completo - o AppContext vai detectar e mudar para app principal
  };

  const handleWorkoutSetupBack = () => {
    setCurrentStep(1);
  };

  const steps = [
    <OnboardingWelcome key="welcome" onNext={handleWelcomeNext} />,
    <OnboardingPersonalData
      key="personal"
      onNext={handlePersonalDataNext}
      onBack={handlePersonalDataBack}
    />,
    <OnboardingWorkoutSetup
      key="workout"
      onNext={handleWorkoutSetupNext}
      onBack={handleWorkoutSetupBack}
      userData={userData}
    />
  ];

  return steps[currentStep];
};

export default Onboarding;
