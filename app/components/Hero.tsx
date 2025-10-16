'use client';

import { ArrowRight, Sparkles, Users, Trophy } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

export function Hero({ onGetStarted }: HeroProps) {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface rounded-full border border-border">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm text-fg/80">AI-Powered Wellness Platform</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-fg leading-tight">
              Transform Your
              <span className="block text-accent">Wellness Journey</span>
            </h1>

            <p className="text-xl text-fg/70 leading-relaxed max-w-xl">
              Personalized AI-driven wellness plans, community accountability, and onchain achievements. 
              All integrated with Farcaster for a truly social health experience.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={onGetStarted}
                className="group flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent/90 text-white rounded-lg transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              
              <button className="px-8 py-4 bg-surface hover:bg-surface/80 text-fg rounded-lg transition-all duration-200 font-semibold text-lg border border-border">
                View Demo
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8 border-t border-border">
              <div>
                <div className="text-3xl font-bold text-accent">10K+</div>
                <div className="text-sm text-fg/60">Active Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">50K+</div>
                <div className="text-sm text-fg/60">Plans Created</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">95%</div>
                <div className="text-sm text-fg/60">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Right content - Feature cards */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <FeatureCard
                icon={<Sparkles className="w-6 h-6" />}
                title="AI Plans"
                description="Personalized wellness strategies"
                delay="0ms"
              />
              <FeatureCard
                icon={<Users className="w-6 h-6" />}
                title="Community"
                description="Social accountability"
                delay="100ms"
                className="mt-8"
              />
              <FeatureCard
                icon={<Trophy className="w-6 h-6" />}
                title="Achievements"
                description="Onchain NFT badges"
                delay="200ms"
              />
              <FeatureCard
                icon={<Sparkles className="w-6 h-6" />}
                title="Premium"
                description="Expert content access"
                delay="300ms"
                className="mt-8"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: string;
  className?: string;
}

function FeatureCard({ icon, title, description, delay = '0ms', className = '' }: FeatureCardProps) {
  return (
    <div
      className={`p-6 bg-surface rounded-lg border border-border hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 animate-fade-in ${className}`}
      style={{ animationDelay: delay }}
    >
      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center text-accent mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-fg mb-2">{title}</h3>
      <p className="text-sm text-fg/60">{description}</p>
    </div>
  );
}
