/**
 * Health calculations for BulkUp Kerala
 */

export const calculateBMI = (weightKg, heightCm) => {
  if (!weightKg || !heightCm || heightCm <= 0) return { bmi: 0, category: 'Unknown', color: 'text-slate-400' };
  const heightM = heightCm / 100;
  const bmi = parseFloat((weightKg / (heightM * heightM)).toFixed(1));

  let category = 'Normal';
  let color = 'text-emerald-400';
  let badgeBg = 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';

  if (bmi < 18.5) {
    category = 'Underweight';
    color = 'text-amber-400';
    badgeBg = 'bg-amber-500/10 border-amber-500/20 text-amber-400';
  } else if (bmi >= 25 && bmi < 29.9) {
    category = 'Overweight';
    color = 'text-orange-400';
    badgeBg = 'bg-orange-500/10 border-orange-500/20 text-orange-400';
  } else if (bmi >= 30) {
    category = 'Obese';
    color = 'text-rose-400';
    badgeBg = 'bg-rose-500/10 border-rose-500/20 text-rose-400';
  }

  return { bmi, category, color, badgeBg };
};

export const calculateBMR = (weightKg, heightCm, age, sex = 'male') => {
  if (!weightKg || !heightCm || !age) return 0;
  if (sex === 'male') {
    return 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  } else {
    return 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  }
};

export const calculateMaintenanceCalories = (weightKg, heightCm, age, sex = 'male', activityLevel = 'moderate') => {
  const bmr = calculateBMR(weightKg, heightCm, age, sex);
  
  // Base activity multiplier
  let activityMultiplier = 1.375; // default moderate
  if (activityLevel === 'sitting' || activityLevel === 'sedentary') {
    activityMultiplier = 1.2;
  } else if (activityLevel === 'moderate') {
    activityMultiplier = 1.375;
  } else if (activityLevel === 'active') {
    activityMultiplier = 1.55;
  }

  // Adolescent growing factor buffer for teenagers (age 13-18) to reflect realistic daily output
  const teenFactor = (age >= 13 && age <= 18) ? 1.25 : 1.0;

  const maintenance = Math.round(bmr * activityMultiplier * teenFactor);
  return maintenance;
};

export const calculateBulkingTarget = (maintenanceCalories) => {
  // 400 kcal surplus
  return maintenanceCalories + 400;
};

export const calculateProteinTarget = (weightKg) => {
  if (!weightKg) return 0;
  return Math.round(weightKg * 1.5);
};

export const getWeightProgress = (currentWeight, startWeight = 45.5, goalWeight = 51.5) => {
  const totalDifference = goalWeight - startWeight;
  if (totalDifference <= 0) return 100;
  const gained = currentWeight - startWeight;
  const percentage = Math.min(Math.max(Math.round((gained / totalDifference) * 100), 0), 100);
  return percentage;
};
