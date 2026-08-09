import React, { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { initialDailyMeals } from './data/defaultFoods';
import { defaultGroceryList } from './data/defaultGrocery';

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProfileSection } from './components/ProfileSection';
import { SmartInsights } from './components/SmartInsights';
import { CalorieTracker } from './components/CalorieTracker';
import { WeeklyMealPlan } from './components/WeeklyMealPlan';
import { WorkoutSection } from './components/WorkoutSection';
import { ProgressDashboard } from './components/ProgressDashboard';
import { GroceryPlanner } from './components/GroceryPlanner';
import { SleepHydrationTracker } from './components/SleepHydrationTracker';
import { MilestonesSection } from './components/MilestonesSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  // 1. User Profile State (Defaults: 15 y, Male, 173 cm, 45.5 kg, 51.5 kg goal)
  const [userProfile, setUserProfile] = useLocalStorage('bulkup_user_profile', {
    age: 15,
    sex: 'male',
    height: 173,
    weight: 45.5,
    goalWeight: 51.5,
    activityLevel: 'moderate',
    mealsPerDay: 6,
    dietType: 'non-veg'
  });

  // 2. Daily Meals Logger State
  const [dailyMeals, setDailyMeals] = useLocalStorage('bulkup_daily_meals', initialDailyMeals);

  // 3. 7-Day Meal Timetable Checklists State
  const [completedMeals, setCompletedMeals] = useLocalStorage('bulkup_completed_meals', {
    'Monday-breakfast': true,
    'Monday-midMorning': true,
    'Monday-lunch': true
  });

  // 4. Workout Sets Checklists State
  const [completedSets, setCompletedSets] = useLocalStorage('bulkup_workout_sets', {
    'Mon-pushups-1': true,
    'Mon-pushups-2': true
  });

  // 5. Weight Logs History State
  const [weightLogs, setWeightLogs] = useLocalStorage('bulkup_weight_logs', [
    { id: '1', date: '2026-07-15', weight: 45.0 },
    { id: '2', date: '2026-07-22', weight: 45.2 },
    { id: '3', date: '2026-07-29', weight: 45.5 }
  ]);

  // 6. Grocery Items List State
  const [groceryItems, setGroceryItems] = useLocalStorage('bulkup_grocery_list', defaultGroceryList);

  // 7. Water & Sleep State
  const [waterMl, setWaterMl] = useLocalStorage('bulkup_water_ml', 1750);
  const [sleepHours, setSleepHours] = useLocalStorage('bulkup_sleep_hours', 8);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 relative font-['Plus_Jakarta_Sans',sans-serif] selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Navbar Header */}
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        userProfile={userProfile}
        onOpenProfile={() => scrollToSection('profile')}
      />

      {/* Main Content Area */}
      <main className="space-y-12">
        {/* 1. Hero Section */}
        <HeroSection
          userProfile={userProfile}
          onStartBulk={() => scrollToSection('profile')}
          onViewMealPlan={() => scrollToSection('mealplan')}
        />

        {/* 2. User Profile Setup & Live Calculations */}
        <ProfileSection
          userProfile={userProfile}
          setUserProfile={setUserProfile}
        />

        {/* 3. Smart Insights Engine */}
        <SmartInsights
          dailyMeals={dailyMeals}
          userProfile={userProfile}
          weightLogs={weightLogs}
          waterMl={waterMl}
          sleepHours={sleepHours}
        />

        {/* 4. Daily Calorie Tracker */}
        <CalorieTracker
          dailyMeals={dailyMeals}
          setDailyMeals={setDailyMeals}
          userProfile={userProfile}
        />

        {/* 5. Weekly Kerala Meal Timetable */}
        <WeeklyMealPlan
          completedMeals={completedMeals}
          setCompletedMeals={setCompletedMeals}
        />

        {/* 6. Exercise & Workout Module */}
        <WorkoutSection
          completedSets={completedSets}
          setCompletedSets={setCompletedSets}
        />

        {/* 7. Weight Progress Dashboard */}
        <ProgressDashboard
          weightLogs={weightLogs}
          setWeightLogs={setWeightLogs}
          dailyMeals={dailyMeals}
          userProfile={userProfile}
        />

        {/* 8. Grocery Planner */}
        <GroceryPlanner
          groceryItems={groceryItems}
          setGroceryItems={setGroceryItems}
        />

        {/* 9. Sleep & Hydration Tracker */}
        <SleepHydrationTracker
          waterMl={waterMl}
          setWaterMl={setWaterMl}
          sleepHours={sleepHours}
          setSleepHours={setSleepHours}
        />

        {/* 10. Progress Milestones */}
        <MilestonesSection
          currentWeight={userProfile.weight}
        />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
