import React, { useState } from 'react';
import { User, Mail, Phone } from 'lucide-react';
import { isValidEmail, formatPhone } from '../../utils/helpers';

const OnboardingPersonalData = ({ onNext, onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Formatar telefone automaticamente
    if (name === 'phone') {
      const cleaned = value.replace(/\D/g, '');
      setFormData(prev => ({ ...prev, [name]: cleaned }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    
    // Limpar erro do campo
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email é obrigatório';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Email inválido';
    }
    
    // Telefone é opcional, mas se preenchido deve ser válido
    if (formData.phone && formData.phone.replace(/\D/g, '').length < 10) {
      newErrors.phone = 'Telefone inválido';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      onNext(formData);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-dark-bg">
      <div className="max-w-md w-full animate-slide-in">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Dados Pessoais</h1>
          <p className="text-gray-400">
            Precisamos de algumas informações básicas sobre você
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Nome */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Nome completo *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full bg-dark-surface border ${
                  errors.name ? 'border-red-500' : 'border-dark-border'
                } rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-primary transition-colors`}
                placeholder="Seu nome"
              />
            </div>
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Email *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full bg-dark-surface border ${
                  errors.email ? 'border-red-500' : 'border-dark-border'
                } rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-primary transition-colors`}
                placeholder="seu@email.com"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Telefone */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Telefone <span className="text-gray-500">(opcional)</span>
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="tel"
                name="phone"
                value={formatPhone(formData.phone)}
                onChange={handleChange}
                className={`w-full bg-dark-surface border ${
                  errors.phone ? 'border-red-500' : 'border-dark-border'
                } rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-primary transition-colors`}
                placeholder="(00) 00000-0000"
                maxLength="15"
              />
            </div>
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
            )}
          </div>

          {/* Botões */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 bg-dark-surface hover:bg-dark-hover text-white font-semibold py-3 px-6 rounded-xl transition-colors"
            >
              Voltar
            </button>
            <button
              type="submit"
              className="flex-1 bg-primary hover:bg-primary-hover text-white font-semibold py-3 px-6 rounded-xl transition-colors"
            >
              Continuar
            </button>
          </div>
        </form>

        {/* Progress indicator */}
        <div className="flex justify-center gap-2 mt-8">
          <div className="w-2 h-2 rounded-full bg-primary"></div>
          <div className="w-2 h-2 rounded-full bg-gray-600"></div>
          <div className="w-2 h-2 rounded-full bg-gray-600"></div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPersonalData;
