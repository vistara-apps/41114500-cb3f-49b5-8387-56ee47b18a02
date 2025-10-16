'use client';

import { useState } from 'react';
import { Activity, TrendingUp, Users, Award, Calendar, Target } from 'lucide-react';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'plan' | 'challenges' | 'achievements'>('overview');

  return (
    <div className="pt-24 pb-12 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-fg mb-2">Welcome back, Friend! 👋</h1>
          <p className="text-fg/70">Here's your wellness journey at a glance</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={<Activity className="w-6 h-6" />}
            label="Current Streak"
            value="14 days"
            trend="+2 from last week"
            color="accent"
          />
          <StatCard
            icon={<TrendingUp className="w-6 h-6" />}
            label="Progress"
            value="68%"
            trend="On track to goal"
            color="accent"
          />
          <StatCard
            icon={<Users className="w-6 h-6" />}
            label="Active Challenges"
            value="3"
            trend="2 ending soon"
            color="accent"
          />
          <StatCard
            icon={<Award className="w-6 h-6" />}
            label="Badges Earned"
            value="12"
            trend="+3 this month"
            color="accent"
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-border overflow-x-auto">
          <TabButton
            active={activeTab === 'overview'}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </TabButton>
          <TabButton
            active={activeTab === 'plan'}
            onClick={() => setActiveTab('plan')}
          >
            My Plan
          </TabButton>
          <TabButton
            active={activeTab === 'challenges'}
            onClick={() => setActiveTab('challenges')}
          >
            Challenges
          </TabButton>
          <TabButton
            active={activeTab === 'achievements'}
            onClick={() => setActiveTab('achievements')}
          >
            Achievements
          </TabButton>
        </div>

        {/* Content */}
        <div className="animate-fade-in">
          {activeTab === 'overview' && <OverviewContent />}
          {activeTab === 'plan' && <PlanContent />}
          {activeTab === 'challenges' && <ChallengesContent />}
          {activeTab === 'achievements' && <AchievementsContent />}
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  trend: string;
  color: string;
}

function StatCard({ icon, label, value, trend, color }: StatCardProps) {
  return (
    <div className="p-6 bg-surface rounded-lg border border-border hover:border-accent transition-all duration-300 animate-fade-in">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg bg-${color}/10 flex items-center justify-center text-${color}`}>
          {icon}
        </div>
      </div>
      <div className="text-3xl font-bold text-fg mb-1">{value}</div>
      <div className="text-sm text-fg/60 mb-2">{label}</div>
      <div className="text-xs text-accent">{trend}</div>
    </div>
  );
}

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

function TabButton({ active, onClick, children }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 font-medium transition-all duration-200 border-b-2 whitespace-nowrap ${
        active
          ? 'text-accent border-accent'
          : 'text-fg/60 border-transparent hover:text-fg'
      }`}
    >
      {children}
    </button>
  );
}

function OverviewContent() {
  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Today's Plan */}
      <div className="p-6 bg-surface rounded-lg border border-border">
        <div className="flex items-center gap-3 mb-6">
          <Calendar className="w-6 h-6 text-accent" />
          <h2 className="text-2xl font-semibold text-fg">Today's Plan</h2>
        </div>
        
        <div className="space-y-4">
          <PlanItem
            time="8:00 AM"
            title="Breakfast"
            description="Protein smoothie bowl with berries"
            completed={true}
          />
          <PlanItem
            time="12:00 PM"
            title="Workout"
            description="30-min HIIT session"
            completed={false}
          />
          <PlanItem
            time="1:00 PM"
            title="Lunch"
            description="Grilled chicken salad"
            completed={false}
          />
          <PlanItem
            time="6:00 PM"
            title="Dinner"
            description="Salmon with roasted vegetables"
            completed={false}
          />
        </div>
      </div>

      {/* Active Challenges */}
      <div className="p-6 bg-surface rounded-lg border border-border">
        <div className="flex items-center gap-3 mb-6">
          <Target className="w-6 h-6 text-accent" />
          <h2 className="text-2xl font-semibold text-fg">Active Challenges</h2>
        </div>
        
        <div className="space-y-4">
          <ChallengeCard
            title="7-Day Hydration Challenge"
            progress={85}
            daysLeft={2}
          />
          <ChallengeCard
            title="30-Day Fitness Streak"
            progress={46}
            daysLeft={16}
          />
          <ChallengeCard
            title="Healthy Eating Week"
            progress={71}
            daysLeft={2}
          />
        </div>
      </div>
    </div>
  );
}

function PlanContent() {
  return (
    <div className="space-y-6">
      <div className="p-6 bg-surface rounded-lg border border-border">
        <h2 className="text-2xl font-semibold text-fg mb-4">Your Personalized Wellness Plan</h2>
        <p className="text-fg/70 mb-6">
          AI-generated plan based on your goals, preferences, and progress
        </p>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-bg rounded-lg border border-border">
            <h3 className="font-semibold text-fg mb-2">Nutrition</h3>
            <p className="text-sm text-fg/70">Balanced macro split with focus on protein</p>
          </div>
          <div className="p-4 bg-bg rounded-lg border border-border">
            <h3 className="font-semibold text-fg mb-2">Exercise</h3>
            <p className="text-sm text-fg/70">Mix of cardio and strength training</p>
          </div>
          <div className="p-4 bg-bg rounded-lg border border-border">
            <h3 className="font-semibold text-fg mb-2">Recovery</h3>
            <p className="text-sm text-fg/70">Adequate sleep and rest days</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChallengesContent() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="p-6 bg-surface rounded-lg border border-border">
        <h3 className="text-xl font-semibold text-fg mb-4">Join New Challenge</h3>
        <div className="space-y-3">
          <button className="w-full p-4 bg-bg hover:bg-accent/10 rounded-lg border border-border hover:border-accent transition-all duration-200 text-left">
            <div className="font-medium text-fg">Morning Meditation</div>
            <div className="text-sm text-fg/60">21 days • 234 participants</div>
          </button>
          <button className="w-full p-4 bg-bg hover:bg-accent/10 rounded-lg border border-border hover:border-accent transition-all duration-200 text-left">
            <div className="font-medium text-fg">10K Steps Daily</div>
            <div className="text-sm text-fg/60">30 days • 567 participants</div>
          </button>
        </div>
      </div>
    </div>
  );
}

function AchievementsContent() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <div
          key={i}
          className="p-6 bg-surface rounded-lg border border-border hover:border-accent transition-all duration-300 text-center"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
            <Award className="w-8 h-8 text-accent" />
          </div>
          <div className="font-semibold text-fg mb-1">Badge {i}</div>
          <div className="text-xs text-fg/60">Earned {i} days ago</div>
        </div>
      ))}
    </div>
  );
}

interface PlanItemProps {
  time: string;
  title: string;
  description: string;
  completed: boolean;
}

function PlanItem({ time, title, description, completed }: PlanItemProps) {
  return (
    <div className="flex items-start gap-4 p-4 bg-bg rounded-lg border border-border">
      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-1 ${
        completed ? 'bg-accent border-accent' : 'border-fg/30'
      }`}>
        {completed && <div className="w-2 h-2 bg-white rounded-full" />}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm text-fg/60">{time}</span>
          <span className="text-fg font-medium">{title}</span>
        </div>
        <p className="text-sm text-fg/70">{description}</p>
      </div>
    </div>
  );
}

interface ChallengeCardProps {
  title: string;
  progress: number;
  daysLeft: number;
}

function ChallengeCard({ title, progress, daysLeft }: ChallengeCardProps) {
  return (
    <div className="p-4 bg-bg rounded-lg border border-border">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-medium text-fg">{title}</h3>
        <span className="text-sm text-fg/60">{daysLeft} days left</span>
      </div>
      <div className="w-full bg-surface rounded-full h-2 mb-2">
        <div
          className="bg-accent h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="text-sm text-accent">{progress}% complete</div>
    </div>
  );
}
