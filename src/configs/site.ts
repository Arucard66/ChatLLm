export const SITE_NAME = 'Teenager Making Money With AI';

export const SITE_KEYWORD = 'teenager making money with ai';

export const SITE_TITLE = 'Teenager Making Money With AI: 10 Real Ways to Earn in 2026';

export const SITE_DESCRIPTION =
  'Practical 2026 guide & free AI side-hustle planner for a teenager making money with AI (ages 13–19). $0 startup paths, real earnings & parent-safe tips.';

const resolveSiteUrl = () => {
  const explicit = (process.env.NEXT_PUBLIC_SITE_URL || '').trim();
  const vercelProdHost = (process.env.VERCEL_PROJECT_PRODUCTION_URL || '').trim();
  const isLocalExplicit = /^https?:\/\/(localhost|127\.0\.0\.1)/i.test(explicit);

  // On Vercel (production build/runtime) prefer the official production domain.
  if (vercelProdHost && (process.env.VERCEL_ENV === 'production' || process.env.VERCEL === '1')) {
    return `https://${vercelProdHost.replace(/^https?:\/\//, '')}`.replace(/\/+$/, '');
  }
  if (explicit && !isLocalExplicit) {
    return explicit.replace(/\/+$/, '');
  }
  return 'https://chat-l-lm.vercel.app';
};

export const SITE_URL = resolveSiteUrl();

export const SITE_HERO_BADGE = '2026 Safe & Practical Guide · Ages 13–19';

export const SITE_HERO_SUBHEAD =
  'You saw the viral headlines about teens making thousands overnight with AI—now here is the honest, $0-startup playbook. Learn how to make money with AI as a teenager using free tools, parent-safe workflows, and real skills small businesses actually pay for.';

export const SITE_PLANNER_PLACEHOLDER =
  "e.g., I'm 16, have 5 hours/week, no coding skills — give me a $0 AI plan to make my first $100.";

export const SITE_PLANNER_BUTTON = 'Get My AI Plan';

export const SITE_PLANNER_EXAMPLES: string[] = [
  "I'm 15, have 4 hours/week, only a phone — give me a $0 AI plan to earn my first $50.",
  "I'm 17, can edit video but can't code — what AI side hustle fits me in 2026?",
  "I'm 14 and want to save for a laptop — a parent-safe AI plan with free tools only.",
];
