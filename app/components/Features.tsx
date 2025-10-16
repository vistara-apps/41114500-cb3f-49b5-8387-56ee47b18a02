'use client';

import { Brain, Users2, Lock, Award } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI-Powered Personalized Plans",
      description: "Dynamic, AI-generated wellness plans, meal suggestions, and exercise routines tailored to your goals and preferences.",
      benefits: ["Custom meal plans", "Adaptive workouts", "Progress tracking"]
    },
    {
      icon: <Users2 className="w-8 h-8" />,
      title: "Social Accountability",
      description: "Join wellness groups, participate in challenges, and share your journey with a supportive community on Farcaster.",
      benefits: ["Group challenges", "Progress sharing", "Community support"]
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: "Token-Gated Premium Content",
      description: "Access exclusive recipe books, workout videos, and personalized AI coaching through NFT ownership or subscriptions.",
      benefits: ["Expert content", "Advanced coaching", "Exclusive resources"]
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Onchain Achievement Badges",
      description: "Earn dynamic NFT badges for milestones, challenges, and streaks. Build your onchain wellness reputation.",
      benefits: ["NFT achievements", "Milestone rewards", "Reputation building"]
    }
  ];

  return (
    <section className="py-20 px-6 bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-fg mb-4">
            Everything You Need for
            <span className="block text-accent">Wellness Success</span>
          </h2>
          <p className="text-xl text-fg/70 max-w-2xl mx-auto">
            Comprehensive tools and features designed to help you achieve your health goals
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-8 bg-surface rounded-lg border border-border hover:border-accent transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 rounded-lg bg-accent/10 flex items-center justify-center text-accent mb-6">
                {feature.icon}
              </div>
              
              <h3 className="text-2xl font-semibold text-fg mb-3">
                {feature.title}
              </h3>
              
              <p className="text-fg/70 mb-6 leading-relaxed">
                {feature.description}
              </p>

              <ul className="space-y-2">
                {feature.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2 text-fg/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
