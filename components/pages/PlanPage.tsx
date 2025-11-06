
import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { useLocalization } from '../../hooks/useLocalization';
import { generateMealPlan } from '../../services/geminiService';
import { MealPlan } from '../../types';
import { Loader2, Bot } from 'lucide-react';

const PlanPage: React.FC = () => {
  const context = useContext(AppContext);
  const t = useLocalization();
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeDay, setActiveDay] = useState('day1');

  if (!context || !context.userProfile) return null;
  const { userProfile, mealPlan, setMealPlan } = context;

  const handleGeneratePlan = async () => {
    setLoading(true);
    setError('');
    try {
      const plan = await generateMealPlan(userProfile);
      setMealPlan(plan);
    } catch (err) {
      setError(t('error'));
    } finally {
      setLoading(false);
    }
  };

  const DayButton: React.FC<{ day: string; dayNumber: number }> = ({ day, dayNumber }) => (
    <button
      onClick={() => setActiveDay(day)}
      className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-colors ${activeDay === day ? 'bg-emerald-500 text-white' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
    >
      {dayNumber}
    </button>
  );

  const MealCard: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
    <div className="bg-white dark:bg-gray-700 p-4 rounded-xl">
        <h4 className="font-bold text-emerald-600 dark:text-emerald-400 mb-2">{title}</h4>
        <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
            {items.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
    </div>
  )

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">{t('myPlan')}</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">{t('planDescription')}</p>
      </header>

      <button
        onClick={handleGeneratePlan}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-emerald-500 text-white p-4 rounded-xl shadow-md hover:bg-emerald-600 transition-colors disabled:bg-gray-400"
      >
        {loading ? <Loader2 className="animate-spin" /> : <Bot size={20} />}
        <span>{t('generatePlan')}</span>
      </button>

      {loading && <div className="text-center p-4 bg-blue-100 dark:bg-blue-900/50 rounded-lg">{t('generatingPlan')}</div>}
      {error && <div className="text-center text-red-500">{error}</div>}

      {mealPlan && (
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-2xl space-y-4">
          <div className="flex justify-between items-center overflow-x-auto pb-2 gap-2">
            {Object.keys(mealPlan).map((day, index) => (
              <DayButton key={day} day={day} dayNumber={index + 1} />
            ))}
          </div>
          
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-center">{t('planFor')} {activeDay.replace('day', 'Dia ')}</h3>
            <MealCard title={t('breakfast')} items={mealPlan[activeDay]?.breakfast || []} />
            <MealCard title={t('lunch')} items={mealPlan[activeDay]?.lunch || []} />
            <MealCard title={t('snack')} items={mealPlan[activeDay]?.snack || []} />
            <MealCard title={t('dinner')} items={mealPlan[activeDay]?.dinner || []} />
          </div>
        </div>
      )}
    </div>
  );
};

export default PlanPage;
