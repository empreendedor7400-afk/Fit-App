
export type Language = 'pt' | 'en' | 'es';
export type Objective = 'lose' | 'maintain' | 'gain';
export type Sex = 'male' | 'female';
export type Theme = 'light' | 'dark';
export type Page = 'home' | 'search' | 'diary' | 'plan' | 'profile';

export interface WeightEntry {
  date: string; // ISO string
  weight: number;
}

export interface UserProfile {
  name: string;
  age: number;
  weight: number;
  height: number;
  sex: Sex;
  objective: Objective;
  language: Language;
  theme: Theme;
  weightHistory: WeightEntry[];
}

export interface Food {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  vitamins?: string[];
  classification?: string;
}

export interface DiaryEntry {
  food: Food;
  quantity: number; // in grams
  date: string; // ISO string
}

export interface MealPlan {
  [day: string]: {
    breakfast: string[];
    lunch: string[];
    snack: string[];
    dinner: string[];
  }
}
