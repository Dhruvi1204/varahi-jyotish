import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import gu from './gu.json';

i18n.use(initReactI18next).init({
  resources: {
    gu: { translation: gu },
    en: { translation: en },
  },
  lng: localStorage.getItem('varahi-language') || 'gu',
  fallbackLng: 'gu',
  interpolation: { escapeValue: false },
});

export default i18n;
