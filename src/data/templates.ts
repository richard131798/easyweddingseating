export interface SeatingTemplate {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  category: 'Classic' | 'Botanical' | 'Modern' | 'Romantic' | 'Seasonal';
  recommendedSize: '18x24' | '24x36' | 'A1' | 'A2';
  palette: {
    bg: string;
    cardBg: string;
    primary: string;
    accent: string;
    text: string;
    muted: string;
    border: string;
  };
  fontPair: 'serif' | 'editorial' | 'script' | 'modern';
  motif: 'botanical' | 'gold-frame' | 'arch' | 'minimal' | 'floral' | 'art-deco';
  bestFor: string[];
  pinTitle: string;
  pinDescription: string;
}

export const TEMPLATES: SeatingTemplate[] = [
  {
    slug: 'botanical-eucalyptus',
    name: 'Botanical Eucalyptus & Sage',
    shortName: 'Botanical Sage',
    tagline: 'Organic sage-green eucalyptus borders on warm cotton-ivory cardstock',
    description:
      'Our #1 bestseller for garden, vineyard, and estate weddings. Delicate hand-drawn eucalyptus sprigs frame crisp serif typography with effortless legibility from six feet away.',
    seoTitle: 'Botanical Eucalyptus Wedding Seating Chart Template (Printable 18×24 & 24×36 PDF)',
    seoDescription:
      'Customize this Botanical Eucalyptus wedding seating chart online in minutes. Paste your guest list, choose Table or A–Z layout, and download a 300 DPI printable poster PDF.',
    category: 'Botanical',
    recommendedSize: '18x24',
    palette: {
      bg: '#FAF8F3',
      cardBg: '#FFFFFF',
      primary: '#2F4538',
      accent: '#7A947E',
      text: '#243028',
      muted: '#647368',
      border: '#D6DFD6',
    },
    fontPair: 'serif',
    motif: 'botanical',
    bestFor: ['Garden & Vineyard Weddings', 'Sage & Ivory Palettes', '80–160 Guests'],
    pinTitle: 'Botanical Eucalyptus Wedding Seating Chart Template — Printable 18×24 & 24×36 PDF',
    pinDescription:
      'Create a print-ready Botanical Eucalyptus wedding seating chart in 5 minutes right in your browser. Paste your CSV guest list, toggle Table View or A–Z Alphabetical order, and download 300 DPI 18x24 or 24x36 poster PDFs plus matching table number cards. #weddingseatingchart #botanicalwedding #printablewedding #weddingplanning #seatingcharttemplate',
  },
  {
    slug: 'classic-ivory-gold',
    name: 'Classic Ivory & Champagne Gold',
    shortName: 'Ivory & Gold',
    tagline: 'Timeless double-lined gold crest frame for formal ballroom receptions',
    description:
      'Inspired by heirloom engraved stationery, this classic ivory and champagne-gold seating board pairs regal hairline borders with generous spacing for effortless guest scanning.',
    seoTitle: 'Classic Ivory & Gold Wedding Seating Chart Template (Printable 300 DPI PDF)',
    seoDescription:
      'Design a timeless Classic Ivory & Gold wedding seating chart in your browser. Supports Table or Alphabetical layout, 18×24, 24×36, A1 & A2 print-ready PDFs.',
    category: 'Classic',
    recommendedSize: '24x36',
    palette: {
      bg: '#FDFBF7',
      cardBg: '#FFFFFF',
      primary: '#2A231D',
      accent: '#B5945B',
      text: '#2E2822',
      muted: '#7A6F63',
      border: '#E4D8C1',
    },
    fontPair: 'serif',
    motif: 'gold-frame',
    bestFor: ['Ballroom & Hotel Receptions', 'Formal & Black-Tie Optional', '100–220 Guests'],
    pinTitle: 'Classic Ivory & Gold Wedding Seating Chart Template — Printable Poster PDF',
    pinDescription:
      'Timeless ivory and gold wedding seating chart you can customize online in minutes—no Canva or software needed. Paste your guest list and download 300 DPI 18x24, 24x36, or A1 poster PDFs + matching table number cards. #classicwedding #weddingseatingchart #goldwedding #weddingstationery #printablepdf',
  },
  {
    slug: 'minimalist-editorial',
    name: 'Minimalist Editorial Serif',
    shortName: 'Minimal Editorial',
    tagline: 'Vogue-inspired clean Swiss grid on gallery white with sharp black typography',
    description:
      'Strip away clutter for maximum readability. Built on high-contrast editorial typography and balanced whitespace—ideal for modern city lofts, museums, and monochrome weddings.',
    seoTitle: 'Minimalist Modern Wedding Seating Chart Template (Printable 18×24 & 24×36 PDF)',
    seoDescription:
      'Create a Vogue-inspired minimalist wedding seating chart online. Clean typography, A–Z or By-Table mode, instant 300 DPI PDF for Staples, FedEx, or Vistaprint.',
    category: 'Modern',
    recommendedSize: '18x24',
    palette: {
      bg: '#FFFFFF',
      cardBg: '#FAFAFA',
      primary: '#111111',
      accent: '#525252',
      text: '#171717',
      muted: '#737373',
      border: '#E5E5E5',
    },
    fontPair: 'editorial',
    motif: 'minimal',
    bestFor: ['Modern Loft & Gallery Venues', 'Black & White Weddings', '60–200 Guests'],
    pinTitle: 'Minimalist Editorial Wedding Seating Chart Template — Clean Modern Printable PDF',
    pinDescription:
      'Sleek Vogue-inspired minimalist wedding seating chart with crisp editorial typography. Import your guest list in seconds, switch between Table or Alphabetical order, and print at 18x24 or 24x36. #modernwedding #minimalistwedding #weddingseatingchart #weddingsign #printablewedding',
  },
  {
    slug: 'dusty-blue-coastal',
    name: 'Dusty Blue & Coastal Linen',
    shortName: 'Dusty Blue',
    tagline: 'Breezy slate-blue accents on soft linen ivory for seaside & spring weddings',
    description:
      'Soft coastal slate blues and refined serif headers evoke relaxed elegance. Designed for waterfront venues, spring garden tents, and classic blue-and-white floral themes.',
    seoTitle: 'Dusty Blue Wedding Seating Chart Template (Printable 18×24 & 24×36 PDF)',
    seoDescription:
      'Customize a Dusty Blue coastal wedding seating chart in your browser. Paste your guest list and export 300 DPI poster PDFs plus matching 5×7 table number cards.',
    category: 'Classic',
    recommendedSize: '18x24',
    palette: {
      bg: '#F7F9FB',
      cardBg: '#FFFFFF',
      primary: '#2B4257',
      accent: '#6E8CA8',
      text: '#233445',
      muted: '#647687',
      border: '#D4DFE9',
    },
    fontPair: 'serif',
    motif: 'gold-frame',
    bestFor: ['Coastal & Waterfront Venues', 'Spring & Summer Weddings', '80–160 Guests'],
    pinTitle: 'Dusty Blue Coastal Wedding Seating Chart Template — Printable Poster PDF',
    pinDescription:
      'Breezy dusty blue wedding seating chart ready to customize in minutes. Supports CSV paste, A–Z alphabetical view, and 300 DPI 18x24 / 24x36 poster PDF export + matching table cards. #dustybluewedding #coastalwedding #weddingseatingchart #printablewedding #weddingdecor',
  },
  {
    slug: 'romantic-terracotta',
    name: 'Terracotta & Desert Arch',
    shortName: 'Terracotta Arch',
    tagline: 'Warm clay arches and sunlit sand tones for boho & desert celebrations',
    description:
      'Earthy terracotta headings paired with a subtle architectural arch border bring warmth to desert ranches, Spanish villas, and autumn boho receptions.',
    seoTitle: 'Terracotta Boho Wedding Seating Chart Template (Printable 18×24 & 24×36 PDF)',
    seoDescription:
      'Build a warm Terracotta & Desert Arch wedding seating chart online. Instant CSV guest import, Table or A–Z layout, and 300 DPI print-ready poster PDF.',
    category: 'Seasonal',
    recommendedSize: '18x24',
    palette: {
      bg: '#FBF6F1',
      cardBg: '#FFFFFF',
      primary: '#7D3E2B',
      accent: '#C27456',
      text: '#3A2620',
      muted: '#86695E',
      border: '#E9D6C8',
    },
    fontPair: 'editorial',
    motif: 'arch',
    bestFor: ['Boho & Desert Weddings', 'Autumn & Sunset Palettes', '60–150 Guests'],
    pinTitle: 'Terracotta Arch Boho Wedding Seating Chart Template — Printable 18×24 PDF',
    pinDescription:
      'Warm terracotta arch wedding seating chart for boho, desert, and fall weddings. Customize your tables online in 5 minutes and download a 300 DPI poster PDF + matching table numbers. #terracottawedding #bohowedding #fallwedding #weddingseatingchart #printablepdf',
  },
  {
    slug: 'midnight-black-tie',
    name: 'Midnight Navy & Gold Foil',
    shortName: 'Midnight Navy',
    tagline: 'Deep celestial navy canvas with luminous champagne-gold typography',
    description:
      'Make a dramatic entrance statement at evening and winter receptions. Rich midnight-navy backgrounds make gold headers and crisp ivory guest names pop under candlelight.',
    seoTitle: 'Midnight Navy & Gold Wedding Seating Chart Template (Black-Tie Printable PDF)',
    seoDescription:
      'Design a dramatic Midnight Navy & Gold black-tie wedding seating chart online. High-contrast 300 DPI poster PDF ready for foam-board mounting.',
    category: 'Classic',
    recommendedSize: '24x36',
    palette: {
      bg: '#131D2E',
      cardBg: '#1B2840',
      primary: '#E5C687',
      accent: '#C8A45D',
      text: '#F5F1E8',
      muted: '#A3B1C6',
      border: '#2D3E5E',
    },
    fontPair: 'serif',
    motif: 'gold-frame',
    bestFor: ['Black-Tie & Evening Receptions', 'Winter & Celestial Themes', '100–220 Guests'],
    pinTitle: 'Midnight Navy & Gold Black-Tie Wedding Seating Chart — Printable 24×36 PDF',
    pinDescription:
      'Dramatic midnight navy and champagne gold seating chart for evening and black-tie weddings. Paste your guest list and download a 300 DPI poster PDF + matching table cards. #blacktiewedding #navywedding #winterwedding #weddingseatingchart #weddingsignage',
  },
  {
    slug: 'garden-watercolor-rose',
    name: 'Garden Blush & Watercolor Rose',
    shortName: 'Blush Rose',
    tagline: 'Soft blush-rose accents and delicate botanical flourishes on pearl paper',
    description:
      'Romantic without feeling dated. Soft dusty-rose borders and refined italic headers complement pastel floral arrangements, conservatory venues, and springtime garden parties.',
    seoTitle: 'Blush Rose Floral Wedding Seating Chart Template (Printable 18×24 PDF)',
    seoDescription:
      'Customize a romantic Blush Rose wedding seating chart online. Paste your guest list, preview live without watermarks, and export 300 DPI poster & escort card PDFs.',
    category: 'Romantic',
    recommendedSize: '18x24',
    palette: {
      bg: '#FDF8F8',
      cardBg: '#FFFFFF',
      primary: '#6D3B47',
      accent: '#C98A97',
      text: '#362328',
      muted: '#876B72',
      border: '#EDD8DC',
    },
    fontPair: 'script',
    motif: 'floral',
    bestFor: ['Romantic & Floral Weddings', 'Conservatory & Estate Gardens', '60–150 Guests'],
    pinTitle: 'Blush Rose Floral Wedding Seating Chart Template — Romantic Printable PDF',
    pinDescription:
      'Soft blush rose wedding seating chart you can edit directly in your browser. Includes Table & Alphabetical modes, 300 DPI 18x24/24x36 poster PDF, and matching table number cards. #blushwedding #romanticwedding #floralwedding #weddingseatingchart #printablewedding',
  },
  {
    slug: 'champagne-art-deco',
    name: 'Champagne Art Deco Gatsby',
    shortName: 'Art Deco',
    tagline: 'Geometric 1920s corner sunbursts in warm gold on alabaster cream',
    description:
      'Channel Great Gatsby glamour with crisp geometric double-line corners and wide-tracked display capitals. Ideal for historic theaters, rooftop lounges, and New Year’s Eve weddings.',
    seoTitle: 'Art Deco Gatsby Wedding Seating Chart Template (Printable 18×24 & 24×36 PDF)',
    seoDescription:
      'Create a 1920s Art Deco champagne-gold wedding seating chart in minutes. Paste your guest list and download 300 DPI poster PDFs and matching table number cards.',
    category: 'Modern',
    recommendedSize: '24x36',
    palette: {
      bg: '#FBF8F1',
      cardBg: '#FFFFFF',
      primary: '#231F1B',
      accent: '#B89146',
      text: '#2B2620',
      muted: '#7B7060',
      border: '#DFCFAF',
    },
    fontPair: 'modern',
    motif: 'art-deco',
    bestFor: ['Art Deco & Historic Venues', 'Cocktail & NYE Receptions', '80–200 Guests'],
    pinTitle: 'Champagne Art Deco Wedding Seating Chart Template — 1920s Gatsby Printable PDF',
    pinDescription:
      'Glamorous Art Deco geometric wedding seating chart with gold corner frames. Edit your guest list online in 5 minutes and export 300 DPI print-ready poster PDFs. #artdecowedding #gatsbywedding #weddingseatingchart #goldwedding #weddingsign',
  },
  {
    slug: 'sage-arch-modern',
    name: 'Modern Sage Arch',
    shortName: 'Sage Arch',
    tagline: 'Contemporary curved arch framing with muted olive-sage headings',
    description:
      'Blends the viral curved-arch wedding sign aesthetic with a clean, ultra-readable guest grid. Looks stunning printed on 18×24" or 24×36" foam board on a brass easel.',
    seoTitle: 'Modern Sage Arch Wedding Seating Chart Template (Printable 18×24 & 24×36 PDF)',
    seoDescription:
      'Design a viral Modern Sage Arch wedding seating chart online. Toggle By-Table or A–Z layout, paste your CSV guest list, and download 300 DPI print-ready PDFs.',
    category: 'Botanical',
    recommendedSize: '18x24',
    palette: {
      bg: '#F6F7F4',
      cardBg: '#FFFFFF',
      primary: '#3F5243',
      accent: '#8BA08E',
      text: '#263028',
      muted: '#68756B',
      border: '#D5DDD6',
    },
    fontPair: 'modern',
    motif: 'arch',
    bestFor: ['Modern Barn & Greenhouse Venues', 'Sage Green Palettes', '70–160 Guests'],
    pinTitle: 'Modern Sage Green Arch Wedding Seating Chart — Printable 18×24 & 24×36 PDF',
    pinDescription:
      'Trendy modern sage green arch wedding seating chart you can personalize in minutes. Supports CSV import, Table & A–Z alphabetical view, and 300 DPI poster PDF + table cards. #sagegreenwedding #modernwedding #weddingseatingchart #weddingsignage #printablepdf',
  },
  {
    slug: 'burgundy-autumn-velvet',
    name: 'Burgundy & Merlot Autumn',
    shortName: 'Burgundy Velvet',
    tagline: 'Rich wine-burgundy typography on warm parchment with antique gold accents',
    description:
      'Tailored for October and November celebrations. Deep merlot table headers paired with warm antique gold dividers feel cozy, rich, and effortlessly upscale.',
    seoTitle: 'Burgundy Fall Wedding Seating Chart Template (Printable 18×24 & 24×36 PDF)',
    seoDescription:
      'Customize a rich Burgundy & Gold autumn wedding seating chart in your browser. Instant 300 DPI printable poster PDF plus matching 5×7 table number cards.',
    category: 'Seasonal',
    recommendedSize: '18x24',
    palette: {
      bg: '#FCF8F6',
      cardBg: '#FFFFFF',
      primary: '#5C1E2B',
      accent: '#A97C50',
      text: '#301B20',
      muted: '#7E6469',
      border: '#E6D4D7',
    },
    fontPair: 'serif',
    motif: 'gold-frame',
    bestFor: ['Fall & Winter Weddings', 'Winery & Manor Receptions', '80–180 Guests'],
    pinTitle: 'Burgundy & Gold Fall Wedding Seating Chart Template — Printable Poster PDF',
    pinDescription:
      'Rich burgundy merlot and antique gold wedding seating chart for autumn and winery receptions. Paste your guest list and download 300 DPI 18x24/24x36 PDFs in minutes. #fallwedding #burgundywedding #winerywedding #weddingseatingchart #printablewedding',
  },
  {
    slug: 'tuscan-olive-grove',
    name: 'Tuscan Olive & Warm Linen',
    shortName: 'Tuscan Olive',
    tagline: 'Mediterranean olive-branch detailing on sunlit travertine cream',
    description:
      'Designed for destination Italian villa, vineyard, and alfresco courtyard dinners. Warm olive-green and espresso-brown ink feels artisanal and timeless.',
    seoTitle: 'Tuscan Olive Wedding Seating Chart Template (Mediterranean Printable PDF)',
    seoDescription:
      'Build a Mediterranean Tuscan Olive wedding seating chart online. Supports Table or A–Z Alphabetical layout and exports 300 DPI 18×24, 24×36, A1 & A2 PDFs.',
    category: 'Botanical',
    recommendedSize: 'A1',
    palette: {
      bg: '#FBF8F1',
      cardBg: '#FFFFFF',
      primary: '#465238',
      accent: '#9A8B5A',
      text: '#2E3326',
      muted: '#737768',
      border: '#DFDBCC',
    },
    fontPair: 'serif',
    motif: 'botanical',
    bestFor: ['Destination & Vineyard Weddings', 'Alfresco Courtyard Dinners', '50–140 Guests'],
    pinTitle: 'Tuscan Olive Grove Wedding Seating Chart Template — Printable A1 & 18×24 PDF',
    pinDescription:
      'Mediterranean Tuscan olive wedding seating chart for vineyard and destination celebrations. Edit online with CSV import and download 300 DPI A1, A2, 18x24, or 24x36 PDFs. #tuscanwedding #vineyardwedding #olivewedding #weddingseatingchart #printablepdf',
  },
  {
    slug: 'soft-blush-script',
    name: 'Whisper Ivory & Romantic Script',
    shortName: 'Ivory Script',
    tagline: 'Airy calligraphy-inspired headers with ultra-clean guest name columns',
    description:
      'Pairs a sweeping romantic title with crisp, easy-to-read sans/serif guest lists so older relatives and evening guests never squint to find their seat.',
    seoTitle: 'Calligraphy Script Wedding Seating Chart Template (Printable 18×24 & 24×36 PDF)',
    seoDescription:
      'Create an airy Calligraphy Script wedding seating chart online. Easy-to-read guest columns, CSV paste, and 300 DPI poster + table number PDF downloads.',
    category: 'Romantic',
    recommendedSize: '18x24',
    palette: {
      bg: '#FEFCFB',
      cardBg: '#FFFFFF',
      primary: '#3B3432',
      accent: '#C4A496',
      text: '#2F2A28',
      muted: '#847873',
      border: '#EBE1DC',
    },
    fontPair: 'script',
    motif: 'floral',
    bestFor: ['Classic Romantic Weddings', 'Neutral Champagne Palettes', '60–180 Guests'],
    pinTitle: 'Calligraphy Script Ivory Wedding Seating Chart Template — Printable 18×24 PDF',
    pinDescription:
      'Airy calligraphy-inspired wedding seating chart with ultra-legible guest columns. Paste your guest list, choose Table or A–Z order, and download 300 DPI print-ready PDFs. #calligraphywedding #neutralwedding #weddingseatingchart #weddingplanning #printablepdf',
  },
];

export const templateBySlug = new Map(TEMPLATES.map((t) => [t.slug, t]));
