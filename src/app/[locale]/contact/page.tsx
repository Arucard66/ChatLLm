import HeadInfo from "~/components/HeadInfo";
import Header from "~/components/Header";
import Footer from "~/components/Footer";
import {unstable_setRequestLocale} from 'next-intl/server';
import {SITE_NAME, SITE_URL} from "~/configs/site";

const CONTACT_EMAIL = '1712227983@qq.com';
const GITHUB_REPO_URL = 'https://github.com/Arucard66/ChatLLm';


export default function ContactPage({params: {locale = ''}}) {
  unstable_setRequestLocale(locale);

  const title = `Contact Us | ${SITE_NAME}`;
  const description = `Contact ${SITE_NAME} with questions, corrections, or privacy requests about the free AI side-hustle planner for teenagers.`;

  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact ${SITE_NAME}`,
    url: `${SITE_URL}/contact`,
    description,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  };

  return (
    <>
      <HeadInfo
        locale={locale}
        page="contact"
        title={title}
        description={description}
      />
      <Header
        locale={locale}
        page="contact"
      />
      <main className="mx-auto w-full max-w-3xl px-5 py-12">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-700">Get in touch</p>
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
          Contact {SITE_NAME}
        </h1>
        <p className="mb-8 text-lg leading-relaxed text-gray-600">
          Have a question about the guide, a correction to a method or earning estimate, or a privacy
          request about a saved AI plan? We would love to hear from you. We usually reply within a
          few business days.
        </p>

        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-2 text-lg font-bold text-gray-900">Email us</h2>
            <p className="mb-3 text-sm leading-relaxed text-gray-600">
              The best way to reach us for privacy requests, corrections, or partnership questions.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="break-all text-sm font-semibold text-emerald-700 hover:text-emerald-900"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-2 text-lg font-bold text-gray-900">Open a GitHub issue</h2>
            <p className="mb-3 text-sm leading-relaxed text-gray-600">
              Found a broken page, a typo, or a factual mistake in the guide? Report it in our public
              repository.
            </p>
            <a
              href={`${GITHUB_REPO_URL}/issues`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-emerald-700 hover:text-emerald-900"
            >
              github.com/Arucard66/ChatLLm/issues
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm leading-relaxed text-gray-700">
          <h2 className="mb-2 text-base font-bold text-gray-900">A note for visitors under 18</h2>
          <p>
            If you are under 18, please ask a parent or guardian to help you contact us, especially
            for anything involving money, accounts, or personal information. Never send us passwords,
            bank details, or payment credentials — we will never ask for them. See our{' '}
            <a href="/privacy-policy" className="font-semibold text-emerald-700 underline">Privacy Policy</a>{' '}
            and{' '}
            <a href="/terms-of-service" className="font-semibold text-emerald-700 underline">Terms of Service</a>.
          </p>
        </div>
      </main>
      <Footer
        locale={locale}
        page="contact"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(contactJsonLd).replace(/</g, '\\u003c')}}
      />
    </>
  );
}
