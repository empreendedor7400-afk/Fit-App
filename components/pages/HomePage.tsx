
import React, { useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { useLocalization } from '../../hooks/useLocalization';
import { calculateDailyCalories, getMacroGoals } from '../../utils/helpers';
import { Page } from '../../types';
import { PlusCircle, Bot } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';


interface HomePageProps {
  setActivePage: (page: Page) => void;
}

const StatCard: React.FC<{ title: string; consumed: number; goal: number; unit: string; color: string }> = ({ title, consumed, goal, unit, color }) => (
  <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md flex-1">
    <div className="flex justify-between items-center mb-2">
      <h3 className="font-semibold text-gray-700 dark:text-gray-300">{title}</h3>
      <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: color }}></div>
    </div>
    <p className="text-2xl font-bold text-gray-900 dark:text-white">{Math.round(consumed)}</p>
    <p className="text-sm text-gray-500 dark:text-gray-400">/ {Math.round(goal)} {unit}</p>
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-3">
      <div className={`h-2 rounded-full`} style={{ width: `${Math.min((consumed / goal) * 100, 100)}%`, backgroundColor: color }}></div>
    </div>
  </div>
);

const HomePage: React.FC<HomePageProps> = ({ setActivePage }) => {
  const context = useContext(AppContext);
  const t = useLocalization();

  if (!context || !context.userProfile) return null;

  const { userProfile, diary } = context;

  const dailyCalorieGoal = calculateDailyCalories(userProfile);
  const macroGoals = getMacroGoals(dailyCalorieGoal, userProfile.objective);

  const consumedTotals = diary.reduce((acc, entry) => {
    const scale = entry.quantity / 100;
    acc.calories += entry.food.calories * scale;
    acc.protein += entry.food.protein * scale;
    acc.carbs += entry.food.carbs * scale;
    acc.fat += entry.food.fat * scale;
    return acc;
  }, { calories: 0, protein: 0, carbs: 0, fat: 0 });

  const chartData = [
    { name: t('protein'), consumed: consumedTotals.protein, goal: macroGoals.protein, unit: 'g' },
    { name: t('carbs'), consumed: consumedTotals.carbs, goal: macroGoals.carbs, unit: 'g' },
    { name: t('fats'), consumed: consumedTotals.fat, goal: macroGoals.fat, unit: 'g' },
  ];
  
  const colors = ['#34D399', '#60A5FA', '#FBBF24'];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t('greeting')}, {userProfile.name}!</h1>
        <p className="text-gray-500 dark:text-gray-400">{t('yourDailySummary')}</p>
      </header>
      
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
        <h2 className="text-lg font-semibold mb-4">{t('calories')}</h2>
        <div className="flex items-baseline justify-center gap-2">
            <span className="text-5xl font-bold text-emerald-500">{Math.round(consumedTotals.calories)}</span>
            <span className="text-xl text-gray-500 dark:text-gray-400">/ {Math.round(dailyCalorieGoal)} kcal</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mt-4">
            <div className="bg-emerald-500 h-3 rounded-full" style={{ width: `${Math.min((consumedTotals.calories / dailyCalorieGoal) * 100, 100)}%` }}></div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <StatCard title={t('protein')} consumed={consumedTotals.protein} goal={macroGoals.protein} unit="g" color="#34D399" />
        <StatCard title={t('carbs')} consumed={consumedTotals.carbs} goal={macroGoals.carbs} unit="g" color="#60A5FA" />
        <StatCard title={t('fats')} consumed={consumedTotals.fat} goal={macroGoals.fat} unit="g" color="#FBBF24" />
      </div>

      <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-lg h-64">
        <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">Macros</h2>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 20, left: -20, bottom: 20 }}>
            <XAxis type="number" hide />
            <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} tick={{ fill: 'currentColor' }} className="text-gray-600 dark:text-gray-400" />
            <Tooltip
              cursor={{fill: 'transparent'}}
              contentStyle={{
                background: 'rgba(255, 255, 255, 0.8)',
                border: '1px solid #ddd',
                borderRadius: '8px',
              }}
              formatter={(value, name) => [`${Math.round(Number(value))} g`, name === 'consumed' ? t('consumed') : t('goal')]}
            />
            <Legend verticalAlign="top" align="right" iconType="circle" />
            <Bar dataKey="consumed" name={t('consumed')} stackId="a" fill="#4B5563" radius={[5, 5, 5, 5]} barSize={15}>
                {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
            </Bar>
            <Bar dataKey="goal" name={t('goal')} stackId="b" fill="#E5E7EB" radius={[5, 5, 5, 5]} barSize={15} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4">{t('quickActions')}</h2>
        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => setActivePage('search')} className="flex items-center justify-center gap-2 bg-emerald-500 text-white p-4 rounded-xl shadow-md hover:bg-emerald-600 transition-colors">
            <PlusCircle size={20} />
            <span>{t('addMeal')}</span>
          </button>
          <button onClick={() => setActivePage('plan')} className="flex items-center justify-center gap-2 bg-blue-500 text-white p-4 rounded-xl shadow-md hover:bg-blue-600 transition-colors">
            <Bot size={20} />
            <span>{t('viewPlan')}</span>
          </button>
        </div>
      </div>
      
       <div className="text-center p-4 bg-emerald-100 dark:bg-emerald-900/50 rounded-lg">
        <p className="text-emerald-800 dark:text-emerald-300 font-medium">{t('motivation')}</p>
      </div>

    </div>
  );
};

export default HomePage;
