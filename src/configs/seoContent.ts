export type SeoMethod = {
  num: string;
  title: string;
  what: string;
  tools: string;
  earnings: string;
  firstStep: string;
  pay: string;
  startupCost: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
};

export const SEO_METHODS: SeoMethod[] = [
  {
    num: '01',
    title: 'Short-Form Video Captioning & Cleanup',
    what: 'Turn raw clips from local coaches, gyms, or YouTubers into punchy 30–60 second Reels/Shorts with accurate, stylized captions.',
    tools: 'CapCut Free (auto-captions), ChatGPT Free (hook ideas)',
    earnings: '$10–$25 per short clip (experienced U.S. transcription/editing median is ~$19.43/hr per BLS)',
    firstStep: 'Take 2 public-domain or friend-approved clips, edit clean captions in CapCut, and save them as a 60-second portfolio.',
    pay: '$10–$25 per short clip',
    startupCost: '$0',
    difficulty: 'Beginner',
  },
  {
    num: '02',
    title: 'Social Media Post Graphics for Local Shops',
    what: 'Design clean weekly Instagram posts, holiday promos, and story templates for neighborhood cafes, barbers, or sports clubs.',
    tools: 'Canva Free (templates & Magic Write), ChatGPT Free (caption drafts)',
    earnings: '$25–$60 for a 5-post starter bundle (experienced graphic design median is ~$30.27/hr per BLS)',
    firstStep: 'Redesign 3 sample posts for a local business you visit, then have a parent review your polite pitch before sharing.',
    pay: '$25–$60 per 5-post pack',
    startupCost: '$0',
    difficulty: 'Beginner',
  },
  {
    num: '03',
    title: 'AI-Assisted Study Guides & Tutoring Worksheets',
    what: 'Create original practice quizzes, flashcards, and step-by-step explanations for younger students in subjects you already ace—always double-checking every answer yourself.',
    tools: 'ChatGPT or Claude Free, Google Docs / Quizlet',
    earnings: '$15–$30 per tailored study pack or $15–$22/hr tutoring (O*NET teaching assistant / tutoring benchmarks)',
    firstStep: 'Build one clean 5-page math or science review sheet and offer it to neighbors or family friends with guardian coordination.',
    pay: '$15–$30 per custom pack',
    startupCost: '$0',
    difficulty: 'Beginner',
  },
  {
    num: '04',
    title: 'E-Commerce Product Description Upgrades',
    what: 'Rewrite messy, one-line product listings for local crafters, thrift resellers, or small Shopify/eBay stores into clear, benefit-focused copy.',
    tools: 'ChatGPT Free (drafting from seller facts), Grammarly Free (proofing)',
    earnings: '$25–$50 per 10 product listings (experienced writers median ~$36.98/hr per BLS)',
    firstStep: "Pick 3 plain listings from a family member's or local shop's store and rewrite them with clear bullet points and sizing details.",
    pay: '$25–$50 per 10 items',
    startupCost: '$0',
    difficulty: 'Beginner',
  },
  {
    num: '05',
    title: 'Podcast & YouTube Show Notes',
    what: 'Convert 30-minute episodes into clean timestamps, key takeaways, and 3 social media summary posts so busy creators save hours every week.',
    tools: 'YouTube transcript + Claude or ChatGPT Free',
    earnings: '$15–$30 per episode; 4 weekly episodes = $60–$120/month from one creator.',
    firstStep: 'Write a sample show-notes summary for a small creator (1k–20k subscribers) and email it as a helpful free sample.',
    pay: '$15–$30 per episode',
    startupCost: '$0',
    difficulty: 'Beginner',
  },
  {
    num: '06',
    title: 'Digital Planners, Notion Templates & Printables',
    what: 'Design reusable exam trackers, habit planners, or niche printable checklists and sell them online (under a parent-managed Gumroad or Etsy account if under 18).',
    tools: 'Canva Free, Notion Free, ChatGPT Free (structure planning)',
    earnings: '$4–$15 per sale; slow at first, compounds once you have 5–10 strong listings.',
    firstStep: 'Turn your own school homework tracker into a clean, duplicate-ready Notion or PDF template.',
    pay: '$4–$15 per digital download',
    startupCost: '$0',
    difficulty: 'Beginner',
  },
  {
    num: '07',
    title: 'Faceless Educational Short-Form Channel',
    what: 'Publish original, fact-checked 45-second explainer videos (history facts, study hacks, sports stats) using AI voiceover and clean motion graphics.',
    tools: 'ChatGPT Free (script outlines), ElevenLabs free tier, CapCut',
    earnings: '$0 during months 1–2 while building views; later monetized via YouTube Partner Program (requires guardian AdSense under 18) or sponsorships.',
    firstStep: 'Write and edit 3 original scripts in one niche you genuinely know well—avoid low-effort spam clips.',
    pay: 'Ad / affiliate (long-term)',
    startupCost: '$0',
    difficulty: 'Intermediate',
  },
  {
    num: '08',
    title: 'Local Flyer, Menu & Event Poster Design',
    what: 'Refresh outdated PDFs, food truck menus, garage-sale flyers, and school club posters with modern typography and crisp QR codes.',
    tools: 'Canva Free, Photopea (free browser Photoshop alternative)',
    earnings: '$30–$75 per completed flyer or menu package.',
    firstStep: 'Create a clean 2-page sample menu and flyer so local owners can immediately see the visual upgrade.',
    pay: '$30–$75 per project',
    startupCost: '$0',
    difficulty: 'Beginner',
  },
  {
    num: '09',
    title: 'Simple One-Page Websites for Local Businesses',
    what: 'Build fast, mobile-friendly one-page sites (hours, services, map, call button) for lawn-care crews, dog walkers, tutors, or local repair shops that still have no website.',
    tools: 'ChatGPT / Claude / Bolt.new for HTML, Cloudflare Pages for $0 hosting',
    earnings: '$75–$200 per starter page once you have 2 clean live demo links.',
    firstStep: 'Build a fictional demo site for a local lawn-care or tutoring service and host it free on Cloudflare Pages.',
    pay: '$75–$200 per starter site',
    startupCost: '$0',
    difficulty: 'Intermediate',
  },
  {
    num: '10',
    title: 'Build a Niche Micro-App ("AI Wrapper")',
    what: 'Package an existing AI API into a super-focused web tool for a specific hobby (like Ride FX did for e-bike videos) so non-technical users get results in 2 clicks.',
    tools: 'Vibe-coding with AI assistants, GitHub, free static hosting, plus pay-as-you-go APIs once validated',
    earnings: 'High ceiling, but requires distribution (TikTok/Reddit) and a parent-owned Stripe/LLC setup under 18.',
    firstStep: 'List 5 annoying repetitive tasks in a hobby community you already belong to and prototype one simple solution.',
    pay: 'Subscription or pay-per-use',
    startupCost: '$0–$20',
    difficulty: 'Advanced',
  },
];

export type SeoFaq = {
  question: string;
  answer: string;
};

export const SEO_FAQS: SeoFaq[] = [
  {
    question: 'What are the best AI tools for teenagers to make money online?',
    answer:
      'The best all-around starter stack is ChatGPT or Claude (writing, outlining, and brainstorming), Canva (social posts, flyers, and printables), CapCut (short-form video editing and auto-captions), and Cloudflare Pages (free website hosting). Start with 1–2 tools instead of chasing dozens.',
  },
  {
    question: 'What are some free AI tools I can use to start making money?',
    answer:
      'You can launch with $0 using the free tiers of ChatGPT, Claude, Google AI Studio, Canva Free, CapCut Free, Photopea, Notion Free, and ElevenLabs (free monthly credits). Do not upgrade to paid subscriptions until a real client pays you first.',
  },
  {
    question: 'What are the best AI side hustle tools for beginners under 18?',
    answer:
      'Beginners under 18 get the fastest results with Canva (for local business graphics) and CapCut (for captioned short videos), because you can build visual before-and-after samples in an afternoon without needing any coding or paid software.',
  },
  {
    question: 'How can a teenager make money using AI without coding?',
    answer:
      'Eight of the ten methods on this page require zero coding: video captions, social post bundles, tutoring worksheets, product descriptions, podcast show notes, digital planners, local flyers, and faceless educational Shorts. Clients care about saved time, not code.',
  },
  {
    question: 'What are the easiest AI side hustles for high school students?',
    answer:
      'If you only have 3–5 hours a week after homework, short-form video captioning and local social post graphics are the easiest to start and deliver on weekends without interfering with classes.',
  },
  {
    question: 'What AI tools can help me make my first $100 online?',
    answer:
      'To hit your first $100 quickly, use Canva Free + ChatGPT Free to create a simple $25 starter package (such as 5 branded social posts or 2 captioned reels). Delivering just 4 packages to family-referred businesses or creators gets you to $100.',
  },
  {
    question: 'What AI services are small businesses willing to pay for?',
    answer:
      "Small businesses rarely pay for 'AI' itself—they pay for outcomes: consistent Instagram posts, cleaner product descriptions, updated menus/flyers, short promotional videos with subtitles, and fast one-page websites with working contact buttons.",
  },
  {
    question: 'What digital products can I create with AI and sell online?',
    answer:
      'Good starter digital products include Notion student dashboards, printable exam planners, Canva social template packs for specific niches, and original study flashcards. Always customize and verify the content yourself, and use a parent-managed store if under 18.',
  },
  {
    question: 'How can I use AI to get my first freelance client?',
    answer:
      'First, make 3 strong sample pieces. Then ask ChatGPT to help you write a short, polite 4-sentence message tailored to a local shop or small creator offering a free custom sample. Avoid copy-paste mass DMs—personal, helpful samples convert far better.',
  },
  {
    question: 'Can you show real examples of teenagers making money with AI?',
    answer:
      'Yes. In late 2026, 16-year-old Evan Coxon and 17-year-old Jack Heuser went viral after building Ride FX, a niche AI video web app for e-bike riders that crossed $22,700 in one peak day. On a more everyday level, thousands of teens earn $100–$500/month editing captioned Shorts, designing Canva graphics for local teams, and selling study printables with parent oversight.',
  },
];

export const SEO_SAFETY_RULES: { title: string; body: string }[] = [
  {
    title: 'Payment accounts require an adult',
    body: 'PayPal, Stripe, Etsy, and Upwork require account holders to be 18+. Always have a parent or legal guardian manage online payment accounts, or start with local cash/family-approved payments.',
  },
  {
    title: 'Never pay for "secret AI money courses"',
    body: 'If an influencer promises "$500/day with one prompt" if you buy their $49 PDF or Discord, walk away. Real skills and free tools are enough.',
  },
  {
    title: 'Always human-check AI output',
    body: 'Clients pay for finished, accurate results—not raw ChatGPT copy-paste. Fact-check tutoring sheets, proofread captions, and remove robotic wording.',
  },
  {
    title: 'Respect copyright and school rules',
    body: 'Never sell copyrighted characters, stolen footage, or AI-generated homework answers for other students.',
  },
];
