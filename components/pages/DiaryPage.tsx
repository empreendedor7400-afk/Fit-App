
import React, { useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { useLocalization } from '../../hooks/useLocalization';
import { calculateDailyCalories, getMacroGoals } from '../../utils/helpers';
import { Trash2, PlusCircle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const DiaryPage: React.FC = () => {
  const context = useContext(AppContext);
  const t = useLocalization();

  if (!context || !context.userProfile) return null;

  const { diary, userProfile, clearDiary } = context;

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
    { name: t('protein'), value: consumedTotals.protein },
    { name: t('carbs'), value: consumedTotals.carbs },
    { name: t('fats'), value: consumedTotals.fat },
  ];
  const COLORS = ['#34D399', '#60A5FA', '#FBBF24'];

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">{t('myDiary')} - {t('today')}</h1>
        {diary.length > 0 && 
            <button onClick={clearDiary} className="text-red-500 hover:text-red-700">
                <Trash2 size={24} />
            </button>
        }
      </header>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
        <h2 className="text-lg font-semibold mb-4">{t('totalConsumed')}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <p className="font-bold text-xl text-emerald-500">{Math.round(consumedTotals.calories)}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('calories')}</p>
          </div>
          <div>
            <p className="font-bold text-xl text-green-500">{Math.round(consumedTotals.protein)}g</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('protein')}</p>
          </div>
          <div>
            <p className="font-bold text-xl text-blue-500">{Math.round(consumedTotals.carbs)}g</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('carbs')}</p>
          </div>
          <div>
            <p className="font-bold text-xl text-yellow-500">{Math.round(consumedTotals.fat)}g</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('fats')}</p>
          </div>
        </div>
        <div className="h-64 mt-4">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie data={chartData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8" paddingAngle={5} dataKey="value" labelLine={false} label={({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
                        const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                        const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
                        const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);
                        return (
                            <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
                                {`${(percent * 100).toFixed(0)}%`}
                            </text>
                        );
                    }}>
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
      </div>
      
      <div className="space-y-4">
        {diary.length > 0 ? (
          diary.map((entry, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md flex justify-between items-center">
              <div>
                <p className="font-semibold capitalize">{entry.food.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{entry.quantity}g - {Math.round(entry.food.calories * (entry.quantity / 100))} kcal</p>
              </div>
              <div className="text-right text-xs">
                <p>P: {Math.round(entry.food.protein * (entry.quantity/100))}g</p>
                <p>C: {Math.round(entry.food.carbs * (entry.quantity/100))}g</p>
                <p>F: {Math.round(entry.food.fat * (entry.quantity/100))}g</p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <p className="text-gray-500 dark:text-gray-400">{t('noEntries')}</p>
            <p className="font-semibold mt-2">{t('addFirstMeal')}</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default DiaryPage;
