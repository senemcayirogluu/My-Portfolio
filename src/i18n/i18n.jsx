import { useLanguage } from "../context/LanguageContext";
import * as dataTR from "../constants/data_tr";
import * as dataEN from "../constants/data_en";

export const useI18nData = () => {
  const { language } = useLanguage();
  return language === "tr" ? dataTR : dataEN;
};
