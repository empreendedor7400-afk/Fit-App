
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, Language } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a placeholder. In a real app, you'd handle this more gracefully.
  console.error("API_KEY is not set. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const model = 'gemini-2.5-flash';

const foodSchema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING },
    calories: { type: Type.NUMBER },
    protein: { type: Type.NUMBER },
    carbs: { type: Type.NUMBER },
    fat: { type: Type.NUMBER },
    vitamins: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    classification: { type: Type.STRING }
  },
  required: ['name', 'calories', 'protein', 'carbs', 'fat']
};

const mealAnalysisSchema = {
    type: Type.OBJECT,
    properties: {
        estimatedCalories: { type: Type.NUMBER },
        nutritionSummary: { type: Type.STRING },
        analysis: { type: Type.STRING },
        suggestion: { type: Type.STRING }
    },
    required: ['estimatedCalories', 'nutritionSummary', 'analysis', 'suggestion']
};

const mealPlanSchema = {
    type: Type.OBJECT,
    properties: {
        day1: { type: Type.OBJECT, properties: { breakfast: { type: Type.ARRAY, items: { type: Type.STRING } }, lunch: { type: Type.ARRAY, items: { type: Type.STRING } }, snack: { type: Type.ARRAY, items: { type: Type.STRING } }, dinner: { type: Type.ARRAY, items: { type: Type.STRING } } } },
        day2: { type: Type.OBJECT, properties: { breakfast: { type: Type.ARRAY, items: { type: Type.STRING } }, lunch: { type: Type.ARRAY, items: { type: Type.STRING } }, snack: { type: Type.ARRAY, items: { type: Type.STRING } }, dinner: { type: Type.ARRAY, items: { type: Type.STRING } } } },
        day3: { type: Type.OBJECT, properties: { breakfast: { type: Type.ARRAY, items: { type: Type.STRING } }, lunch: { type: Type.ARRAY, items: { type: Type.STRING } }, snack: { type: Type.ARRAY, items: { type: Type.STRING } }, dinner: { type: Type.ARRAY, items: { type: Type.STRING } } } },
        day4: { type: Type.OBJECT, properties: { breakfast: { type: Type.ARRAY, items: { type: Type.STRING } }, lunch: { type: Type.ARRAY, items: { type: Type.STRING } }, snack: { type: Type.ARRAY, items: { type: Type.STRING } }, dinner: { type: Type.ARRAY, items: { type: Type.STRING } } } },
        day5: { type: Type.OBJECT, properties: { breakfast: { type: Type.ARRAY, items: { type: Type.STRING } }, lunch: { type: Type.ARRAY, items: { type: Type.STRING } }, snack: { type: Type.ARRAY, items: { type: Type.STRING } }, dinner: { type: Type.ARRAY, items: { type: Type.STRING } } } },
        day6: { type: Type.OBJECT, properties: { breakfast: { type: Type.ARRAY, items: { type: Type.STRING } }, lunch: { type: Type.ARRAY, items: { type: Type.STRING } }, snack: { type: Type.ARRAY, items: { type: Type.STRING } }, dinner: { type: Type.ARRAY, items: { type: Type.STRING } } } },
        day7: { type: Type.OBJECT, properties: { breakfast: { type: Type.ARRAY, items: { type: Type.STRING } }, lunch: { type: Type.ARRAY, items: { type: Type.STRING } }, snack: { type: Type.ARRAY, items: { type: Type.STRING } }, dinner: { type: Type.ARRAY, items: { type: Type.STRING } } } }
    },
};

const langMap: Record<Language, string> = {
    pt: 'Portuguese',
    en: 'English',
    es: 'Spanish'
}

export const getFoodData = async (foodName: string, language: Language) => {
  try {
    const response = await ai.models.generateContent({
      model,
      contents: `Analyze the food '${foodName}' and provide its nutritional data per 100g. Respond in ${langMap[language]}.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: foodSchema,
      },
    });
    const text = response.text.trim();
    return JSON.parse(text);
  } catch (error) {
    console.error('Error fetching food data from Gemini:', error);
    throw error;
  }
};

export const analyzeMealWithAI = async (mealDescription: string, userProfile: UserProfile) => {
    try {
        const response = await ai.models.generateContent({
            model,
            contents: `Analyze the following meal: "${mealDescription}". The user's goal is to ${userProfile.objective}. Provide an estimated calorie count, a nutritional summary, an analysis of whether the meal aligns with their goal, and a suggestion for improvement. Respond in ${langMap[userProfile.language]}.`,
            config: {
                responseMimeType: 'application/json',
                responseSchema: mealAnalysisSchema,
            },
        });
        const text = response.text.trim();
        return JSON.parse(text);
    } catch (error) {
        console.error('Error analyzing meal with Gemini:', error);
        throw error;
    }
}

export const generateMealPlan = async (userProfile: UserProfile) => {
    try {
        const response = await ai.models.generateContent({
            model,
            contents: `Create a detailed 7-day meal plan for a ${userProfile.age}-year-old ${userProfile.sex} weighing ${userProfile.weight}kg and ${userProfile.height}cm tall. Their goal is to ${userProfile.objective}. The plan should include breakfast, lunch, a snack, and dinner for each day, with approximate food quantities. Respond in ${langMap[userProfile.language]}.`,
            config: {
                responseMimeType: 'application/json',
                responseSchema: mealPlanSchema,
            },
        });
        const text = response.text.trim();
        return JSON.parse(text);
    } catch (error) {
        console.error('Error generating meal plan with Gemini:', error);
        throw error;
    }
}
