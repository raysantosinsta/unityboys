export type LookbookCategory = 'Outerwear' | 'Uniforms' | 'Tailoring' | 'Street Study';

export interface HeroState {
  id: string;
  index: string;
  label: string;
  src: string;
  alt: string;
  objectPosition: string;
  textColor: string;
  captionColor: string;
  scrimClass: string;
  titleScale: number;
}

export interface StackedPhoto {
  id: string;
  src: string;
  alt: string;
  rotate: number;
  zIndex: number;
  objectPosition: string;
  caption: string;
}

export interface LookbookPlate {
  id: string;
  plateNumber: string;
  title: string;
  season: string;
  category: LookbookCategory;
  image: string;
  alt: string;
  objectPosition?: string;
  row: 1 | 2 | 3 | 4 | 5;
  desktopSpanClass: string;
  desktopHeightClass: string;
  mobileHeightClass: string;
  staggerClass?: string;
  parallaxOffset: number;
  summary: string;
  composition: string;
  gsm: string;
  origin: string;
  pieces: string[];
  credits: string;
}

export interface JournalArticle {
  id: string;
  issueNumber: string;
  date: string;
  readTime: string;
  category: 'Culture' | 'Design' | 'Materials' | 'Studio';
  title: string;
  excerpt: string;
  image?: string;
  alt?: string;
  posterTheme?: 'light' | 'red';
  author: string;
  location: string;
  pullQuote: string;
  body: string[];
  featured?: boolean;
}

export interface CollabMetric {
  value: string;
  label: string;
}

export interface Collaboration {
  id: string;
  partner: string;
  year: string;
  capsuleTitle: string;
  quote: string;
  metrics: CollabMetric[];
  image?: string;
  alt?: string;
  overview: string;
  deliverables: string[];
  materialPartner: string;
}

export interface OpenRole {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  requirements: string[];
}

export const HERO_MEDIA = {
  src: '/images/hero_desert_models_1798758971022.jpg',
  alt: 'Three models wearing minimalist structured outerwear in a desert landscape.',
  caption: 'Designed for the Conscious Collective',
};

export const HERO_STATES: HeroState[] = [
  {
    id: 'state-1',
    index: '01',
    label: 'Desert Study',
    src: '/images/hero_desert_models_1798758971022.jpg',
    alt: 'Three models wearing minimalist structured outerwear standing in an expansive desert landscape.',
    objectPosition: 'center 42%',
    textColor: '#CE0000',
    captionColor: '#FFFFFF',
    scrimClass: 'bg-gradient-to-t from-black/65 via-black/10 to-white/15',
    titleScale: 1,
  },
  {
    id: 'state-2',
    index: '02',
    label: 'Concrete Menswear',
    src: '/images/hero_state2_menswear_1798759686171.jpg',
    alt: 'Two men wearing oversized structured black and charcoal designer wool coats in a dark concrete interior.',
    objectPosition: 'center 28%',
    textColor: '#FFFFFF',
    captionColor: '#FFFFFF',
    scrimClass: 'bg-gradient-to-t from-black/65 via-black/25 to-black/25',
    titleScale: 0.85,
  },
  {
    id: 'state-3',
    index: '03',
    label: 'Coastal Outerwear',
    src: '/images/hero_state3_coat_1798759686761.jpg',
    alt: 'Woman wearing a tailored matte black wool trench coat standing against a misty dark slate coastal horizon.',
    objectPosition: 'center 24%',
    textColor: '#FFFFFF',
    captionColor: '#FFFFFF',
    scrimClass: 'bg-gradient-to-t from-black/60 via-black/25 to-black/20',
    titleScale: 0.88,
  },
  {
    id: 'state-4',
    index: '04',
    label: 'Sunlit Street Study',
    src: '/images/hero_state4_skate_1798759686105.jpg',
    alt: 'Young woman in bone-white tee and dark wide-leg cargo trousers lying on pale concrete beside a black skateboard.',
    objectPosition: 'center 48%',
    textColor: '#CE0000',
    captionColor: '#141414',
    scrimClass: 'bg-gradient-to-t from-white/75 via-transparent to-white/20',
    titleScale: 0.94,
  },
  {
    id: 'state-5',
    index: '05',
    label: 'In Transit',
    src: '/images/hero_state5_airplane_1798759687350.jpg',
    alt: 'Man wearing matte black over-ear headphones and a dark wool turtleneck beside a dim airplane window at twilight.',
    objectPosition: 'center 35%',
    textColor: '#FFFFFF',
    captionColor: '#FFFFFF',
    scrimClass: 'bg-gradient-to-t from-black/75 via-black/20 to-black/30',
    titleScale: 0.85,
  },
];

export const ABOUT_MEDIA = {
  src: '/images/about_couple_embrace_1798758970057.jpg',
  alt: 'Man hugging a woman wearing minimalist tailored wool outerwear against a concrete studio backdrop.',
};

export const STUDIO_MANIFESTO = {
  purpose:
    'We focus on creating high-quality, timeless pieces with ethical production practices, ensuring style with integrity.',
  statement:
    'We blend modern design with sustainability to offer fashion that enhances self-expression.',
  origin: 'Founded in Vancouver in 2019, NIMB operates as an independent garment studio producing small-batch editions across outerwear, tailoring, and daily uniforms.',
  commitments: [
    {
      index: '01',
      title: 'Traceable Mills',
      detail:
        'Every meter of wool, organic cotton, and recycled twill is documented from spinning mill to cutting room.',
    },
    {
      index: '02',
      title: 'Small-Batch Runs',
      detail:
        'Each release is capped and numbered to eliminate deadstock inventory and reduce water and dye consumption.',
    },
    {
      index: '03',
      title: 'Lifetime Repair',
      detail:
        'Hardware replacement, seam reinforcement, and re-proofing are offered at no charge through our Vancouver workshop.',
    },
    {
      index: '04',
      title: 'Fair Atelier Wages',
      detail:
        'Partner sewing facilities undergo annual third-party wage and safety audits with published transparency summaries.',
    },
  ],
  stats: [
    { value: '100%', label: 'Traceable Fibers' },
    { value: '04', label: 'Partner Ateliers' },
    { value: '29', label: 'Capsule Editions' },
  ],
};

export const LOOKBOOK_PLATES: LookbookPlate[] = [
  {
    id: 'plate-01',
    plateNumber: '01',
    title: 'Highland Overcoats',
    season: 'Autumn / Winter 2026',
    category: 'Outerwear',
    image: '/images/lookbook_field_trio_1798758970921.jpg',
    alt: 'Three models wearing oversized minimalist wool coats standing spaced apart in an open windswept field.',
    objectPosition: 'center top',
    row: 1,
    desktopSpanClass: 'md:col-span-4',
    desktopHeightClass: 'md:h-[440px] lg:h-[560px]',
    mobileHeightClass: 'h-[300px]',
    parallaxOffset: 28,
    summary:
      'Architectural double-faced wool silhouettes shaped for cold coastal wind without unnecessary lining weight.',
    composition: '85% Recycled Virgin Wool / 15% Polyamide',
    gsm: '540 GSM',
    origin: 'Milled in Biella, Cut in Vancouver',
    pieces: [
      'Belted Trench Overcoat — Ivory',
      'Dropped-Shoulder Raglan Coat — Slate',
      'Single-Breasted Column Coat — Obsidian',
    ],
    credits: 'Photography by S. Lindholm · Styling by M. Sato',
  },
  {
    id: 'plate-02',
    plateNumber: '02',
    title: 'Ivory Uniforms',
    season: 'Core Edition 2026',
    category: 'Uniforms',
    image: '/images/lookbook_white_apparel_1798759687938.jpg',
    alt: 'Two models wearing cohesive undyed ivory and bone-white organic heavyweight cotton separates inside a sunlit whitewashed gallery.',
    objectPosition: 'center top',
    row: 1,
    desktopSpanClass: 'md:col-start-7 md:col-span-6',
    desktopHeightClass: 'md:h-[480px] lg:h-[600px]',
    mobileHeightClass: 'h-[340px]',
    staggerClass: 'mt-16 md:mt-36 lg:mt-44',
    parallaxOffset: -36,
    summary:
      'Undyed heavyweight cotton separates built to age quietly across seasons. Zero optical brighteners, felled interior seams.',
    composition: '100% Undyed Organic Combed Cotton',
    gsm: '380 GSM',
    origin: 'Knitted in Porto, Sewn in Vancouver',
    pieces: [
      'Box-Cut Work Shirt — Raw Chalk',
      'Pleated Utility Trouser — Bone',
      'Heavy Loopback Crew — Natural Seed',
    ],
    credits: 'Photography by K. Morita · Core Study 02',
  },
  {
    id: 'plate-03',
    plateNumber: '03',
    title: 'Concrete Pause',
    season: 'Capsule 04 / Motion',
    category: 'Street Study',
    image: '/images/hero_state4_skate_1798759686105.jpg',
    alt: 'Young woman wearing bone-white tee and dark cargo trousers resting on sunlit concrete beside a matte black skateboard.',
    objectPosition: 'center center',
    row: 2,
    desktopSpanClass: 'md:col-start-2 md:col-span-5',
    desktopHeightClass: 'md:h-[400px] lg:h-[480px]',
    mobileHeightClass: 'h-[260px]',
    parallaxOffset: 34,
    summary:
      'Heavyweight jersey and articulated cargo twill engineered for unrestricted urban movement and daily abrasion resistance.',
    composition: '62% Organic Cotton / 38% Recycled Ripstop Nylon',
    gsm: '260 GSM',
    origin: 'Woven in Japan, Assembled in Canada',
    pieces: [
      'Relaxed Heavy Tee — Bone White',
      'Articulated Cargo Trouser — Charcoal',
      'Canvas Deck Bag — Matte Black',
    ],
    credits: 'Field Notes · Motion Division 04',
  },
  {
    id: 'plate-04',
    plateNumber: '04',
    title: 'Court Division',
    season: 'NIMB × Prism 2026',
    category: 'Uniforms',
    image: '/images/collab_basketball_1798758972728.jpg',
    alt: 'Young woman holding a matte black basketball in oversized bone-white athletic fleece and black technical shorts on a concrete court.',
    objectPosition: 'center top',
    row: 2,
    desktopSpanClass: 'md:col-start-9 md:col-span-4',
    desktopHeightClass: 'md:h-[420px] lg:h-[520px]',
    mobileHeightClass: 'h-[310px]',
    staggerClass: 'mt-16 md:mt-32 lg:mt-40',
    parallaxOffset: -28,
    summary:
      'Off-court loopback fleece paired with quick-dry technical shorts developed alongside the Prism sportswear studio.',
    composition: '100% Organic Loopback Fleece / Recycled Poly Shell',
    gsm: '420 GSM',
    origin: 'Knitted in Porto, Finished in Vancouver',
    pieces: [
      'Oversized Court Hoodie — Bone',
      'Technical Running Short — Obsidian',
      'Seamless Rib Crew Sock — Chalk',
    ],
    credits: 'Photography by D. Mercer · NIMB × Prism',
  },
  {
    id: 'plate-05',
    plateNumber: '05',
    title: 'Architectural Tailoring',
    season: 'Autumn / Winter 2026',
    category: 'Tailoring',
    image: '/images/lookbook_business_editorial_1798758971657.jpg',
    alt: 'Woman dressed in a sharply tailored black wool blazer and wide-leg trousers standing in natural window light.',
    objectPosition: 'center top',
    row: 3,
    desktopSpanClass: 'md:col-span-5',
    desktopHeightClass: 'md:h-[520px] lg:h-[700px]',
    mobileHeightClass: 'h-[360px]',
    parallaxOffset: 40,
    summary:
      'Precision-cut single-button suiting constructed with floating horsehair canvas and crisp collarless shirting underneath.',
    composition: '100% Responsible Merino Worsted Twill',
    gsm: '295 GSM',
    origin: 'Tailored in Northern Portugal',
    pieces: [
      'Sculpted Single-Button Blazer — Ink Black',
      'Full-Length Wide Trouser — Ink Black',
      'Concealed-Placket Poplin Shirt — Optic White',
    ],
    credits: 'Photography by A. Kowalski · Casting by NIMB Studio',
  },
  {
    id: 'plate-06',
    plateNumber: '06',
    title: 'Monolith Overcoats',
    season: 'Autumn / Winter 2026',
    category: 'Outerwear',
    image: '/images/hero_state2_menswear_1798759686171.jpg',
    alt: 'Two men wearing oversized structured black and charcoal designer wool coats inside a brutalist concrete interior.',
    objectPosition: 'center top',
    row: 3,
    desktopSpanClass: 'md:col-start-8 md:col-span-5',
    desktopHeightClass: 'md:h-[560px] lg:h-[760px]',
    mobileHeightClass: 'h-[320px]',
    staggerClass: 'mt-16 md:mt-40 lg:mt-48',
    parallaxOffset: -42,
    summary:
      'Dropped shoulders and storm-collar geometry cut from dense recycled charcoal wool for winter city layering.',
    composition: '90% Recycled Virgin Wool / 10% Cashmere',
    gsm: '590 GSM',
    origin: 'Milled in Biella, Assembled in Canada',
    pieces: [
      'Funnel-Neck Greatcoat — Obsidian',
      'Double-Breasted Atelier Coat — Graphite',
      'Heavy Rib Turtleneck — Pitch',
    ],
    credits: 'Photography by R. Halvorsen · Studio Series 06',
  },
  {
    id: 'plate-07',
    plateNumber: '07',
    title: 'Winter Pairing',
    season: 'Core Edition 2026',
    category: 'Outerwear',
    image: '/images/about_couple_embrace_1798758970057.jpg',
    alt: 'Man hugging a woman wearing minimalist tailored black and warm stone-grey wool outerwear against concrete.',
    objectPosition: 'center top',
    row: 4,
    desktopSpanClass: 'md:col-span-6',
    desktopHeightClass: 'md:h-[420px] lg:h-[560px]',
    mobileHeightClass: 'h-[300px]',
    parallaxOffset: 24,
    summary:
      'Unisex coat silhouettes balanced in matte black and warm stone melton wool for effortless cold-weather pairing.',
    composition: '80% Recycled Melton Wool / 20% Organic Cotton Lining',
    gsm: '510 GSM',
    origin: 'Woven in Italy, Sewn in Vancouver',
    pieces: [
      'Straight-Cut Melton Coat — Ink Black',
      'Relaxed Lapel Overcoat — Warm Stone',
      'Brushed Merino Scarf — Charcoal',
    ],
    credits: 'Photography by E. Lindholm · Archive Study 07',
  },
  {
    id: 'plate-08',
    plateNumber: '08',
    title: 'Slate Tailoring',
    season: 'Autumn / Winter 2026',
    category: 'Tailoring',
    image: '/images/lookbook_blue_suit_1798759687642.jpg',
    alt: 'Man wearing a sharply tailored deep slate-blue double-breasted wool suit beside a brutalist raw concrete pillar.',
    objectPosition: 'center top',
    row: 4,
    desktopSpanClass: 'md:col-start-9 md:col-span-4',
    desktopHeightClass: 'md:h-[500px] lg:h-[680px]',
    mobileHeightClass: 'h-[360px]',
    staggerClass: 'mt-16 md:mt-36 lg:mt-44',
    parallaxOffset: -36,
    summary:
      'Double-breasted slate worsted wool tailored with a soft natural shoulder and wide cuffed trousers.',
    composition: '100% RWS Merino Flannel',
    gsm: '310 GSM',
    origin: 'Tailored in Northern Portugal',
    pieces: [
      'Six-Button Double-Breasted Jacket — Slate Blue',
      'Wide Cuffed Trouser — Slate Blue',
      'Fine Gauge Mock-Neck — Obsidian',
    ],
    credits: 'Photography by T. Vermeer · Tailoring Study 08',
  },
  {
    id: 'plate-09',
    plateNumber: '09',
    title: 'Horizon Crossing',
    season: 'Closing Frame / 2026',
    category: 'Street Study',
    image: '/images/journal_movement_1798758971639.jpg',
    alt: 'Three creatives walking across an open desert plain wearing relaxed monochrome earth-tone technical outerwear.',
    objectPosition: 'center 45%',
    row: 5,
    desktopSpanClass: 'md:col-span-12',
    desktopHeightClass: 'md:h-[72svh] lg:h-[84svh] md:min-h-[540px]',
    mobileHeightClass: 'h-[320px]',
    parallaxOffset: 20,
    summary:
      'Field-tested technical shells and weatherproof utility packs closing the Autumn / Winter 2026 lookbook sequence.',
    composition: '100% Recycled 3-Layer Ripstop Membrane',
    gsm: '190 GSM',
    origin: 'Developed in Vancouver, Tested in Mojave',
    pieces: [
      'Field Shell Parka — Moss',
      'High-Pile Fleece Pullover — Sand',
      'Taped Seam Anorak — Slate',
    ],
    credits: 'Photography by E. Vance · Closing Sequence 09',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'journal-movement',
    issueNumber: '014',
    date: 'Sep 21, 2024',
    readTime: '6 min read',
    category: 'Culture',
    title: 'A Movement, Not a Trend',
    excerpt:
      'Why slowing down the production calendar creates sharper silhouettes, stronger communities, and clothing worth keeping for a decade.',
    image: '/images/journal_movement_1798758971639.jpg',
    alt: 'Three young creatives walking across a vast open desert plain in monochrome earth-tone outerwear.',
    author: 'Elena Vance',
    location: 'Mojave Field Study',
    featured: true,
    pullQuote:
      'Permanence is the most radical statement a contemporary clothing house can make.',
    body: [
      'Seasonal urgency trains shoppers to see garments as disposable notes rather than structural companions. At NIMB, we began dismantling that rhythm three years ago by replacing six annual drops with two measured studio studies and an evolving core archive.',
      'Field testing in dry desert heat and Pacific Northwest rain forced our patternmakers to prioritize breathability, seam geometry, and abrasion resistance over surface ornament. When a coat is expected to outlast trends, every topstitch earns its place.',
      'The result is a smaller rack that works harder: pieces that layer seamlessly across climates and age with the quiet patina of honest materials.',
    ],
  },
  {
    id: 'journal-minimalist',
    issueNumber: '013',
    date: 'Sep 15, 2024',
    readTime: '5 min read',
    category: 'Design',
    title: 'Minimalist Wardrobe',
    excerpt:
      'Building a twelve-piece rotation anchored in proportion, tonal discipline, and natural fiber weight rather than excess choice.',
    posterTheme: 'light',
    author: 'Marcus Thorne',
    location: 'Vancouver Studio',
    featured: true,
    pullQuote:
      'A disciplined wardrobe removes friction from the morning and restores clarity to how you move.',
    body: [
      'Minimalism is frequently mistaken for austerity. In practice, a focused twelve-piece rotation leaves more room for silhouette, drape, and tactile contrast than a crowded closet.',
      'Start with three anchors: a weather-capable outer shell, a heavy cotton trouser with an easy straight leg, and a structured wool blazer that softens with wear. Every secondary layer should connect tonally so combinations resolve effortlessly.',
      'Care completes the system. Airing wool overnight, cold-washing organic jersey, and repairing minor seam fatigue early keeps a core garment crisp for years longer than conventional fast cycles.',
    ],
  },
  {
    id: 'journal-mills',
    issueNumber: '012',
    date: 'Aug 28, 2024',
    readTime: '7 min read',
    category: 'Materials',
    title: 'Notes From Northern Mills',
    excerpt:
      'Inside the family-run weaving houses supplying our 540 GSM double-faced recycled wool and water-saving dye baths.',
    posterTheme: 'red',
    author: 'Nadia Okafor',
    location: 'Biella, Italy',
    pullQuote:
      'Material honesty begins long before a designer puts chalk to brown pattern paper.',
    body: [
      'Over four days in northern Italy, we traced our autumn coat wool from post-consumer sorting tables to the closed-loop washing basins powered by mountain meltwater.',
      'Blending virgin fibers with carefully sorted recycled wool preserves loft and tensile strength while cutting virgin resource demand nearly in half.',
      'Direct mill relationships let us adjust yarn twist and finishing weight by ten grams at a time—subtle calibration that defines how a collar stands in motion.',
    ],
  },
  {
    id: 'journal-space',
    issueNumber: '011',
    date: 'Aug 09, 2024',
    readTime: '4 min read',
    category: 'Studio',
    title: 'Architecture of Quiet Spaces',
    excerpt:
      'How concrete, daylight, and Swiss typographic order inform both our showroom installations and garment construction.',
    posterTheme: 'light',
    author: 'Soren Lindholm',
    location: 'Copenhagen',
    pullQuote:
      'Negative space lets fabric texture speak without competing decoration.',
    body: [
      'When designing our seasonal exhibition rooms, we borrow from print monograph grids: generous margins, unhurried sightlines, and zero visual clutter around the object itself.',
      'Daylight reveals weave irregularities that artificial spotlights hide. Every garment we release is inspected beside north-facing glass before entering production.',
    ],
  },
];

export const COLLABORATIONS: Collaboration[] = [
  {
    id: 'collab-fashioble',
    partner: 'Fashioble',
    year: '2024–2025',
    capsuleTitle: 'Tactile Monoliths',
    quote:
      '“NIMB’s commitment to sustainability and quality made this collaboration exceptional.”',
    metrics: [
      { value: '09', label: 'Collections' },
      { value: '15K', label: 'Pre-Orders' },
      { value: '24', label: 'Exclusive Items' },
    ],
    overview:
      'A multi-season study combining Fashioble’s architectural footwear lasts with NIMB’s weather-sealed wool and ripstop outerwear program.',
    deliverables: [
      'Numbered matte-leather boot series',
      'Matching waxed canvas field coats',
      'Shared exhibition pop-up in Tokyo & London',
    ],
    materialPartner: 'Biella Wool Consortium',
  },
  {
    id: 'collab-liam',
    partner: 'Liam Co.',
    year: '2025',
    capsuleTitle: 'Quiet Utility',
    quote:
      '“Working with NIMB was inspiring. Their blend of style and purpose is unmatched.”',
    metrics: [
      { value: '04', label: 'Collections' },
      { value: '10K', label: 'Pre-Orders' },
      { value: '13', label: 'Exclusive Items' },
    ],
    overview:
      'A focused modular luggage and workwear capsule tailored for traveling designers, architects, and documentary photographers.',
    deliverables: [
      'Recycled ballistic nylon camera tote',
      'Multi-pocket studio overshirt in charcoal',
      'Lifetime hardware repair program',
    ],
    materialPartner: 'Kurabo Recycled Twill Mill',
  },
  {
    id: 'collab-prism',
    partner: 'Prism',
    year: '2025–2026',
    capsuleTitle: 'Concrete Court Division',
    quote:
      '“NIMB’s innovative approach brought our vision to life with elegance and impact.”',
    metrics: [
      { value: '16', label: 'Collections' },
      { value: '63K', label: 'Pre-Orders' },
      { value: '51', label: 'Exclusive' },
    ],
    image: '/images/collab_basketball_1798758972728.jpg',
    alt: 'Young woman holding a matte black basketball in minimalist bone-white athletic fleece and black technical shorts on a brutalist concrete court.',
    overview:
      'Our largest collaborative program: technical courtwear and off-court fleece engineered in bone white, concrete grey, and matte obsidian.',
    deliverables: [
      '420 GSM organic court hoodies',
      'Quick-dry recycled stretch shorts',
      'Matte composite leather game basketball',
    ],
    materialPartner: 'Porto Organic Knit Cooperative',
  },
];

export const OPEN_ROLES: OpenRole[] = [
  {
    id: 'role-patternmaker',
    title: 'Senior Technical Patternmaker',
    department: 'Atelier',
    location: 'Vancouver, BC',
    type: 'Full-Time',
    summary:
      'Lead first-sample drafting and grading across heavy wool outerwear and articulated utility trousers.',
    requirements: [
      '6+ years drafting structured outerwear and tailoring',
      'Experience with Clo3D or Gerber digital grading systems',
      'Deep familiarity with natural fiber shrinkage and drape',
    ],
  },
  {
    id: 'role-materials',
    title: 'Sustainable Materials Researcher',
    department: 'Supply Chain',
    location: 'Vancouver / Remote EU',
    type: 'Full-Time',
    summary:
      'Evaluate recycled yarn blends, PFC-free finishes, and mill traceability certifications across partner countries.',
    requirements: [
      'Direct experience auditing textile mills in Europe or Japan',
      'Working knowledge of GOTS, RWS, and GRS standards',
      'Clear written reporting for seasonal transparency logs',
    ],
  },
  {
    id: 'role-art-director',
    title: 'Editorial Art Director',
    department: 'Brand Studio',
    location: 'Vancouver / Copenhagen',
    type: 'Full-Time',
    summary:
      'Direct seasonal lookbook shoots, print monographs, exhibition typography, and digital editorial storytelling.',
    requirements: [
      'Strong portfolio in Swiss typographic layout and fashion print',
      'On-set production direction for still photography and film',
      'Calm collaborative leadership across compact creative crews',
    ],
  },
  {
    id: 'role-retail',
    title: 'Showroom & Repair Lead',
    department: 'Operations',
    location: 'Vancouver, BC',
    type: 'Full-Time',
    summary:
      'Manage client appointments, archive previews, and intake coordination for the lifetime garment repair workshop.',
    requirements: [
      '3+ years in independent retail, gallery, or studio hospitality',
      'Passion for garment care, tailoring fit, and client longevity',
      'Organized inventory and appointment scheduling habits',
    ],
  },
];

export const STACKED_FOOTER_PHOTOS: StackedPhoto[] = [
  {
    id: 'stack-1',
    src: '/images/footer_stack_skateboard_1798760198062.jpg',
    alt: 'Young man sitting calmly on a matte black skateboard in a raw concrete plaza.',
    rotate: 0,
    zIndex: 3,
    objectPosition: 'center 30%',
    caption: 'Skateboard Study — Front Print',
  },
  {
    id: 'stack-2',
    src: '/images/footer_stack_field_1798760198999.jpg',
    alt: 'Man standing beside a dark bay horse with a friend in a windswept coastal meadow at dusk.',
    rotate: -5,
    zIndex: 2,
    objectPosition: 'center 35%',
    caption: 'Coastal Field Study — Middle Print',
  },
  {
    id: 'stack-3',
    src: '/images/footer_stack_phone_1798760199449.jpg',
    alt: 'Man and woman in tailored black wool coats talking on a phone beside a concrete wall.',
    rotate: 5,
    zIndex: 1,
    objectPosition: 'center 25%',
    caption: 'Concrete Wall Study — Back Print',
  },
];
