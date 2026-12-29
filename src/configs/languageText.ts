import {getTranslations} from "next-intl/server";
import {SITE_NAME} from "~/configs/site";
import {
  PRIVACY_POLICY_DESCRIPTION,
  PRIVACY_POLICY_MD,
  TERMS_OF_SERVICE_DESCRIPTION,
  TERMS_OF_SERVICE_MD
} from "~/configs/legalContent";

export const getIndexPageText = async () => {
  const tIndex = await getTranslations('IndexPageText');
  return {
    title: tIndex('title'),
    description: tIndex('description'),
    h1Text: tIndex('h1Text'),
    h2Text: tIndex('h2Text'),
    h2TextBegin: tIndex('h2TextBegin'),
    h2TextMiddle: tIndex('h2TextMiddle'),
    h2TextEnd: tIndex('h2TextEnd'),
    h2TextOrder: tIndex('h2TextOrder'),
  }
}

export const getCommonText = async () => {
  const tCommon = await getTranslations('CommonText');
  const tCommonAddition = await getTranslations('CommonTextAddition');
  return {
    loadingText: tCommon('loadingText'),
    placeholderText: tCommon('placeholderText'),
    buttonText: tCommon('buttonText'),
    footerDescText: tCommonAddition('footerDescText'),
    exploreMore: tCommonAddition('exploreMore'),
    contactTipBegin: tCommon('contactTipBegin'),
    contactTipEnd: tCommon('contactTipEnd'),
    createTextBegin: tCommonAddition('createTextBegin'),
    createTextEnd: tCommonAddition('createTextEnd'),
    getAnswerText: tCommonAddition('getAnswerText'),
    answerText: tCommonAddition('answerText'),
    chatQuestionText: tCommonAddition('chatQuestionText'),
    chatAnswerText: tCommonAddition('chatAnswerText'),
    inputTipText: tCommonAddition('inputTipText'),
    inputTipText2: tCommonAddition('inputTipText2'),
  }
}

export const getAuthText = async () => {
  const tAuth = await getTranslations('AuthText');
  return {
    loginText: tAuth('loginText'),
    loginModalDesc: tAuth('loginModalDesc'),
    loginModalButtonText: tAuth('loginModalButtonText'),
    logoutModalDesc: tAuth('logoutModalDesc'),
    confirmButtonText: tAuth('confirmButtonText'),
    cancelButtonText: tAuth('cancelButtonText'),
    toastConfirmText: tAuth('toastConfirmText'),
  }
}

export const getMenuText = async () => {
  const tMenu = await getTranslations('MenuText');
  return {
    header0: tMenu('header0'),
    header1: tMenu('header1'),
    footerLegal: tMenu('footerLegal'),
    footerLegal0: tMenu('footerLegal0'),
    footerLegal1: tMenu('footerLegal1'),
    footerContact: tMenu('footerContact')
  }
}


export const getPrivacyPolicyText = async () => {
  return {
    title: 'Privacy Policy | ' + SITE_NAME,
    description: PRIVACY_POLICY_DESCRIPTION,
    h1Text: 'Privacy Policy',
    detailText: PRIVACY_POLICY_MD,
  }
}


export const getTermsOfServiceText = async () => {
  return {
    title: 'Terms of Service | ' + SITE_NAME,
    description: TERMS_OF_SERVICE_DESCRIPTION,
    h1Text: 'Terms of Service',
    detailText: TERMS_OF_SERVICE_MD,
  }
}

export const getDiscoverPageText = async () => {
  const tDiscover = await getTranslations('DiscoverPageText');
  return {
    title: tDiscover('title'),
    description: tDiscover('description'),
    h1Text: tDiscover('h1Text'),
    h2Text: tDiscover('h2Text'),
  }
}

export const getMyPageText = async () => {
  const tMy = await getTranslations('MyPageText');
  return {
    title: tMy('title'),
    description: tMy('description'),
    h1Text: tMy('h1Text'),
    askNew: tMy('askNew'),
  }
}

export const getChatPageText = async () => {
  const tChat = await getTranslations('ChatPageText');
  return {
    description: tChat('description'),
    chatWithBegin: tChat('chatWithBegin'),
    chatWithMiddle: tChat('chatWithMiddle'),
    chatWithEnd: tChat('chatWithEnd'),
    chatWithOrder: tChat('chatWithOrder'),
  }
}
