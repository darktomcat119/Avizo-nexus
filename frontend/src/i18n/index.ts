import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enCommon    from './locales/en/common.json';
import enAuth      from './locales/en/auth.json';
import enDashboard from './locales/en/dashboard.json';
import enLanding   from './locales/en/landing.json';
import enVitals    from './locales/en/vitals.json';
import enNutrition from './locales/en/nutrition.json';
import enMind      from './locales/en/mind.json';
import enRewards   from './locales/en/rewards.json';
import enProfile   from './locales/en/profile.json';
import enDoctors     from './locales/en/doctors.json';
import enOnboarding  from './locales/en/onboarding.json';

import ptCommon    from './locales/pt-BR/common.json';
import ptAuth      from './locales/pt-BR/auth.json';
import ptDashboard from './locales/pt-BR/dashboard.json';
import ptLanding   from './locales/pt-BR/landing.json';
import ptVitals    from './locales/pt-BR/vitals.json';
import ptNutrition from './locales/pt-BR/nutrition.json';
import ptMind      from './locales/pt-BR/mind.json';
import ptRewards   from './locales/pt-BR/rewards.json';
import ptProfile   from './locales/pt-BR/profile.json';
import ptDoctors     from './locales/pt-BR/doctors.json';
import ptOnboarding  from './locales/pt-BR/onboarding.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        common: enCommon, auth: enAuth, dashboard: enDashboard, landing: enLanding,
        vitals: enVitals, nutrition: enNutrition, mind: enMind, rewards: enRewards,
        profile: enProfile, doctors: enDoctors, onboarding: enOnboarding,
      },
      'pt-BR': {
        common: ptCommon, auth: ptAuth, dashboard: ptDashboard, landing: ptLanding,
        vitals: ptVitals, nutrition: ptNutrition, mind: ptMind, rewards: ptRewards,
        profile: ptProfile, doctors: ptDoctors, onboarding: ptOnboarding,
      },
    },
    fallbackLng: 'pt-BR',
    defaultNS: 'common',
    interpolation: { escapeValue: false },
    detection: { order: ['localStorage', 'navigator'], caches: ['localStorage'] },
  });

export default i18n;
