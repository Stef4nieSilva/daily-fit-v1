import React from 'react';
import { ArrowLeft } from 'lucide-react';

const Header = ({ title, subtitle, onBack, rightAction }) => {
  return (
    <header className="bg-dark-surface border-b border-dark-border sticky top-0 z-40">
      <div className="max-w-screen-xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            {onBack && (
              <button
                onClick={onBack}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <ArrowLeft size={24} />
              </button>
            )}
            
            <div>
              <h1 className="text-xl font-bold">{title}</h1>
              {subtitle && (
                <p className="text-sm text-gray-400 mt-0.5">{subtitle}</p>
              )}
            </div>
          </div>
          
          {rightAction && (
            <div>{rightAction}</div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
