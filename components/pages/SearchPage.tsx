
import React, { useState, useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { useLocalization } from '../../hooks/useLocalization';
import { getFoodData, analyzeMealWithAI } from '../../services/geminiService';
import { Food } from '../../types';
import { Search, Loader2, Sparkles, ChefHat } from 'lucide-react';

type AnalysisResult = {
  estimatedCalories: number;
  nutritionSummary: string;
  analysis: string;
  suggestion: string;
};

const SearchPage: React.FC = () => {
  const context = useContext(AppContext);
  const t = useLocalization();
  
  const [activeTab, setActiveTab] = useState<'food' | 'meal'>('food');
  const [query, setQuery] = useState('');
  const [mealQuery, setMealQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [foodResult, setFoodResult] = useState<Food | null>(null);
  const [mealResult, setMealResult] = useState<AnalysisResult | null>(null);

  if (!context || !context.userProfile) return null;
  const { addFoodToDiary, userProfile } = context;

  const handleFoodSearch = async () => {
    if (!query) return;
    setLoading(true);
    setError('');
    setFoodResult(null);
    try {
      const data = await getFoodData(query, userProfile.language);
      setFoodResult(data);
    } catch (err) {
      setError(t('error'));
    } finally {
      setLoading(false);
    }
  };

  const handleMealAnalysis = async () => {
    if (!mealQuery) return;
    setLoading(true);
    setError('');
    setMealResult(null);
    try {
      const data = await analyzeMealWithAI(mealQuery, userProfile);
      setMealResult(data);
    } catch (err) {
      setError(t('error'));
    } finally {
      setLoading(false);
    }
  };

  const handleAddFood = () => {
    if (foodResult) {
      addFoodToDiary(foodResult, 100); // Default to 100g
      setFoodResult(null);
      setQuery('');
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">{t('searchOrAnalyze')}</h1>
      </header>
      
      <div className="flex bg-gray-200 dark:bg-gray-800 rounded-full p-1">
        <button
          onClick={() => setActiveTab('food')}
          className={`w-1/2 py-2 rounded-full font-semibold transition-colors ${activeTab === 'food' ? 'bg-emerald-500 text-white' : 'text-gray-600 dark:text-gray-300'}`}
        >
          {t('foodAnalysis')}
        </button>
        <button
          onClick={() => setActiveTab('meal')}
          className={`w-1/2 py-2 rounded-full font-semibold transition-colors ${activeTab === 'meal' ? 'bg-emerald-500 text-white' : 'text-gray-600 dark:text-gray-300'}`}
        >
          {t('analyzeMeal')}
        </button>
      </div>

      {activeTab === 'food' && (
        <div className="space-y-4">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchFood')}
              className="w-full p-4 pl-12 pr-4 bg-white dark:bg-gray-800 rounded-xl shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          </div>
          <button
            onClick={handleFoodSearch}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-emerald-500 text-white p-4 rounded-xl shadow-md hover:bg-emerald-600 transition-colors disabled:bg-gray-400"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Search size={20} />}
            <span>{t('search')}</span>
          </button>
        </div>
      )}
      
      {activeTab === 'meal' && (
        <div className="space-y-4">
          <textarea
            value={mealQuery}
            onChange={(e) => setMealQuery(e.target.value)}
            placeholder={t('describeMeal')}
            rows={3}
            className="w-full p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button
            onClick={handleMealAnalysis}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-emerald-500 text-white p-4 rounded-xl shadow-md hover:bg-emerald-600 transition-colors disabled:bg-gray-400"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
            <span>{t('analyze')}</span>
          </button>
        </div>
      )}

      {loading && <div className="text-center"><Loader2 className="animate-spin inline-block" /> {t('loading')}</div>}
      {error && <div className="text-center text-red-500">{error}</div>}
      
      {foodResult && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg space-y-4 animate-fade-in">
          <h2 className="text-2xl font-bold capitalize">{foodResult.name}</h2>
          <h3 className="font-semibold text-gray-700 dark:text-gray-300">{t('nutritionalInfo')}</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-500 dark:text-gray-400">{t('calories')}</p>
                <p className="font-bold text-lg">{foodResult.calories} kcal</p>
            </div>
            <div className="text-center p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-500 dark:text-gray-400">{t('protein')}</p>
                <p className="font-bold text-lg">{foodResult.protein}g</p>
            </div>
            <div className="text-center p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-500 dark:text-gray-400">{t('carbs')}</p>
                <p className="font-bold text-lg">{foodResult.carbs}g</p>
            </div>
            <div className="text-center p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-500 dark:text-gray-400">{t('fats')}</p>
                <p className="font-bold text-lg">{foodResult.fat}g</p>
            </div>
          </div>
          {foodResult.classification && (
            <div>
                <h4 className="font-semibold">{t('classification')}:</h4>
                <p className="text-emerald-600 dark:text-emerald-400">{foodResult.classification}</p>
            </div>
          )}
          {foodResult.vitamins && foodResult.vitamins.length > 0 && (
            <div>
                <h4 className="font-semibold">{t('vitamins')}:</h4>
                <p className="text-gray-600 dark:text-gray-400">{foodResult.vitamins.join(', ')}</p>
            </div>
          )}
          <button onClick={handleAddFood} className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition-colors">{t('addToDiary')}</button>
        </div>
      )}

      {mealResult && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg space-y-4 animate-fade-in">
            <h2 className="text-2xl font-bold">{t('mealAnalysisResult')}</h2>
            <div className="space-y-3">
                <p><strong className="text-emerald-500">{t('estimatedCalories')}:</strong> {mealResult.estimatedCalories} kcal</p>
                <p><strong className="text-emerald-500">{t('nutritionSummary')}:</strong> {mealResult.nutritionSummary}</p>
                <p><strong className="text-emerald-500">{t('aiAnalysis')}:</strong> {mealResult.analysis}</p>
                <p><strong className="text-emerald-500">{t('aiSuggestion')}:</strong> {mealResult.suggestion}</p>
            </div>
        </div>
      )}
    </div>
  );
};

export default SearchPage;
