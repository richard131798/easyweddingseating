export interface StyleOccasion {
  slug: string;
  name: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  recommendedTemplate: string;
  recommendedSize: '18x24' | '24x36' | 'A1' | 'A2';
  recommendedMode: 'tables' | 'alphabetical';
  guestCountHint: string;
  tips: string[];
  faqs: { q: string; a: string }[];
}

export const STYLES: StyleOccasion[] = [
  {
    slug: '18x24-wedding-seating-chart',
    name: '18×24 Wedding Seating Chart',
    h1: '18×24 Wedding Seating Chart Templates (Printable 300 DPI PDF)',
    seoTitle: '18×24 Wedding Seating Chart Template (Free 300 DPI PDF)',
    seoDescription:
      'Make a 300 DPI 18×24 wedding seating chart PDF online for 50–120 guests (6–12 tables). Paste your CSV & print same-day at Staples, FedEx, or Walgreens.',
    summary:
      '18×24 inches is the most popular wedding easel sign size for 50 to 120 guests (6–12 tables). It fits standard frames and foam-board easels while keeping every guest name comfortably legible.',
    recommendedTemplate: 'botanical-eucalyptus',
    recommendedSize: '18x24',
    recommendedMode: 'tables',
    guestCountHint: 'Best for 50–120 guests (6–12 tables)',
    tips: [
      'Use 3–4 columns of tables so font size stays at least 14–16pt at full 18×24" scale.',
      'Print on 3/16" matte foam board at Staples, FedEx Office, or Walgreens so there is zero glare.',
      'Keep guest names to "First Last" without titles (Mr./Mrs.) to preserve clean whitespace.',
    ],
    faqs: [
      {
        q: 'How many guests fit comfortably on an 18×24 wedding seating chart?',
        a: 'An 18×24" seating chart looks best with 50 to 120 guests (up to 12 tables). For 130+ guests, we recommend stepping up to 24×36" so names remain large and easy to scan.',
      },
      {
        q: 'Where can I print an 18×24 wedding seating chart PDF?',
        a: 'Upload your 300 DPI PDF directly to Staples, FedEx Office, Office Depot, Walgreens Photo, or Vistaprint and select "18×24 Poster Board" or "Foam Board Mounted Sign".',
      },
      {
        q: 'How much does an 18×24 foam board seating chart cost to print in 2026?',
        a: 'Expect ~$26–$35 at Staples Print & Marketing (same-day if ordered by 2:00 PM), ~$32–$42 at FedEx Office, or ~$18–$26 at Walgreens Photo (16×20" Board Print with 40%–50% off promo code).',
      },
    ],
  },
  {
    slug: '24x36-wedding-seating-chart',
    name: '24×36 Wedding Seating Chart',
    h1: '24×36 Wedding Seating Chart Templates for Large Weddings (300 DPI PDF)',
    seoTitle: '24×36 Wedding Seating Chart Template (Free 300 DPI PDF)',
    seoDescription:
      'Design a 24×36 wedding seating chart PDF for 120–250+ guests. Paste CSV, toggle Table or A–Z order, and print same-day at Staples, FedEx, or Walgreens.',
    summary:
      'Hosting 120 to 250+ guests? A 24×36 inch seating board gives 15–28 tables (or a full A–Z alphabetical directory) generous breathing room so guests never bottleneck at the reception entrance.',
    recommendedTemplate: 'classic-ivory-gold',
    recommendedSize: '24x36',
    recommendedMode: 'alphabetical',
    guestCountHint: 'Best for 120–250+ guests (12–28 tables)',
    tips: [
      'For 150+ guests, switch to Alphabetical (A–Z) layout—guests find their own last name 3× faster than scanning 20 tables.',
      'Print on rigid 3/16" or 1/2" foam core board so the 24×36" poster never curls on a floor easel.',
      'Place two identical boards on opposite sides of the cocktail-hour exit if hosting 200+ guests.',
    ],
    faqs: [
      {
        q: 'Is 24×36 too big for a standard wedding easel?',
        a: 'No—24×36 inches is the standard large-format reception size and sits securely on any 60–65" metal or wooden tripod easel when mounted on rigid foam board.',
      },
      {
        q: 'Should a 24×36 seating chart be alphabetical or by table?',
        a: 'Both work great on 24×36", but weddings over 130 guests strongly benefit from A–Z Alphabetical order to eliminate lines during seating.',
      },
      {
        q: 'How much does a 24×36 foam board seating chart cost at Staples, FedEx, or Walgreens?',
        a: 'A rigid 24×36" matte foam board runs ~$44–$58 at Staples (2:00 PM same-day cutoff) and ~$55–$68 at FedEx Office. Because 24×36" shares an exact 2:3 ratio with Walgreens’ 20×30" Board Print, you can also print there for ~$24–$32 with a promo code.',
      },
    ],
  },
  {
    slug: 'alphabetical-wedding-seating-chart',
    name: 'Alphabetical A–Z Wedding Seating Chart',
    h1: 'Alphabetical (A–Z) Wedding Seating Chart Maker — Free Online Generator',
    seoTitle: 'Alphabetical Wedding Seating Chart Maker (A–Z Free PDF)',
    seoDescription:
      'Auto-sort your wedding guest list A–Z by last name in 1 click. Build a 300 DPI seating chart poster PDF (18×24, 24×36, A1, A2) right in your browser.',
    summary:
      'Stop manually alphabetizing names in Canva. Paste your guest list once and EasyWeddingSeating automatically groups every guest A–Z by last name with aligned table numbers.',
    recommendedTemplate: 'minimalist-editorial',
    recommendedSize: '24x36',
    recommendedMode: 'alphabetical',
    guestCountHint: 'Ideal for 100–250+ guests',
    tips: [
      'Always sort by last name (e.g., "Chen, Daniel — Table 4" or "Daniel Chen · 4") so couples with matching surnames appear together.',
      'Alphabetical charts also hide uneven table sizes (like a table of 7 next to a table of 10) for a cleaner visual layout.',
      'Still include matching 5×7 Table Number Cards on each reception table so guests can spot their table across the room.',
    ],
    faqs: [
      {
        q: 'Why do wedding planners prefer alphabetical seating charts?',
        a: 'Guests know their own last name instantly—scanning an A–Z list takes under 5 seconds versus 30+ seconds scanning 18 table blocks, preventing entrance traffic jams.',
      },
      {
        q: 'Can I switch between Table view and A–Z view without retyping?',
        a: 'Yes! Our editor uses a single guest list and lets you toggle between By-Table and A–Z Alphabetical layouts in one click.',
      },
    ],
  },
  {
    slug: '100-guest-wedding-seating-chart',
    name: '100-Guest Wedding Seating Chart',
    h1: '100-Guest Wedding Seating Chart Templates (10–12 Tables, Printable PDF)',
    seoTitle: '100-Guest Wedding Seating Chart Template (10–12 Tables PDF)',
    seoDescription:
      'Balanced 100-guest wedding seating chart layouts for 10–12 tables. Paste CSV from Excel and export a 300 DPI 18×24 or 24×36 poster PDF in minutes.',
    summary:
      'A 100-guest reception typically uses 10 round tables of 10 or 12 tables of 8–9 plus a Sweetheart Table. Our auto-balancing grid keeps every column crisp and symmetrical.',
    recommendedTemplate: 'botanical-eucalyptus',
    recommendedSize: '18x24',
    recommendedMode: 'tables',
    guestCountHint: '10 tables of 10 or 12 tables of 8',
    tips: [
      'Use a 3-column × 4-row grid for 12 tables, or a centered Head/Sweetheart Table above 10 guest tables.',
      '18×24" is the sweet spot for 100 guests; upgrade to 24×36" if you want extra-large type for dim lighting.',
      'Keep plus-ones listed by full name whenever possible rather than "Guest".',
    ],
    faqs: [
      {
        q: 'What poster size is best for a 100-guest wedding seating chart?',
        a: '18×24 inches works beautifully for 100 guests in both By-Table and A–Z modes, giving clear readability without overwhelming a medium reception space.',
      },
    ],
  },
  {
    slug: '150-guest-wedding-seating-chart',
    name: '150-Guest Wedding Seating Chart',
    h1: '150-Guest Wedding Seating Chart Templates (15–18 Tables, 300 DPI PDF)',
    seoTitle: '150-Guest Wedding Seating Chart Template (24×36 Free PDF)',
    seoDescription:
      'Organize 150 wedding guests across 15–18 tables fast. Auto-sort A–Z or by table and export a crisp 24×36" 300 DPI poster PDF + matching table cards.',
    summary:
      'Designed specifically for 140–170 guest receptions. Our automatic multi-column typography keeps 15–18 tables or a full A–Z directory balanced and crisp on a 24×36" board.',
    recommendedTemplate: 'classic-ivory-gold',
    recommendedSize: '24x36',
    recommendedMode: 'alphabetical',
    guestCountHint: '15 tables of 10 or 18 tables of 8',
    tips: [
      'Choose 24×36" or A1 format so names remain readable even when 6–8 guests stand around the easel at once.',
      'Use CSV paste directly from Google Sheets or Excel to import all 150 names in 10 seconds.',
      'Print matching 5×7" table number cards from our Print Pack so guests immediately spot Tables 1–18.',
    ],
    faqs: [
      {
        q: 'Can 150 guests fit on one 24×36 wedding seating chart?',
        a: 'Yes! A single 24×36" poster comfortably holds 150 to 220 guests in 4 clean columns with generous margins.',
      },
    ],
  },
  {
    slug: '200-guest-wedding-seating-chart',
    name: '200-Guest Wedding Seating Chart',
    h1: '200-Guest Wedding Seating Chart Templates (20–25 Tables, Printable PDF)',
    seoTitle: '200-Guest 24×36 Wedding Seating Chart Template (Free PDF)',
    seoDescription:
      'Build a readable 200-guest 24×36 wedding seating chart in minutes. One-click A–Z sorting + 300 DPI poster PDF ready for Staples, FedEx, or Walgreens.',
    summary:
      'Large 200+ guest receptions need smart information design. Switch to A–Z Alphabetical mode on a 24×36" canvas so 200 guests find their table in seconds without crowding.',
    recommendedTemplate: 'midnight-black-tie',
    recommendedSize: '24x36',
    recommendedMode: 'alphabetical',
    guestCountHint: '20 tables of 10 or 25 tables of 8',
    tips: [
      'Always use Alphabetical A–Z mode for 200+ guests—table-by-table scanning takes too long with 20+ tables.',
      'Order two copies of your 24×36" poster and place them 15 feet apart to cut wait times in half.',
      'Proofread with our free preview PDF first before locking in your final 300 DPI print file.',
    ],
    faqs: [
      {
        q: 'Does EasyWeddingSeating handle 200+ guests without slowing down?',
        a: 'Yes—everything runs natively on your browser Canvas with instant CSV paste, so even 250+ guests render in milliseconds.',
      },
      {
        q: 'Should a 200-guest wedding use one 24×36 seating chart or two boards?',
        a: 'All 200 names fit cleanly on a single 24×36" A–Z board (4 columns at 11–12 pt), and printing two identical copies placed 15 feet apart cuts reception entrance wait time in half.',
      },
      {
        q: 'How much does it cost to print a 24×36 seating chart for 200 guests?',
        a: 'A rigid 24×36" matte foam board costs ~$44–$58 at Staples (same-day before 2:00 PM) or ~$55–$68 at FedEx Office. No expensive calligraphy board rental required.',
      },
    ],
  },
  {
    slug: 'small-wedding-seating-chart-50-guests',
    name: 'Small Wedding Seating Chart (50 Guests)',
    h1: 'Intimate & Small Wedding Seating Chart Templates (30–60 Guests)',
    seoTitle: 'Small Wedding Seating Chart (50 Guests Printable PDF)',
    seoDescription:
      'Elegant seating chart templates tailored for intimate 30–60 guest weddings (4–7 tables or long banquet tables). Print on 18×24", A2, or tabletop US Letter/A4 frames.',
    summary:
      'Intimate weddings shine with generous whitespace and refined typography. Whether you have 5 round tables or 2 long farm tables, your 30–60 guest chart looks effortlessly bespoke.',
    recommendedTemplate: 'tuscan-olive-grove',
    recommendedSize: '18x24',
    recommendedMode: 'tables',
    guestCountHint: 'Best for 30–60 guests (4–7 tables)',
    tips: [
      'For 30–50 guests, By-Table layout feels warm and personal—guests enjoy seeing who else is at their table.',
      'Name tables after meaningful places (e.g., "Amalfi", "Kyoto", "Napa") instead of numbers for an intimate touch.',
      'Works great on an 18×24" easel or even an A2 / tabletop gold frame on the welcome table.',
    ],
    faqs: [
      {
        q: 'Do I even need a seating chart for a 50-guest wedding?',
        a: 'Yes! Even with 40–50 guests, assigned tables prevent awkward seat hunting and guarantee families and friend groups sit together.',
      },
    ],
  },
  {
    slug: 'outdoor-garden-wedding-seating-chart',
    name: 'Outdoor & Garden Wedding Seating Chart',
    h1: 'Outdoor & Garden Wedding Seating Chart Templates (Botanical & Floral PDF)',
    seoTitle: 'Outdoor Garden Wedding Seating Chart Template (Free PDF)',
    seoDescription:
      'Design a botanical, sage-green, or floral wedding seating chart for outdoor garden, vineyard, and tent receptions. High-contrast 300 DPI PDF prevents sunlight glare.',
    summary:
      'Outdoor daylight demands clean contrast and matte printing. Our botanical eucalyptus, sage arch, and watercolor rose themes are tuned for natural light and garden easels.',
    recommendedTemplate: 'sage-arch-modern',
    recommendedSize: '18x24',
    recommendedMode: 'tables',
    guestCountHint: 'Garden, vineyard & tent receptions',
    tips: [
      'Always request matte (non-glossy) foam board printing so afternoon sun never creates glare.',
      'Secure your easel with discreet sandbags or heavy floral arrangements at the base if breezy.',
      'Pair your poster with matching weighted 5×7" table number cards from our Print Pack.',
    ],
    faqs: [
      {
        q: 'What paper or board holds up best outdoors?',
        a: 'Print on 3/16" matte foam board or coroplast (corrugated plastic) for maximum wind stability and zero sunlight reflection.',
      },
    ],
  },
  {
    slug: 'black-tie-wedding-seating-chart',
    name: 'Black-Tie & Formal Wedding Seating Chart',
    h1: 'Black-Tie & Formal Wedding Seating Chart Templates (Ivory, Gold & Navy)',
    seoTitle: 'Black-Tie Wedding Seating Chart Template (Luxury 300 DPI)',
    seoDescription:
      'Create a luxury black-tie wedding seating chart in minutes. Classic Ivory & Gold, Midnight Navy, and Minimalist Editorial 300 DPI poster PDFs + matching table cards.',
    summary:
      'Elevate hotel ballrooms and evening galas with engraved-style hairline frames, high-contrast serif typography, and formal gold-on-navy or black-on-white editorial layouts.',
    recommendedTemplate: 'midnight-black-tie',
    recommendedSize: '24x36',
    recommendedMode: 'alphabetical',
    guestCountHint: 'Formal ballrooms & evening galas',
    tips: [
      'Pair our Midnight Navy or Classic Ivory & Gold template with an ornate gold frame on a brass easel.',
      'Include formal full names ("Dr. & Mrs. Robert Hayes" or "Robert Hayes") consistently across every row.',
      'Add subtle spotlighting or an uplight near the seating chart for dim candlelit cocktail hours.',
    ],
    faqs: [
      {
        q: 'Can I frame a 24×36 printed seating chart?',
        a: 'Yes! Print our 300 DPI 24×36" PDF on heavy satin/matte poster paper and drop it directly into any standard 24×36" gold or black frame (remove glass to avoid glare).',
      },
    ],
  },
  {
    slug: 'rustic-barn-wedding-seating-chart',
    name: 'Rustic & Barn Wedding Seating Chart',
    h1: 'Rustic, Barn & Vineyard Wedding Seating Chart Templates (Printable PDF)',
    seoTitle: 'Rustic Barn Wedding Seating Chart Template (Printable PDF)',
    seoDescription:
      'Warm terracotta, olive grove, and burgundy wedding seating chart templates for rustic barn, ranch, and winery weddings. Instant 300 DPI printable poster PDF.',
    summary:
      'Warm parchment backgrounds, terracotta arches, and Tuscan olive sprigs complement timber barns, string lights, and long wooden farm tables without looking cliché.',
    recommendedTemplate: 'romantic-terracotta',
    recommendedSize: '18x24',
    recommendedMode: 'tables',
    guestCountHint: 'Barn, ranch, winery & autumn receptions',
    tips: [
      'Warm cream and sand backgrounds look far more natural against wood barns than stark bright white.',
      'If using long banquet tables, name them "Table A / Table B" or "Long Table 1 / 2" directly in our editor.',
      'Print on textured cotton or matte foam board and rest on a dark wood easel.',
    ],
    faqs: [
      {
        q: 'Can I customize table names for long farm tables?',
        a: 'Yes! Every table header is 100% editable—use numbers, letters, farm table names, or favorite travel destinations.',
      },
    ],
  },
];

export const styleBySlug = new Map(STYLES.map((s) => [s.slug, s]));
