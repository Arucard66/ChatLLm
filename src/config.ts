import {Pathnames} from 'next-intl/navigation';

export const locales = ['en'] as const;

export const languages = [
  {
    code: "en-US",
    lang: "en",
    language: "English",
    languageInChineseSimple: "英语"
  }
]

export const languagesEn = [
  {
    code: "en-US",
    lang: "en",
    language: "English",
    languageInChineseSimple: "英语"
  }
]

export const pathnames = {
  '/': '/',
} satisfies Pathnames<typeof locales>;

// Use the default: `always`，设置为 as-needed可不显示默认路由
export const localePrefix = 'as-needed';

export type AppPathnames = keyof typeof pathnames;


export const getLanguageByLang = (lang) => {
  for (let i = 0; i < languages.length; i++) {
    if (lang == languages[i].lang) {
      return languages[i];
    }
  }
  return languages[0];
}


export const langCode = ['en'];
