// Experience page data — the source of truth is what Görkem supplied on
// 10 October 2026 (Phase 3 brief). Nothing here comes from LinkedIn scraping
// or from guesses: no invented dates, employers, results or technologies.
//
// Dates are 'YYYY-MM'; `end: null` means ongoing. Turkish copy sits in the
// `…Tr` field next to the English one. Confidential roles never carry an
// employer name, a logo or a link.
//
// Logos live in public/orgs/ and come from each organisation's own website
// (see PORTFOLIO_RULES §3 "Logos"). `logoLight: true` puts a dark-on-light
// logo on a light plate so it stays legible.

export const EDUCATION = [
  {
    id: 'yeditepe-prep',
    org: 'Yeditepe University',
    orgTr: 'Yeditepe Üniversitesi',
    title: 'Preparatory School',
    titleTr: 'Hazırlık Okulu',
    detail: 'English Preparatory Program.',
    detailTr: 'İngilizce Hazırlık Programı.',
    start: '2024-09',
    end: '2025-06',
    status: 'completed',
    logo: '/orgs/yeditepe-university.svg',
    logoLight: true,
    url: 'https://yeditepe.edu.tr',
  },
  {
    id: 'yeditepe-ce',
    org: 'Yeditepe University',
    orgTr: 'Yeditepe Üniversitesi',
    title: 'Computer Engineering',
    titleTr: 'Bilgisayar Mühendisliği',
    detail: 'B.Sc. in Computer Engineering.',
    detailTr: 'Bilgisayar Mühendisliği lisans programı.',
    start: '2025-09',
    end: '2029-06',
    endExpected: true, // expected graduation, not a completed degree
    status: 'in-progress',
    logo: '/orgs/yeditepe-university.svg',
    logoLight: true,
    url: 'https://yeditepe.edu.tr',
  },
];

export const WORK = [
  {
    // Owner-supplied (16 Nov 2026), strengthened 13 Dec 2026 from the owner's
    // private startup repo. Aggregate facts only: no member names, test scores
    // or client details ever appear here. Sources: 100-zAçılış (Dec intake,
    // 6 Dec 2026 opening deck: products DigiDaze + Spotbox, the Oct 2026 intake
    // of 15), 100-Kişiler-Hakkında/ekip2-durum.txt (30+ December applicants),
    // weekly folders 001–007 / 101–102 (Friday task → mid-week check-ins →
    // Sunday demo; 20-criterion, 100-point rubric from Week 5 — three of its
    // four 'mentors' are AI sub-agents, so never write "four mentors").
    id: 'nexa-startup',
    org: 'NEXA',
    role: 'Founder · Mentor & Team Lead',
    roleTr: 'Kurucu · Mentor & Ekip Lideri',
    type: 'Startup',
    typeTr: 'Girişim',
    start: '2026-11',
    end: null,
    summary: 'Founded NEXA, a product startup building apps, automations and AI agents, and run NEXA Lab, its fellowship programme: I recruit the team, mentor every member and lead weekly delivery from idea to a live product.',
    summaryTr: 'Uygulama, otomasyon ve AI ajanları geliştiren bir ürün girişimi olan NEXA’yı kurdum ve fellowship programı NEXA Lab’i yürütüyorum: ekibi ben seçiyor, her üyeye mentorluk yapıyor ve fikirden yayındaki ürüne giden haftalık teslimleri yönetiyorum.',
    points: [
      'Run regular recruitment rounds: an October 2026 fellowship intake and a December 2026 intake that drew 30+ applications, screened through CV review and timed online tests built into the team site.',
      'Build and ship our own products: DigiDaze, an AI photo app for iPhone, and SpotBox, a social map app live on the App Store.',
      'Lead two teams in parallel across fellowship and internship tracks on a fixed weekly cycle: brief on Friday, mid-week check-ins, live demos on Sunday.',
      'Designed the curriculum the team ships against: live web apps, LLM benchmarks (including the shared NEXA-Bench repository), fine-tuning, multi-agent systems and paywalled web apps.',
      'Give every member written weekly feedback, scored against a 20-criterion, 100-point rubric.',
      'Built nexacampus.tech: the team page, the application and screening flow, and an interactive isometric campus where the team and its AI agents work.',
    ],
    pointsTr: [
      'Düzenli ekip alımı yapıyorum: Ekim 2026’da fellowship alımı, Aralık 2026’da 30’dan fazla başvuru alan ikinci alım; adaylar CV incelemesi ve ekip sitesindeki süreli çevrim içi testlerle değerlendirildi.',
      'Kendi ürünlerimizi geliştirip yayına çıkarıyoruz: iPhone için AI fotoğraf uygulaması DigiDaze ve App Store’da yayında olan sosyal harita uygulaması SpotBox.',
      'Fellowship ve staj kollarında iki ekibi paralel yönetiyorum; ritim sabit: Cuma görev, hafta içi ara teslimler, Pazar canlı demo.',
      'Ekibin üzerinde çalıştığı müfredatı tasarladım: canlıda web app’ler, LLM benchmark’ları (ortak NEXA-Bench reposu dahil), fine-tune, çok ajanlı sistemler ve ödeme duvarlı web app’ler.',
      'Her üyeye haftalık yazılı feedback veriyorum; teslimler 20 kriterlik, 100 puanlık bir ölçekle puanlanıyor.',
      'nexacampus.tech’i kurdum: ekip sayfası, başvuru ve değerlendirme akışı, ekibin ve AI ajanlarının çalıştığı interaktif izometrik kampüs.',
    ],
    logo: '/orgs/nexa.jpg',
    url: 'https://nexacampus.tech',
    links: [
      { kind: 'team', label: 'Team page', labelTr: 'Ekip sayfası', url: 'https://nexacampus.tech/#/ekip', text: 'nexacampus.tech' },
      { kind: 'instagram', label: 'Instagram', labelTr: 'Instagram', url: 'https://www.instagram.com/nexacampuss/', text: '@nexacampuss' },
    ],
    tags: ['Recruiting', 'Mentorship', 'Team leadership', 'Product'],
    tagsTr: ['Ekip alımı', 'Mentorluk', 'Ekip liderliği', 'Ürün'],
  },
  {
    id: 'iceberg-digital',
    org: 'Iceberg Digital',
    role: 'AI Product Developer Intern',
    roleTr: 'Yapay Zekâ Ürün Geliştirici Stajyeri',
    type: 'Internship',
    typeTr: 'Staj',
    mode: 'Remote',
    modeTr: 'Uzaktan',
    start: '2026-08',
    end: null,
    summary: 'Working remotely on applied AI research and frontend prototyping for a real estate software product, evaluating practical AI opportunities and building user-facing features.',
    summaryTr: 'Bir emlak yazılımı ürünü için uzaktan uygulamalı yapay zekâ araştırması ve frontend prototipleme yapıyor; pratik yapay zekâ fırsatlarını değerlendirip kullanıcıya dönük özellikler geliştiriyorum.',
    points: [
      'Researched and evaluated AI approaches, including LLMs, RAG, and tool calling, to identify high-impact opportunities.',
      'Prototyped and tested AI-powered solutions, presenting findings and recommendations to the team.',
      'Led a team as Mission Lead for a property search prototype, overseeing architecture decisions, task planning, and Git branching and pull request workflow.',
      'Designed application state to synchronize filters, listings, and map interactions, and benchmarked real estate platforms to inform UX decisions.',
    ],
    pointsTr: [
      'Etkisi yüksek fırsatları bulmak için LLM, RAG ve tool calling dahil yapay zekâ yaklaşımlarını araştırıp değerlendirdim.',
      'Yapay zekâ destekli çözümleri prototipleyip test ettim; bulguları ve önerileri ekibe sundum.',
      'Bir emlak arama prototipinde Mission Lead olarak ekibi yönettim; mimari kararları, görev planlamasını ve Git branch ile pull request akışını yürüttüm.',
      'Filtreleri, ilanları ve harita etkileşimlerini senkron tutan uygulama state’ini tasarladım; UX kararları için emlak platformlarını karşılaştırdım.',
    ],
    logo: '/orgs/iceberg-digital.png',
    url: 'https://iceberg-digital.co.uk',
    tags: ['LLMs', 'RAG', 'Tool calling', 'Frontend prototyping'],
    tagsTr: ['LLM', 'RAG', 'Tool calling', 'Frontend prototipleme'],
  },
  {
    // Disclosed 16 Nov 2026 (owner): formerly the confidential DL & CV role.
    id: 'yeditepe-serg',
    org: 'Yeditepe Software Engineering Research Group',
    orgTr: 'Yeditepe Yazılım Mühendisliği Araştırma Grubu',
    orgShort: 'SERG',
    role: 'Undergraduate Student Researcher',
    roleTr: 'Lisans Öğrenci Araştırmacı',
    start: '2026-07',
    end: null,
    summary: 'Researching deep learning and computer vision applications at Yeditepe University.',
    summaryTr: 'Yeditepe Üniversitesi’nde derin öğrenme ve bilgisayarlı görü uygulamaları üzerine araştırma yapıyorum.',
    logo: '/orgs/yeditepe-serg.png',
    logoLight: true,
    tags: ['Deep learning', 'Computer vision'],
    tagsTr: ['Derin öğrenme', 'Bilgisayarlı görü'],
  },
  {
    id: 'intertech',
    org: 'Intertech Information Technology and Marketing Inc.',
    orgShort: 'Intertech',
    role: 'Software Engineer Intern',
    roleTr: 'Yazılım Mühendisi Stajyeri',
    type: 'Internship',
    typeTr: 'Staj',
    mode: 'Remote — Istanbul, Türkiye',
    modeTr: 'Uzaktan — İstanbul, Türkiye',
    start: '2026-05',
    end: '2026-05',
    summary: 'Worked in an Agile team on product and full-stack development, using prompt engineering to support AI-assisted features.',
    summaryTr: 'Agile bir ekipte ürün ve full-stack geliştirme üzerinde çalıştım; yapay zekâ destekli özellikler için prompt engineering kullandım.',
    points: [
      'Contributed to product management tasks, including requirements, task prioritization, and sprint planning.',
      'Worked on full-stack development and applied prompt engineering to build and refine AI-powered functionality.',
    ],
    pointsTr: [
      'Gereksinimler, görev önceliklendirme ve sprint planlaması dahil ürün yönetimi görevlerine katkı verdim.',
      'Full-stack geliştirme yaptım; yapay zekâ destekli işlevleri kurmak ve iyileştirmek için prompt engineering uyguladım.',
    ],
    logo: '/orgs/intertech.svg',
    url: 'https://www.intertech.com.tr',
    tags: ['Agile', 'Full-stack', 'Prompt engineering'],
    tagsTr: ['Agile', 'Full-stack', 'Prompt engineering'],
  },
  {
    id: 'confidential-ai',
    confidential: true,
    org: 'Confidential',
    orgTr: 'Gizli',
    role: 'AI Researcher',
    roleTr: 'Yapay Zekâ Araştırmacısı',
    mode: 'On-site',
    modeTr: 'Ofiste',
    start: '2026-01',
    end: null,
    summary: 'Working on data collection, data cleaning, machine learning, deep learning, and large language model research.',
    summaryTr: 'Veri toplama, veri temizleme, makine öğrenmesi, derin öğrenme ve büyük dil modeli araştırmaları üzerinde çalışıyorum.',
    note: 'Organization and research details will be updated when the work is completed.',
    noteTr: 'Kurum ve araştırma ayrıntıları çalışma tamamlandığında güncellenecek.',
    tags: ['Data', 'ML', 'Deep learning', 'LLMs'],
    tagsTr: ['Veri', 'ML', 'Derin öğrenme', 'LLM'],
  },
  {
    id: 'yeditepe-automotive',
    org: 'Yeditepe Automotive Team',
    orgTr: 'Yeditepe Otomotiv Takımı',
    role: 'Algorithm Developer',
    roleTr: 'Algoritma Geliştirici',
    type: 'Part-time / Periodic',
    typeTr: 'Yarı zamanlı / Dönemsel',
    mode: 'Hybrid',
    modeTr: 'Hibrit',
    start: '2025-11',
    end: '2026-07',
    summary: 'Developed and tested algorithms for the team’s vehicle software, working with cross-functional subteams in a competition-oriented environment.',
    summaryTr: 'Takımın araç yazılımı için algoritmalar geliştirip test ettim; yarışma odaklı bir ortamda farklı alt ekiplerle birlikte çalıştım.',
    logo: '/orgs/yeditepe-automotive.png', // owner-supplied team logo
    logoLight: true,
    tags: ['Algorithms', 'Vehicle software'],
    tagsTr: ['Algoritmalar', 'Araç yazılımı'],
  },
  {
    id: 'nexa',
    org: 'NEXA',
    role: 'Founder & Community Lead',
    roleTr: 'Kurucu & Topluluk Lideri',
    mode: 'Hybrid',
    modeTr: 'Hibrit',
    start: '2025-11',
    end: '2026-04',
    summary: 'Founded and led a community of 15–25 ambitious engineers in Türkiye, bringing students together to build, compete, and learn.',
    summaryTr: 'Türkiye’de 15–25 hevesli mühendisten oluşan bir topluluk kurup yönettim; öğrencileri birlikte üretmek, yarışmak ve öğrenmek için bir araya getirdim.',
    points: [
      'Recruited and organized members, coordinating meetups and community management.',
      'Generated project ideas and led teams through execution.',
      'Participated in competitions and hackathons as a team.',
      'Held group algorithm-solving sessions.',
    ],
    pointsTr: [
      'Üyeleri bulup organize ettim; buluşmaları ve topluluk yönetimini koordine ettim.',
      'Proje fikirleri ürettim ve ekipleri uygulama sürecinde yönettim.',
      'Ekip olarak yarışmalara ve hackathonlara katıldık.',
      'Grup halinde algoritma çözme oturumları düzenledim.',
    ],
    logo: '/orgs/nexa.jpg',
    tags: ['Community', 'Hackathons', 'Algorithms'],
    tagsTr: ['Topluluk', 'Hackathon', 'Algoritmalar'],
  },
];

// 'YYYY-MM' → localised short month + year ("Aug 2026" / "Ağu 2026").
export function fmtMonth(ym, lang) {
  const [y, m] = ym.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', { month: 'short', year: 'numeric' });
}

// "Aug 2026 – Present", "May 2026", "Sep 2025 – Jun 2029 (expected)".
export function fmtRange(e, lang, present, expected) {
  if (e.end && e.end === e.start) return fmtMonth(e.start, lang);
  const end = e.end ? fmtMonth(e.end, lang) : present;
  return `${fmtMonth(e.start, lang)} – ${end}${e.endExpected ? ` (${expected})` : ''}`;
}

// Ongoing roles first, then completed ones; within each group newest start
// first, ties broken by the later end.
const endKey = (e) => e.end || '9999-12';
export const WORK_SORTED = [...WORK].sort((a, b) =>
  (a.end ? 1 : 0) - (b.end ? 1 : 0)
  || b.start.localeCompare(a.start)
  || endKey(b).localeCompare(endKey(a)));

// The four navigation cards. Images are the four text-free photos from the
// owner's 2×2 composite (tasks/source-assets/experience/4experience.png),
// cropped at native size (~833×467, 16:9) — top-left → bottom-right in this
// order. Titles, text and arrows are real UI, never part of the image.
export const NAV_CARDS = [
  {
    id: 'competitions',
    to: '/competitions',
    label: 'Competitions', labelTr: 'Yarışmalar',
    title: 'Hackathons & Competitions', titleTr: 'Hackathonlar ve Yarışmalar',
    text: 'Explore the hackathons and competitions I’ve participated in.',
    textTr: 'Katıldığım hackathonlara ve yarışmalara göz at.',
    image: '/media/experience/cards/competitions.webp',
  },
  {
    id: 'research',
    to: '/research',
    label: 'Research', labelTr: 'Araştırma',
    title: 'Research Projects', titleTr: 'Araştırma Projeleri',
    text: 'Explore my work in AI, machine learning, and computer vision research.',
    textTr: 'Yapay zekâ, makine öğrenmesi ve bilgisayarlı görü alanındaki araştırmalarımı incele.',
    image: '/media/experience/cards/research.webp',
  },
  {
    id: 'apps',
    to: '/apps',
    label: 'Apps', labelTr: 'Uygulamalar',
    title: 'Applications', titleTr: 'Uygulamalar',
    text: 'Discover the applications and digital products I’ve built.',
    textTr: 'Geliştirdiğim uygulamaları ve dijital ürünleri keşfet.',
    image: '/media/experience/cards/apps.webp',
  },
  {
    id: 'papers',
    to: '/articles',
    label: 'Papers', labelTr: 'Makaleler',
    title: 'Publications & Papers', titleTr: 'Yayınlar ve Makaleler',
    text: 'Read my academic writing, publications, and ongoing research work.',
    textTr: 'Akademik yazılarımı, yayınlarımı ve süren araştırma çalışmalarımı oku.',
    image: '/media/experience/cards/papers.webp',
  },
];
