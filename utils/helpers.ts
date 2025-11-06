
import { UserProfile, Objective, Sex } from '../types';

// Harris-Benedict Equation for BMR
export const calculateBMR = (user: UserProfile): number => {
  if (user.sex === 'male') {
    return 88.362 + (13.397 * user.weight) + (4.799 * user.height) - (5.677 * user.age);
  } else {
    return 447.593 + (9.247 * user.weight) + (3.098 * user.height) - (4.330 * user.age);
  }
};

export const calculateDailyCalories = (user: UserProfile): number => {
  const bmr = calculateBMR(user);
  const activityLevel = 1.375; // Lightly active
  const maintenanceCalories = bmr * activityLevel;

  switch (user.objective) {
    case 'lose':
      return maintenanceCalories - 500;
    case 'gain':
      return maintenanceCalories + 500;
    case 'maintain':
    default:
      return maintenanceCalories;
  }
};

export const getMacroGoals = (calories: number, objective: Objective): { protein: number; carbs: number; fat: number } => {
  let proteinRatio = 0.3, carbsRatio = 0.4, fatRatio = 0.3;

  if (objective === 'gain') {
    proteinRatio = 0.35;
    carbsRatio = 0.45;
    fatRatio = 0.20;
  } else if (objective === 'lose') {
    proteinRatio = 0.4;
    carbsRatio = 0.3;
    fatRatio = 0.3;
  }

  const protein = (calories * proteinRatio) / 4;
  const carbs = (calories * carbsRatio) / 4;
  const fat = (calories * fatRatio) / 9;

  return {
    protein: Math.round(protein),
    carbs: Math.round(carbs),
    fat: Math.round(fat),
  };
};
