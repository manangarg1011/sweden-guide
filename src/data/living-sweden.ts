export type LivingSwedenChannelSlug = 'swedish-foodie' | 'oh-thats-swedish';

export interface LivingSwedenSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface LivingSwedenArticle {
  slug: string;
  channel: LivingSwedenChannelSlug;
  category: string;
  title: string;
  excerpt: string;
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
  publishedAt: string;
  formattedDate: string;
  readTime: string;
  sections: LivingSwedenSection[];
}

export const LIVING_SWEDEN_ARTICLES: LivingSwedenArticle[] = [
  {
    slug: 'plate-model-tallriksmodellen',
    channel: 'swedish-foodie',
    category: 'Nutrition & Meals',
    title: 'The Swedish Plate Model (Tallriksmodellen): Everything You Should Know',
    excerpt:
      'How this visual meal guide balances vegetables, grains, and protein across activity levels plus red-meat limits, sauces, and Matcirkeln.',
    imageSrc: '/images/living-sweden/plate-model.jpg',
    imageAlt: 'Balanced Swedish lunch plate showing vegetables, grains, and protein',
    imageCaption: 'AI Generated illustrative image',
    publishedAt: '2026-12-20',
    formattedDate: 'December 24, 2026',
    readTime: '6 min read',
    sections: [
      {
        heading: '1. The Three Versions of Tallriksmodellen',
        paragraphs: [
          'Originally introduced in 1976 by nutritionist Britt-Marie Andersson as mattallrik, Tallriksmodellen shows proportions for a balanced meal rather than weighing grams.',
        ],
        bullets: [
          'Regular physical activity: vegetables/root crops and starches/grains are roughly equal, while protein is the smallest slice (and very active people can expand the carb/grain portion).',
          'Low physical activity: vegetables and root vegetables take up the largest share—up to roughly half the plate.',
          'Older adults (65+) with reduced appetite: smaller bulky portions with energy-dense fats or nutritious meal drinks across several smaller meals.',
        ],
      },
      {
        heading: '2. What Goes in Each Section & Protein Context',
        paragraphs: [
          'Legumes are encouraged often (ideally daily), while cooked red meat is capped at a maximum of 350 g per week (roughly 400–500 g raw) and processed meats (chark) are kept to a minimum.',
        ],
        bullets: [
          'Grönsaker och rotfrukter: cabbage varieties, root vegetables, onions, leafy greens, and salad vegetables.',
          'Potatis, pasta, bröd eller gryn: potatoes, rice, bulgur, mathavre, matkorn, and wholegrain (fullkorn) bread.',
          'Kött, fisk, ägg och baljväxter: meat, fish, eggs, and legumes as the smallest slice on a standard plate.',
        ],
      },
      {
        heading: '3. Everyday Reality & Common Misconceptions',
        paragraphs: [
          'Potatoes belong in the starch/grain group rather than vegetables, and sauces like brunsås, gräddsås, or lingonsylt are part of the meal’s energy picture. Matcirkeln groups foods into seven daily categories to complement the plate.',
        ],
      },
    ],
  },
  {
    slug: 'pasta-rice-grains',
    channel: 'swedish-foodie',
    category: 'Pantry Staples',
    title: 'Pasta, Rice & Grains in Sweden: Fullkorn, Bönpasta & Nordic Alternatives',
    excerpt:
      'Compare dry-weight fiber, protein, and blood-sugar impact across vit pasta, fullkornspasta, linspasta, havreris, and matvete plus sauce traps.',
    imageSrc: '/images/living-sweden/pasta-rice-grains.jpg',
    imageAlt: 'Wholegrain pasta, legumes, and Nordic grains arranged for meal prep',
    imageCaption: 'AI Generated illustrative image',
    publishedAt: '2026-12-18',
    formattedDate: 'December 24, 2026',
    readTime: '7 min read',
    sections: [
      {
        heading: '1. Side-by-Side Comparison (Per 100 g Dry)',
        paragraphs: [
          'Nutrition tables on Swedish boxes list dry-weight values before water absorption.',
        ],
        table: {
          headers: ['Staple', 'Swedish Label', 'Fiber', 'Protein', 'Keyhole?'],
          rows: [
            ['Regular white pasta', 'Vit pasta / Durumvete', '~3 g', '~12–13 g', 'No'],
            ['Wholegrain pasta', 'Fullkornspasta', '~7–9 g', '~12–14 g', 'Yes (≥50% wholegrain)'],
            ['Lentil / Bean pasta', 'Linspasta / Bönpasta', '~7–12 g', '~22–26 g', 'Often (check salt)'],
            ['Standard gluten-free', 'Glutenfri pasta', '~1–3 g', '~6–8 g', 'No'],
            ['Oat rice', 'Havreris', '~8–10 g', '~12–14 g', 'Yes'],
            ['Food wheat / Barley', 'Matvete / Matkorn', '~7–10 g', '~11–13 g', 'Yes'],
            ['Quinoa', 'Quinoa', '~7 g', '~13–14 g', 'Often Yes'],
          ],
        },
      },
      {
        heading: '2. Pasta Shelf, Nordic Grains & Sauce Traps',
        paragraphs: [
          'Fiberpasta is often refined pasta with added fiber rather than true fullkornspasta. Havreris is 100% oats rather than rice, and cooling cooked pasta or grains builds resistant starch.',
        ],
        bullets: [
          'Check jarred sauces for added sugar, syrup, or heavy cream; krossade tomater with garlic and herbs is an easy budget swap.',
          'Compare jfr pris (kr/kg) on shelf edges between 250–500 g specialty cartons and larger bags.',
        ],
      },
    ],
  },
  {
    slug: 'keyhole-sign-nyckelhålet',
    channel: 'swedish-foodie',
    category: 'Labels',
    title: 'What Does the Green Keyhole Symbol (Nyckelhålet) on Swedish Bread Mean?',
    excerpt:
      'How to spot healthier loaves, knäckebröd, and wraps in ICA, Coop, Hemköp, or Willys and what Nyckelhålet does not guarantee.',
    imageSrc: '/images/living-sweden/keyhole-food.jpg',
    imageAlt: 'Sliced Swedish rye bread and crispbread on a wooden board',
    imageCaption: 'AI Generated illustrative image',
    publishedAt: '2026-12-16',
    formattedDate: 'December 24, 2026',
    readTime: '4 min read',
    sections: [
      {
        heading: 'What Is the Keyhole Symbol?',
        paragraphs: [
          'Introduced in 1989, Nyckelhålet is a nutrition label comparing foods within the same category—not bread against vegetables.',
        ],
        bullets: [
          'More whole grains and dietary fiber than standard equivalents.',
          'Strict limits on sugars, salt, and fat.',
          'Not automatically organic (ekologisk / KRAV), vegan, or gluten-free.',
          'Fresh bageri loaves without the mark can still be nutritious.',
        ],
      },
    ],
  },
  {
    slug: 'decoding-dairy-in-sweden',
    channel: 'swedish-foodie',
    category: 'Dairy Aisle',
    title: 'Decoding Dairy in Sweden: Lättmjölk, Mellanmjölk, Lantmjölk, Filmjölk & Kvarg',
    excerpt:
      'Decode milk fat tiers, Vitamin D fortification, filmjölk vs. yoghurt cultures, kvarg tubs, and laktosfri vs. mjölkfri labels.',
    imageSrc: '/images/living-sweden/decoding-dairy.jpg',
    imageAlt: 'Swedish milk cartons, filmjölk, and kvarg bowls on a breakfast table',
    imageCaption: 'AI Generated illustrative image',
    publishedAt: '2026-12-14',
    formattedDate: 'December 24, 2026',
    readTime: '7 min read',
    sections: [
      {
        heading: '1. Swedish Milk Tiers & Lantmjölk',
        paragraphs: [
          'All four milk categories share roughly 3.4 g protein per 100 g, while lower-fat milk is fortified with Vitamin D.',
        ],
        table: {
          headers: ['Swedish Name', 'English Equivalent', 'Fat Content', 'Keyhole?'],
          rows: [
            ['Lättmjölk / Minimjölk', 'Skim / low-fat milk', '0.1%–0.5%', 'Yes (≤0.7 g/100 g)'],
            ['Mellanmjölk', 'Semi-skimmed milk', '1.5%', 'No'],
            ['Standardmjölk', 'Whole milk', '3.0%', 'No'],
            ['Lantmjölk', 'Farmer’s milk', '3.8%–4.5%', 'No'],
          ],
        },
      },
      {
        heading: '2. Filmjölk, Kvarg & Label Traps',
        paragraphs: [
          'Filmjölk is thinner and tangier than yoghurt; plain lättkvarg delivers ~10–12 g protein per 100 g. Laktosfri still contains milk proteins (unlike mjölkfri).',
        ],
      },
    ],
  },
  {
    slug: 'butter-spreads-oils-sweden',
    channel: 'swedish-foodie',
    category: 'Fats & Oils',
    title: 'Picking the Right Cooking Fat in Sweden: Smör, Bregott, Rapsolja & Margarine',
    excerpt:
      'Color-coded wrappers, saturated vs. unsaturated fats, cold-pressed vs. refined rapsolja, and shelf-edge kr/kg comparisons.',
    imageSrc: '/images/living-sweden/butter-spreads-oils.jpg',
    imageAlt: 'Butter blocks, spread tubs, and rapeseed oil bottle in a Swedish kitchen',
    imageCaption: 'AI Generated illustrative image',
    publishedAt: '2026-12-12',
    formattedDate: 'December 24, 2026',
    readTime: '6 min read',
    sections: [
      {
        heading: '1. The Big Four in Sweden',
        paragraphs: [
          'Swedish kitchens separate baking/finishing fats from everyday spreads and high-heat oils.',
        ],
        table: {
          headers: ['Product', 'What It Is', 'Fat Profile', 'Best For'],
          rows: [
            ['Smör', 'Churned cream & salt (80–82%)', 'Mostly saturated', 'Baking, sauces, finishing'],
            ['Bregott', 'Butter + rapeseed oil blend (57–82%)', 'Mixed', 'Bread spread, light frying'],
            ['Margarine', 'Plant oils, water, salt', 'Mostly unsaturated', 'Spreads, baking, plant-based'],
            ['Rapsolja', 'Pressed rapeseed oil (100%)', 'Mostly unsaturated (~7% sat.)', 'Frying, roasting, dressings'],
          ],
        },
      },
      {
        heading: '2. Colors, Fortification & Jfr Pris',
        paragraphs: [
          'Blue foil usually denotes normalsaltat (~1.2%), red extrasaltat (~2%), and white/silver osaltat. Most spreads are fortified with Vitamins A and D; compare kr/kg across tub sizes.',
        ],
      },
    ],
  },
];

export function getArticlesByChannel(channel: LivingSwedenChannelSlug): LivingSwedenArticle[] {
  return LIVING_SWEDEN_ARTICLES.filter((article) => article.channel === channel);
}

function normalizeSlug(value: string): string {
  try {
    return decodeURIComponent(value).normalize('NFC');
  } catch {
    return value.normalize('NFC');
  }
}

export function getArticleBySlug(
  channel: LivingSwedenChannelSlug,
  slug: string
): LivingSwedenArticle | undefined {
  const target = normalizeSlug(slug);
  return LIVING_SWEDEN_ARTICLES.find(
    (article) =>
      article.channel === channel && normalizeSlug(article.slug) === target
  );
}