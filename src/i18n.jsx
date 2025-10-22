import i18n from "i18next";

import { initReactI18next } from "react-i18next";

import cn from "./locales/cn/translate.json";
import arb from "./locales/arb/translate.json";
import en from "./locales/en/translate.json";
import sp from "./locales/sp/translate.json";
import fr from "./locales/fr/translate.json";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    cn: { translation: cn },
    arb: { translation: arb },
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  },
});

export default i18n;
