import ChatPlanner from "~/components/ChatPlanner";
import SeoContent from "~/components/SeoContent";
import HeadInfo from "~/components/HeadInfo";
import Header from "~/components/Header";
import Footer from "~/components/Footer";
import {unstable_setRequestLocale} from 'next-intl/server';
import {getLatestChatResultList} from "~/servers/chatRecord";
import {
  SITE_DESCRIPTION,
  SITE_HERO_BADGE,
  SITE_HERO_SUBHEAD,
  SITE_TITLE
} from "~/configs/site";

export const dynamic = 'force-dynamic';

const HERO_STATS = [
  {strong: '$0 Startup', text: 'Every method starts with free AI tiers'},
  {strong: 'No Coding Required', text: '8 of 10 paths need zero programming'},
  {strong: '13–19 Age Safe', text: 'Clear guardian & payment rules included'},
  {strong: 'Realistic Targets', text: 'Built to help you earn your first $100'},
];

export default async function IndexPage({params: {locale = ''}}) {
  // Enable static rendering
  unstable_setRequestLocale(locale);

  let resultInfoListInit: any[] = [];
  try {
    resultInfoListInit = await getLatestChatResultList(locale);
  } catch (e) {
    console.error('Failed to load latest chat list', e);
  }

  return (
    <>
      <HeadInfo
        locale={locale}
        page=""
        title={SITE_TITLE}
        description={SITE_DESCRIPTION}
      />
      <Header
        locale={locale}
        page=""
      />
      <main>
        <section className="border-b border-gray-100 bg-gradient-to-b from-emerald-50 to-[#f8f9fb]">
          <div className="mx-auto max-w-5xl px-5 pb-6 pt-12 text-center">
            <span
              className="mb-4 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-800">
              {SITE_HERO_BADGE}
            </span>
            <h1 className="mb-4 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-5xl">
              {SITE_TITLE}
            </h1>
            <p className="mx-auto max-w-3xl text-base leading-relaxed text-gray-600 md:text-lg">
              {SITE_HERO_SUBHEAD}
            </p>
            <div className="mx-auto mt-6 grid max-w-4xl grid-cols-2 gap-3 md:grid-cols-4">
              {
                HERO_STATS.map((stat) => (
                  <div key={stat.strong} className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-left">
                    <strong className="block text-sm font-bold text-emerald-800 md:text-base">{stat.strong}</strong>
                    <span className="text-xs text-gray-500 md:text-sm">{stat.text}</span>
                  </div>
                ))
              }
            </div>
          </div>
        </section>

        <section className="pb-4 pt-8">
          <ChatPlanner
            locale={locale}
            resultInfoListInit={resultInfoListInit}
          />
        </section>

        <SeoContent/>
      </main>
      <Footer
        locale={locale}
        page=""
      />
    </>
  )
}
