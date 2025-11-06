
import { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { translations } from '../utils/localization';

export const useLocalization = () => {
  const context = useContext(AppContext);
  const lang = context?.userProfile?.language || context?.language || 'en';

  const t = (key: string): string => {
    return translations[lang][key] || key;
  };

  return t;
};
