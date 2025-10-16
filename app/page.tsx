'use client';

import { useEffect, useState } from 'react';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Dashboard } from './components/Dashboard';
import { Navigation } from './components/Navigation';

export default function Home() {
  const [isReady, setIsReady] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  useEffect(() => {
    // Signal frame is ready
    setIsReady(true);
  }, []);

  if (!isReady) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-accent text-xl">Loading WellnessBase...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-bg">
      <Navigation onShowDashboard={() => setShowDashboard(!showDashboard)} />
      
      {showDashboard ? (
        <Dashboard />
      ) : (
        <>
          <Hero onGetStarted={() => setShowDashboard(true)} />
          <Features />
        </>
      )}
    </main>
  );
}
