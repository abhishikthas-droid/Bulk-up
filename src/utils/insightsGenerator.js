/**
 * Smart Insights Engine for BulkUp Kerala
 */

export const generateSmartInsights = ({
  totalCalories,
  bulkingTarget,
  totalProtein,
  proteinTarget,
  waterMl,
  sleepHours,
  weightLogs = [],
  currentWeight
}) => {
  const insights = [];

  // 1. Calorie Surplus Insight
  const calorieDiff = bulkingTarget - totalCalories;
  if (calorieDiff <= 0) {
    insights.push({
      id: 'cal-surplus',
      type: 'success',
      title: 'Bulking Target Reached!',
      message: 'Great job! You are within your calorie surplus zone today. Keep fueling your body for healthy growth.',
      badge: 'Calorie Surplus',
      icon: '🔥'
    });
  } else {
    insights.push({
      id: 'cal-short',
      type: 'warning',
      title: 'Calorie Deficit Alert',
      message: `You are ${calorieDiff} kcal short of today's target (${bulkingTarget} kcal). Try sipping a Nendran Banana Shake before bed!`,
      badge: 'Need +Calories',
      icon: '⚡'
    });
  }

  // 2. Protein Target Insight
  if (totalProtein < proteinTarget) {
    const pGap = proteinTarget - totalProtein;
    insights.push({
      id: 'protein-low',
      type: 'info',
      title: 'Boost Your Protein Intake',
      message: `Protein intake is low (${totalProtein}g / ${proteinTarget}g). Add 1 boiled egg (6g) and 1 glass full cream milk (8g) to bridge the ${pGap}g gap.`,
      badge: 'Protein Tip',
      icon: '🥚'
    });
  } else {
    insights.push({
      id: 'protein-good',
      type: 'success',
      title: 'Protein Mastered',
      message: `Awesome! You hit ${totalProtein}g of protein today, exceeding your ${proteinTarget}g minimum target for muscle building.`,
      badge: 'Protein On Track',
      icon: '💪'
    });
  }

  // 3. Weight Trajectory Insight
  if (weightLogs.length >= 2) {
    const latest = weightLogs[weightLogs.length - 1].weight;
    const previous = weightLogs[weightLogs.length - 2].weight;
    const diff = parseFloat((latest - previous).toFixed(1));

    if (diff <= 0) {
      insights.push({
        id: 'weight-stagnant',
        type: 'warning',
        title: 'Weight Plateau Detected',
        message: 'Weight has not increased over recent entries. Consider adding 300 kcal extra daily (e.g. 2 tbsp peanut butter & extra rice).',
        badge: 'Progress Check',
        icon: '📈'
      });
    } else {
      insights.push({
        id: 'weight-gained',
        type: 'success',
        title: 'Solid Progression',
        message: `Great momentum! You gained +${diff} kg recently. Steady gain of 0.3–0.5 kg per week is the golden standard.`,
        badge: 'Steady Bulk',
        icon: '🏆'
      });
    }
  } else {
    insights.push({
      id: 'weight-start',
      type: 'info',
      title: 'Consistency is Key',
      message: `Starting at ${currentWeight} kg! Aim to log your weight once every week to track your progress towards 50–53 kg.`,
      badge: 'Getting Started',
      icon: '🎯'
    });
  }

  // 4. Hydration & Sleep Insights
  if (waterMl < 2000) {
    insights.push({
      id: 'water-low',
      type: 'info',
      title: 'Hydration Target',
      message: `You logged ${waterMl} ml water. Drink at least 2,000–2,500 ml daily to optimize nutrient transport & digestion.`,
      badge: 'Hydration',
      icon: '💧'
    });
  }

  if (sleepHours < 8) {
    insights.push({
      id: 'sleep-low',
      type: 'info',
      title: 'Recovery Warning',
      message: `Logged ${sleepHours}h sleep. Deep sleep (8–9 hours) is when growth hormones peak for teenagers gaining weight.`,
      badge: 'Sleep Well',
      icon: '🌙'
    });
  }

  return insights;
};
