import { SEO_FAQS, SEO_METHODS, SEO_SAFETY_RULES } from '~/configs/seoContent';

const difficultyPill: Record<string, string> = {
  Beginner: 'bg-emerald-50 text-emerald-800',
  Intermediate: 'bg-indigo-50 text-indigo-700',
  Advanced: 'bg-amber-50 text-amber-800',
};

const jsonLdString = (data: unknown) =>
  JSON.stringify(data).replace(/</g, '\\u003c');

const SeoContent = () => {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SEO_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="w-full bg-white text-gray-900">
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-4 md:px-8">
        {/* Guide intro & mandatory H2 */}
        <section id="methods" className="scroll-mt-24 border-t border-gray-200 pt-14">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
            Step-by-Step Playbook
          </p>
          <h2 className="mb-4 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
            How Are Teenagers Making Money With AI? (10 Real Ways in 2026)
          </h2>
          <p className="mb-8 max-w-3xl text-lg leading-relaxed text-gray-600">
            If you are wondering <strong>how to make money with AI as a teenager</strong> without
            falling for get-rich-quick hype, start with one concrete deliverable. Each method below
            lists what you actually do, the free tools to use, realistic beginner pay, and your
            first step today. The goal is simple: learn how to{' '}
            <strong>make money with AI as a teenager</strong> in 2026 with $0 startup cost and a
            parent-safe setup at every step.
          </p>

          {/* Story box */}
          <div className="mb-8 rounded-2xl border border-gray-200 border-l-4 border-l-emerald-700 bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-bold">
              Why &ldquo;Teenager Making Money With AI&rdquo; Went Viral in December 2026
            </h3>
            <p className="mb-3 leading-relaxed text-gray-600">
              Search interest spiked after CNBC highlighted 16-year-old Evan Coxon and his partner
              Jack Heuser, who built <strong>Ride FX</strong>—a niche web app wrapping existing AI
              video tools for e-bike riders—and generated over $22,700 in a single viral day.
            </p>
            <p className="leading-relaxed text-gray-600">
              <strong>The real lesson:</strong> They didn&apos;t invent a new AI model from scratch.
              They solved one specific problem for an audience they already understood. Even if you
              don&apos;t code, you can apply the exact same principle to local businesses, creators,
              and students today.
            </p>
          </div>

          {/* Compare table */}
          <h3 className="mb-5 text-2xl font-bold tracking-tight">
            10 AI Side Hustles for Teenagers Compared
          </h3>
          <div className="mb-12 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <th className="px-4 py-3 font-bold">Method</th>
                  <th className="px-4 py-3 font-bold">Free AI Tools</th>
                  <th className="px-4 py-3 font-bold">Typical Starter Pay</th>
                  <th className="px-4 py-3 font-bold">Startup Cost</th>
                  <th className="px-4 py-3 font-bold">Difficulty</th>
                </tr>
              </thead>
              <tbody>
                {SEO_METHODS.map((method) => (
                  <tr key={method.num} className="border-t border-gray-200 align-top">
                    <td className="px-4 py-3">
                      <span className="font-bold text-gray-900">
                        {Number(method.num)}. {method.title}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{method.tools}</td>
                    <td className="px-4 py-3 text-gray-600">{method.pay}</td>
                    <td className="px-4 py-3 text-gray-600">{method.startupCost}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          difficultyPill[method.difficulty] || difficultyPill.Beginner
                        }`}
                      >
                        {method.difficulty}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mb-12 max-w-3xl text-sm text-gray-500">
            Compare startup cost, free tools, beginner difficulty, and typical starter rates before
            picking your first project. Rates reflect realistic entry-level freelance deliverables
            (below U.S. BLS experienced-worker medians).
          </p>

          {/* Method cards */}
          <h3 className="mb-6 text-2xl font-bold tracking-tight">
            The 10 Methods in Detail (What to Do, Free Tools, Earnings &amp; First Step)
          </h3>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SEO_METHODS.map((method) => (
              <article
                key={method.num}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Method {method.num}
                </span>
                <h4 className="mb-4 mt-1 text-lg font-bold leading-snug text-gray-900">
                  {method.title}
                </h4>
                <ul className="flex flex-col gap-2.5 text-sm leading-relaxed text-gray-600">
                  <li>
                    <strong className="text-gray-900">What you do: </strong>
                    {method.what}
                  </li>
                  <li>
                    <strong className="text-gray-900">Free AI tools: </strong>
                    {method.tools}
                  </li>
                  <li>
                    <strong className="text-gray-900">Realistic earnings: </strong>
                    {method.earnings}
                  </li>
                  <li>
                    <strong className="text-gray-900">First step today: </strong>
                    {method.firstStep}
                  </li>
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Safety & under-18 rules */}
        <section id="safety" className="scroll-mt-24 border-t border-gray-200 pt-14">
          <div className="mt-0">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
              Stay Safe &amp; Compliant
            </p>
            <h2 className="mb-4 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
              Under-18 Payment, Platform &amp; Scam Rules
            </h2>
            <p className="mb-6 max-w-3xl text-lg leading-relaxed text-gray-600">
              Knowing <strong>how to make money with AI as a teenager</strong> also means staying on
              the right side of platform rules and protecting yourself from online scams.
            </p>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 md:p-8">
              <h3 className="mb-4 text-xl font-bold text-gray-900">
                Four Non-Negotiable Rules for Teens Under 18
              </h3>
              <ul className="flex list-disc flex-col gap-3 pl-5 text-[15px] leading-relaxed text-gray-700">
                {SEO_SAFETY_RULES.map((rule) => (
                  <li key={rule.title}>
                    <strong className="text-gray-900">{rule.title}: </strong>
                    {rule.body}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 border-t border-gray-200 pt-14">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
            Common Questions
          </p>
          <h2 className="mb-4 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mb-8 max-w-3xl text-lg leading-relaxed text-gray-600">
            Direct answers to the 10 most common questions teenagers ask when starting out with AI
            side hustles.
          </p>
          <div className="flex flex-col gap-3">
            {SEO_FAQS.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group rounded-xl border border-gray-200 bg-white px-5 py-4 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-gray-900">
                  <h3 className="text-base font-bold text-gray-900">
                    {index + 1}. {faq.question}
                  </h3>
                  <span className="text-xl font-normal text-emerald-700 group-open:hidden">
                    +
                  </span>
                  <span className="hidden text-xl font-normal text-emerald-700 group-open:inline">
                    −
                  </span>
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: jsonLdString(faqJsonLd)}}
      />
    </div>
  );
};

export default SeoContent;
