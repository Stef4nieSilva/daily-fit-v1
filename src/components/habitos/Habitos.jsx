import React, { useState } from 'react';
import { Droplet, Plus, X } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import Header from '../layout/Header';

const Habitos = () => {
  const { getTodayHabits, addWaterGlass, toggleSupplement, addSupplement, deleteSupplement, config } = useApp();
  const [showAddSupplement, setShowAddSupplement] = useState(false);
  const [newSupplement, setNewSupplement] = useState({ name: '', dosage: '' });
  
  const todayHabits = getTodayHabits();
  const hydration = todayHabits.hydration;
  const supplements = todayHabits.supplements;
  
  const hydrationPercent = (hydration.consumed / hydration.goal) * 100;
  const glassesGoal = Math.ceil(hydration.goal / (config?.glassSize || 250));

  const handleAddSupplement = () => {
    if (newSupplement.name.trim()) {
      addSupplement(newSupplement);
      setNewSupplement({ name: '', dosage: '' });
      setShowAddSupplement(false);
    }
  };

  return (
    <div className="pb-20 bg-dark-bg min-h-screen">
      <Header title="Hábitos Diários" subtitle="Hidratação e suplementos" />

      <div className="px-6 py-6 space-y-6">
        {/* Hidratação */}
        <div className="bg-dark-surface p-6 rounded-xl border border-dark-border">
          <div className="flex items-center gap-2 mb-4">
            <Droplet className="text-blue-500" size={24} />
            <h3 className="text-lg font-semibold">Hidratação</h3>
          </div>

          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">
                Meta: {hydration.goal}ml ({glassesGoal} copos)
              </span>
              <span className="font-semibold">
                {hydration.consumed}ml ({hydration.glasses} copos)
              </span>
            </div>
            <div className="h-3 bg-dark-bg rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-300"
                style={{ width: `${Math.min(hydrationPercent, 100)}%` }}
              />
            </div>
          </div>

          <button
            onClick={addWaterGlass}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <Droplet size={18} />
            Adicionar Copo ({config?.glassSize || 250}ml)
          </button>
        </div>

        {/* Suplementos */}
        <div className="bg-dark-surface p-6 rounded-xl border border-dark-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              💊 Suplementos
            </h3>
            <button
              onClick={() => setShowAddSupplement(!showAddSupplement)}
              className="bg-primary hover:bg-primary-hover text-white p-2 rounded-lg transition-colors"
            >
              <Plus size={18} />
            </button>
          </div>

          {/* Adicionar suplemento */}
          {showAddSupplement && (
            <div className="mb-4 p-4 bg-dark-bg rounded-lg space-y-3">
              <input
                type="text"
                value={newSupplement.name}
                onChange={(e) => setNewSupplement(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Nome do suplemento"
                className="w-full bg-dark-surface border border-dark-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
              />
              <input
                type="text"
                value={newSupplement.dosage}
                onChange={(e) => setNewSupplement(prev => ({ ...prev, dosage: e.target.value }))}
                placeholder="Dosagem (ex: 5g)"
                className="w-full bg-dark-surface border border-dark-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleAddSupplement}
                  className="flex-1 bg-primary hover:bg-primary-hover text-white py-2 px-4 rounded-lg text-sm font-medium"
                >
                  Adicionar
                </button>
                <button
                  onClick={() => setShowAddSupplement(false)}
                  className="flex-1 bg-dark-surface hover:bg-dark-hover text-white py-2 px-4 rounded-lg text-sm font-medium"
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}

          {/* Lista de suplementos */}
          {supplements.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <div className="text-4xl mb-3">💊</div>
              <p className="text-sm">Nenhum suplemento cadastrado</p>
            </div>
          ) : (
            <div className="space-y-2">
              {supplements.map(supp => (
                <div
                  key={supp.id}
                  className={`flex items-center justify-between p-4 rounded-lg border transition-colors ${
                    supp.taken
                      ? 'bg-green-500/10 border-green-500/30'
                      : 'bg-dark-bg border-dark-border'
                  }`}
                >
                  <div className="flex items-center gap-3 flex-1">
                    <button
                      onClick={() => toggleSupplement(supp.id)}
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                        supp.taken
                          ? 'bg-green-500 border-green-500'
                          : 'border-gray-600 hover:border-primary'
                      }`}
                    >
                      {supp.taken && <span className="text-white text-sm">✓</span>}
                    </button>
                    <div>
                      <div className={`font-medium ${supp.taken ? 'line-through text-gray-500' : ''}`}>
                        {supp.name}
                      </div>
                      {supp.dosage && (
                        <div className="text-sm text-gray-400">{supp.dosage}</div>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => deleteSupplement(supp.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Habitos;
