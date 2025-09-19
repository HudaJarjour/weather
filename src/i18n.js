// i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      ar: {
        translation: {
          "hello world":"أهلا بالعالم",
          "Jableh":"جبلة",
          "min":"الصغرى",
          "max":"الكبرى",
          "clear sky":"سماء صافية",
          "few clouds":"غيوم قليلة",
         "scattered clouds":"غيوم متفرقة",
         "broken clouds":"غيوم متكسرة",
         "shower rain":"زخات مطر",
         "rain":"ماطر",
         "thunderstorm":"عاصفة رعدية",
         "snow":"ثلج",
         "mist":"ضباب",
         "overcast clouds":"ملبدة بالغيوم"
        }
      }
    },
    lng: "ar", // اللغة الافتراضية
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
