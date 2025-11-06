
import React, { useState, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { Language, Objective, Sex, UserProfile } from '../types';
import { translations } from '../utils/localization';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const Onboarding: React.FC = () => {
  const context = useContext(AppContext);
  const [step, setStep] = useState(1);
  const [lang, setLang] = useState<Language>('en');
  
  const [formData, setFormData] = useState<{
    objective: Objective;
    name: string;
    age: number;
    weight: number;
    height: number;
    sex: Sex;
  }>({
    objective: 'maintain',
    name: '',
    age: 25,
    weight: 70,
    height: 175,
    sex: 'male',
  });

  const t = (key: string) => translations[lang][key] || key;
  
  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handleFinish = () => {
    if (context) {
      const newUserProfile: UserProfile = {
        ...formData,
        language: lang,
        theme: 'light',
        weightHistory: [{ date: new Date().toISOString(), weight: formData.weight }]
      };
      context.setUserProfile(newUserProfile);
      context.setLanguage(lang);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1: // Language
        return (
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-6">{t('selectLanguage')}</h2>
            <div className="space-y-3">
              {(['pt', 'en', 'es'] as Language[]).map(l => (
                <button
                  key={l}
                  onClick={() => { setLang(l); handleNext(); }}
                  className="w-full text-lg bg-emerald-500 text-white py-3 px-4 rounded-lg hover:bg-emerald-600 transition-colors"
                >
                  {l === 'pt' ? 'Português 🇧🇷' : l === 'en' ? 'English 🇺🇸' : 'Español 🇪🇸'}
                </button>
              ))}
            </div>
          </div>
        );
      case 2: // Goal
        return (
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-6">{t('whatsYourGoal')}</h2>
            <div className="space-y-3">
              {(['lose', 'maintain', 'gain'] as Objective[]).map(o => (
                <button
                  key={o}
                  onClick={() => { setFormData({ ...formData, objective: o }); handleNext(); }}
                  className="w-full text-lg bg-white dark:bg-gray-700 py-3 px-4 rounded-lg border-2 border-emerald-500 hover:bg-emerald-50 dark:hover:bg-gray-600 transition-colors"
                >
                  {o === 'lose' ? t('loseWeight') : o === 'maintain' ? t('maintainWeight') : t('gainMuscle')}
                </button>
              ))}
            </div>
          </div>
        );
      case 3: // User Info
        return (
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-6">{t('tellUsAboutYou')}</h2>
            <div className="space-y-4 text-left">
              <input type="text" placeholder={t('name')} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-3 rounded-lg bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-emerald-500 focus:outline-none"/>
              <input type="number" placeholder={t('age')} value={formData.age} onChange={e => setFormData({...formData, age: parseInt(e.target.value) || 0})} className="w-full p-3 rounded-lg bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-emerald-500 focus:outline-none"/>
              <input type="number" placeholder={t('weight')} value={formData.weight} onChange={e => setFormData({...formData, weight: parseFloat(e.target.value) || 0})} className="w-full p-3 rounded-lg bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-emerald-500 focus:outline-none"/>
              <input type="number" placeholder={t('height')} value={formData.height} onChange={e => setFormData({...formData, height: parseInt(e.target.value) || 0})} className="w-full p-3 rounded-lg bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-emerald-500 focus:outline-none"/>
              <select value={formData.sex} onChange={e => setFormData({...formData, sex: e.target.value as Sex})} className="w-full p-3 rounded-lg bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-emerald-500 focus:outline-none appearance-none">
                <option value="male">{t('male')}</option>
                <option value="female">{t('female')}</option>
              </select>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 flex flex-col justify-center items-center p-4">
        <div className="w-full max-w-md">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-emerald-500">{t('appName')}</h1>
                <p className="text-gray-600 dark:text-gray-400">{t('slogan')}</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg transition-all duration-500">
                {renderStep()}
            </div>

            <div className="flex justify-between mt-8">
                {step > 1 && step < 4 && (
                    <button onClick={handleBack} className="flex items-center gap-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 py-2 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                        <ArrowLeft size={20} />
                        {t('back')}
                    </button>
                )}
                {step === 3 ? (
                    <button onClick={handleFinish} disabled={!formData.name} className="flex items-center gap-2 bg-emerald-500 text-white py-2 px-4 rounded-lg hover:bg-emerald-600 transition-colors disabled:bg-gray-400">
                        {t('finish')}
                    </button>
                ) : step < 3 && step > 1 && (
                     <button onClick={handleNext} className="flex items-center gap-2 bg-emerald-500 text-white py-2 px-4 rounded-lg hover:bg-emerald-600 transition-colors ml-auto">
                        {t('next')}
                        <ArrowRight size={20} />
                    </button>
                )}
            </div>
        </div>
    </div>
  );
};

export default Onboarding;
