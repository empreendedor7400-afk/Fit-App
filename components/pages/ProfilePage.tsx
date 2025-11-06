
import React, { useContext, useState } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { useLocalization } from '../../hooks/useLocalization';
import { UserProfile, Language, Objective, Sex, Theme, WeightEntry } from '../../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ProfilePage: React.FC = () => {
  const context = useContext(AppContext);
  const t = useLocalization();
  
  if (!context || !context.userProfile) return null;

  const { userProfile, setUserProfile, theme, setTheme } = context;

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<UserProfile>(userProfile);
  const [newWeight, setNewWeight] = useState<number>(userProfile.weight);

  const handleSave = () => {
    setUserProfile(formData);
    setIsEditing(false);
  };

  const handleWeightUpdate = () => {
    const newEntry: WeightEntry = { date: new Date().toISOString(), weight: newWeight };
    const updatedProfile = {
      ...userProfile,
      weight: newWeight,
      weightHistory: [...userProfile.weightHistory, newEntry]
    };
    setUserProfile(updatedProfile);
    setFormData(updatedProfile);
  };
  
  const formattedWeightHistory = userProfile.weightHistory.map(entry => ({
      ...entry,
      date: new Date(entry.date).toLocaleDateString(userProfile.language)
  }));

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold">{t('myProfile')}</h1>
      </header>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg space-y-4">
        <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">{t('yourProgress')}</h2>
        </div>
        <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formattedWeightHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                    <XAxis dataKey="date" tick={{ fill: 'currentColor' }} className="text-sm" />
                    <YAxis tick={{ fill: 'currentColor' }} />
                    <Tooltip contentStyle={{ backgroundColor: theme === 'dark' ? '#374151' : '#fff', border: 'none' }} />
                    <Line type="monotone" dataKey="weight" stroke="#10B981" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                </LineChart>
            </ResponsiveContainer>
        </div>
        <div className="flex gap-4">
            <input type="number" value={newWeight} onChange={e => setNewWeight(parseFloat(e.target.value))} className="w-full p-2 rounded-lg bg-gray-100 dark:bg-gray-700"/>
            <button onClick={handleWeightUpdate} className="bg-emerald-500 text-white px-4 py-2 rounded-lg">{t('updateWeight')}</button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg space-y-4">
        <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">{t('updateProfile')}</h2>
            <button onClick={() => setIsEditing(!isEditing)} className="text-emerald-500 font-semibold">{isEditing ? t('back') : 'Edit'}</button>
        </div>
        {isEditing ? (
            <div className="space-y-4">
              <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-3 rounded-lg bg-gray-100 dark:bg-gray-700"/>
              <input type="number" value={formData.age} onChange={e => setFormData({...formData, age: parseInt(e.target.value)})} className="w-full p-3 rounded-lg bg-gray-100 dark:bg-gray-700"/>
              <input type="number" value={formData.height} onChange={e => setFormData({...formData, height: parseInt(e.target.value)})} className="w-full p-3 rounded-lg bg-gray-100 dark:bg-gray-700"/>
              <button onClick={handleSave} className="w-full bg-emerald-500 text-white p-3 rounded-lg">{t('save')}</button>
            </div>
        ) : (
            <div className="grid grid-cols-2 gap-4">
                <div><span className="font-semibold">{t('name')}:</span> {userProfile.name}</div>
                <div><span className="font-semibold">{t('age')}:</span> {userProfile.age}</div>
                <div><span className="font-semibold">{t('weight')}:</span> {userProfile.weight}kg</div>
                <div><span className="font-semibold">{t('height')}:</span> {userProfile.height}cm</div>
            </div>
        )}
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg space-y-4">
         <h2 className="text-xl font-semibold">{t('appSettings')}</h2>
         <div className="flex justify-between items-center">
            <label className="font-semibold">{t('theme')}</label>
            <div className="flex gap-2 bg-gray-200 dark:bg-gray-700 p-1 rounded-full">
                <button onClick={() => setTheme('light')} className={`px-4 py-1 rounded-full ${theme === 'light' ? 'bg-white' : ''}`}>{t('light')}</button>
                <button onClick={() => setTheme('dark')} className={`px-4 py-1 rounded-full text-white ${theme === 'dark' ? 'bg-gray-800' : ''}`}>{t('dark')}</button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default ProfilePage;
