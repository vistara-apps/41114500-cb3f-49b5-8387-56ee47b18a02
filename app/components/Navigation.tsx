'use client';

import { Activity } from 'lucide-react';
import { ConnectButton } from './ConnectButton';

interface NavigationProps {
  onShowDashboard: () => void;
}

export function Navigation({ onShowDashboard }: NavigationProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={onShowDashboard}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity duration-200"
          >
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-semibold text-fg">WellnessBase</span>
          </button>

          <div className="flex items-center gap-6">
            <button className="text-fg/80 hover:text-fg transition-colors duration-200">
              Challenges
            </button>
            <button className="text-fg/80 hover:text-fg transition-colors duration-200">
              Community
            </button>
            <button className="text-fg/80 hover:text-fg transition-colors duration-200">
              Premium
            </button>
            <ConnectButton />
          </div>
        </div>
      </div>
    </nav>
  );
}
