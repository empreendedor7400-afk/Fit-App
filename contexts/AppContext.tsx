
import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { UserProfile, Language, Theme, DiaryEntry, Food, MealPlan } from '../types';

interface AppContextType {
  userProfile: UserProfile | null;
  setUserProfile: (profile: UserProfile | null) => void;
  language: Language;
  setLanguage: (language: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  diary: DiaryEntry[];
  addFoodToDiary: (food: Food, quantity: number) => void;
  mealPlan: MealPlan | null;
  setMealPlan: (plan: MealPlan | null) => void;
  clearDiary: () => void;
}

export const AppContext = createContext<AppContextType | null>(null);

interface AppProviderProps {
  children: ReactNode;
}

const getInitialLanguage = (): Language => {
    const browserLang = navigator.language.split('-')[0];
    if (browserLang === 'pt' || browserLang === 'en' || browserLang === 'es') {
        return browserLang;
    }
    return 'en';
};

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [userProfile, setUserProfileState] = useState<UserProfile | null>(null);
  const [language, setLanguage] = useState<Language>(getInitialLanguage());
  const [theme, setThemeState] = useState<Theme>('light');
  const [diary, setDiary] = useState<DiaryEntry[]>([]);
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);

  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem('userProfile');
      if (storedProfile) {
        const profile = JSON.parse(storedProfile);
        setUserProfileState(profile);
        setLanguage(profile.language || 'en');
        setThemeState(profile.theme || 'light');
      }
      const storedDiary = localStorage.getItem('diary');
       if (storedDiary) {
        const diaryData: DiaryEntry[] = JSON.parse(storedDiary);
        const today = new Date().toISOString().split('T')[0];
        setDiary(diaryData.filter(entry => entry.date.startsWith(today)));
      }
      const storedPlan = localStorage.getItem('mealPlan');
      if (storedPlan) {
        setMealPlan(JSON.parse(storedPlan));
      }
    } catch (error) {
      console.error("Failed to parse from localStorage", error);
    }
  }, []);

  const setUserProfile = (profile: UserProfile | null) => {
    setUserProfileState(profile);
    if (profile) {
      localStorage.setItem('userProfile', JSON.stringify(profile));
      setLanguage(profile.language);
      setThemeState(profile.theme);
    } else {
      localStorage.removeItem('userProfile');
    }
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    if (userProfile) {
      const updatedProfile = { ...userProfile, theme: newTheme };
      setUserProfile(updatedProfile);
    }
  }

  const addFoodToDiary = (food: Food, quantity: number) => {
    const newEntry: DiaryEntry = {
      food,
      quantity,
      date: new Date().toISOString(),
    };
    const updatedDiary = [...diary, newEntry];
    setDiary(updatedDiary);
    localStorage.setItem('diary', JSON.stringify(updatedDiary));
  };
  
  const clearDiary = () => {
    setDiary([]);
    localStorage.removeItem('diary');
  }

  useEffect(() => {
    if (mealPlan) {
      localStorage.setItem('mealPlan', JSON.stringify(mealPlan));
    }
  }, [mealPlan]);


  return (
    <AppContext.Provider value={{ userProfile, setUserProfile, language, setLanguage, theme, setTheme, diary, addFoodToDiary, mealPlan, setMealPlan, clearDiary }}>
      {children}
    </AppContext.Provider>
  );
};
