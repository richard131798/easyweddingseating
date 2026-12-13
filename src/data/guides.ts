export interface SeatingGuide {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  readTime: string;
  category: 'Printing' | 'Planning' | 'Etiquette' | 'Design';
  intro: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  comparisonTable?: { caption?: string; headers: string[]; rows: string[][] };
  stepChecklist?: string[];
  copyableBox?: { label: string; content: string };
  ctaLabel?: string;
  ctaHref?: string;
  faqs: { q: string; a: string }[];
}

export const GUIDES: SeatingGuide[] = [
  {
    slug: 'how-to-print-wedding-seating-chart-staples-fedex',
    title: 'How to Print Your Wedding Seating Chart at Walgreens, Staples, or FedEx (2026 Cost Guide)',
    seoTitle: 'Same-Day Seating Chart Printing: Staples, Walgreens & FedEx',
    seoDescription:
      '2026 same-day seating chart printing at Staples ($26–$58), Walgreens ($18–$32 w/ 50% off) & FedEx: 18×24 & 24×36 foam board prices, 2 PM cutoffs & PDF.',
    readTime: '5 min read',
    category: 'Printing',
    ctaLabel: 'Build 300 DPI Foam-Board PDF Free →',
    ctaHref: '/editor/?size=18x24',
    intro:
      'You do not need to spend $150–$350 at a specialty calligraphy shop. Uploading a crisp 300 DPI PDF to Staples, FedEx Office, or Walgreens gets you a rigid, glare-free matte foam-board seating chart for $25–$65—often ready for same-day pickup.',
    comparisonTable: {
      caption: '2026 Store-by-Store Foam Board Price & Same-Day Pickup Comparison',
      headers: ['Print Counter', '18×24" Foam Board', '24×36" Foam Board', 'Same-Day Cutoff & Tip'],
      rows: [
        ['Staples Print & Marketing', '~$26 – $35', '~$44 – $58', 'Order by 2:00 PM for same-day pickup; ask for 3/16" Matte Foam Board.'],
        ['Walgreens Photo', '~$18 – $26 (16×20")', '~$24 – $32 (20×30")', '1–2 hr same-day pickup with 40%–50% off codes; 24×36" fits 20×30" 1:1.'],
        ['FedEx Office', '~$32 – $42', '~$55 – $68', '2–4 hr pickup at most counters; richest color on dark floral/navy designs.'],
        ['Office Depot / OfficeMax', '~$28 – $38', '~$48 – $62', 'Order by 2:00 PM for same-day mounted foam board pickup.'],
        ['Vistaprint / Shipped', '~$24 – $34', '~$42 – $56', 'Order 5–7 days ahead if you want shipped foam board or acrylic.'],
      ],
    },
    sections: [
      {
        heading: '1. Best Print Material: 3/16" Matte Foam Board (Never High Gloss)',
        paragraphs: [
          'Always choose rigid 3/16" matte foam board (also called foam core) over rolled glossy poster paper if your chart will sit on a tripod easel. Rigid board stays flat without a heavy frame, and the matte finish eliminates chandelier, flash photography, and outdoor sunlight glare.',
        ],
        bullets: [
          'Staples: Select "Mounted Posters / Foam Board" → 18×24" (~$26–$35) or 24×36" (~$44–$58). Orders placed before 2:00 PM typically qualify for same-day pickup.',
          'FedEx Office: Select "Signs & Banners → Foam Board Signs" → Matte finish. Crisp color accuracy for dark floral and botanical backgrounds.',
          'Walgreens Photo: Watch for 40%–50% off promo codes on Board Prints (1–2 hour local pickup, though sizes are typically 16×20" or 20×30").',
        ],
      },
      {
        heading: '2. Exact PDF Export Checklist So Names Print Razor-Sharp',
        paragraphs: [
          'Most blurry wedding signs happen because couples upload a 72 DPI phone screenshot or a PNG at the wrong aspect ratio. Always export a true 300 DPI PDF sized to exact final inches (18×24" for up to 110 guests, 24×36" for 120–240 guests).',
        ],
        bullets: [
          'Export at 300 DPI (EasyWeddingSeating Pro Print Pack automatically exports exact 300 DPI vectors & crisp serif typography).',
          'Select "Actual Size / Do Not Scale (100%)" when uploading so outer borders stay perfectly symmetrical.',
          'Print one letter-size test proof at home and share our read-only proof link with your fiancé/planner to catch spelling typos before ordering.',
        ],
      },
      {
        heading: '3. Walgreens Photo Wedding Seating Chart Printing (1–2 Hour Pickup & 50% Off Codes)',
        paragraphs: [
          'Walgreens Photo is often the fastest and cheapest option for last-minute seating charts—especially when you apply their recurring 40%–50% off Photo Board Print promo codes at checkout.',
        ],
        bullets: [
          'Choose "Photo Prints → Board Prints" (rigid mount for easels) or "Poster Prints" (if placing inside your own frame) in 16×20" (~$18–$26 after promo) or 20×30" (~$24–$32 after promo).',
          'Upload a high-resolution PNG/JPG or 300 DPI export—Walgreens’ uploader works best with crisp raster images and previews any edge cropping before you pay.',
          'Check the crop preview carefully: 18×24" (3:4 ratio) maps cleanly to 16×20" (4:5) with generous outer margins, while 24×36" (2:3 ratio) maps 1:1 with zero cropping to Walgreens’ 20×30" board.',
        ],
      },
    ],
    stepChecklist: [
      'Lock final catering RSVP count 5–7 days before the wedding and check for duplicate names.',
      'Export true 300 DPI PDF sized to 18×24" (≤110 guests) or 24×36" (115–240 guests; maps 1:1 to Walgreens 20×30" Board Prints).',
      'Order 3/16" Matte Foam Board (or Walgreens 1-Hour Board Print with 40%–50% promo code) and pick up 2 days early to inspect in daylight.',
    ],
    copyableBox: {
      label: 'Walgreens / Staples / FedEx Quick Order Spec Card',
      content:
        'Wedding Seating Chart Print Specs:\n• Walgreens Photo: Board Print 20×30" (exact 2:3 ratio match for 24×36" export) or 16×20" — check for 40%–50% promo code\n• Staples / FedEx Office: 18×24" or 24×36" Mounted Poster on 3/16" Matte Foam Board\n• Scaling: 100% Actual Size (Do NOT crop borders) • Finish: Matte (zero flash glare)',
    },
    faqs: [
      {
        q: 'Can I print a wedding seating chart at Walgreens the same day?',
        a: 'Yes. Walgreens Photo prints 16×20" and 20×30" Board Prints and Poster Prints in 1–2 hours at most locations. With Walgreens’ frequent 40%–50% photo promo codes, a rigid 20×30" seating chart board typically costs ~$24–$32.',
      },
      {
        q: 'Does a 24×36 wedding seating chart fit Walgreens 20×30 Board Prints without cropping?',
        a: 'Yes! Both 24×36" and 20×30" share the exact same 2:3 aspect ratio, so exporting our 24×36" 300 DPI chart maps 1:1 onto Walgreens’ 20×30" Board Print with zero edge cropping.',
      },
      {
        q: 'How much does it cost to print a 24×36 wedding seating chart at Staples or FedEx?',
        a: 'Expect roughly $44–$58 at Staples and $55–$68 at FedEx Office for a rigid 24×36" matte foam-board sign ready for an easel, or $20–$30 for an unmounted matte poster placed inside your own frame.',
      },
      {
        q: 'Can I print a wedding seating chart same day?',
        a: 'Yes. Both Staples and FedEx Office offer same-day pickup on 18×24" and 24×36" mounted foam boards when you upload a print-ready 300 DPI PDF before their early-afternoon cutoff (typically 2:00 PM).',
      },
      {
        q: 'How many days before the wedding should I print my seating chart?',
        a: 'Order your seating chart 4 to 7 days before the wedding—right after final catering headcount is due, leaving a 48-hour buffer for any last-minute reprints.',
      },
      {
        q: 'Should I print on foam board or poster paper inside a frame?',
        a: 'Matte foam board is faster, lighter on an easel, and avoids glass reflections. If using a vintage frame, print on heavyweight matte poster paper and remove the frame glass.',
      },
    ],
  },
  {
    slug: '18x24-vs-24x36-wedding-seating-chart-size',
    title: '18×24 vs. 24×36 Wedding Seating Chart: Which Poster Size Do You Need?',
    seoTitle: '18×24 vs 24×36 Wedding Seating Chart Size Guide (By Guest Count)',
    seoDescription:
      'Compare 18×24, 24×36, A1, and A2 wedding seating chart sizes by guest count and table count so your reception sign is readable from 6 feet away.',
    readTime: '3 min read',
    category: 'Design',
    intro:
      'Picking the wrong poster size is the #1 wedding signage mistake: too small and guests squint in a bottleneck; too large for 40 guests and the sign looks empty. Here is the exact sizing rule used by professional wedding planners.',
    sections: [
      {
        heading: 'Quick Size Chart by Guest Count',
        paragraphs: [
          'Match your poster size to your total guest count rather than just your venue size:',
        ],
        bullets: [
          '30–110 Guests (4–12 Tables): 18×24 inches (or A2 in Europe/UK/AU). Ideal balance of elegance and legibility.',
          '115–220 Guests (12–24 Tables): 24×36 inches (or A1 in Europe/UK/AU). Keeps names at 14pt+ across 4 crisp columns.',
          '220+ Guests: Print two 24×36" boards (either identical copies placed apart, or split "A–L" and "M–Z").',
        ],
      },
      {
        heading: 'Minimum Font Size Rule for Reception Lighting',
        paragraphs: [
          'Cocktail hours are often dimly lit. On an 18×24" or 24×36" board, guest names should be at least 12–16pt at full printed size, with table headers at 18–24pt. EasyWeddingSeating automatically scales typography to stay crisp and readable.',
        ],
        bullets: [
          'Viewing Distance Rule: Guests stand 3–5 feet back when scanning a reception board; anything under 11pt blurs under warm Edison bulbs.',
          'Margin Buffer: Keep at least 1.0–1.5 inches of outer breathing room so easel clamps or vintage frames never clip corner names.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Poster Size vs. Guest Count, Column Grid & Foam Board Cost',
      headers: ['Poster Size', 'Metric Match', 'Recommended Guests', 'Columns', 'Staples / FedEx Foam Board'],
      rows: [
        ['18×24 inches', 'A2 (420×594 mm)', '30 – 110 guests (4–12 tables)', '2–3 columns', '~$26 – $42'],
        ['24×36 inches', 'A1 (594×841 mm)', '115 – 220 guests (12–24 tables)', '3–4 columns', '~$44 – $68'],
        ['Dual 24×36" Boards', '2 × A1', '220 – 360+ guests', 'Split A–L / M–Z', '~$88 – $130'],
      ],
    },
    stepChecklist: [
      'Count total seated adults plus kids occupying a chair (exclude infants in highchairs if unlisted, or note "(Highchair)").',
      'Pick 18×24" up to 110 guests or 24×36" for 115–220 guests (maps 1:1 to Walgreens 20×30" Board Prints).',
      'Download a free letter-size proof PDF, print at 100%, and check legibility from 4 feet away.',
    ],
    faqs: [
      {
        q: 'What is the European/UK equivalent of 18×24 and 24×36?',
        a: 'A2 (420×594 mm ≈ 16.5×23.4") is the closest match to 18×24", and A1 (594×841 mm ≈ 23.4×33.1") is the closest match to 24×36". Our editor supports all four natively.',
      },
      {
        q: 'How many names fit comfortably on an 18×24 seating chart?',
        a: 'An 18×24" board holds 30–110 guest names cleanly across 2–3 columns at 12–15pt type. Once you cross 115 guests or 13+ tables, step up to 24×36" so names stay large enough to read quickly.',
      },
    ],
  },
  {
    slug: 'alphabetical-vs-table-order-wedding-seating-chart',
    title: 'Alphabetical (A–Z) vs. Table Order Wedding Seating Charts: Which Is Better?',
    seoTitle: 'Alphabetical vs Table Order Wedding Seating Chart — Pros, Cons & Rule of Thumb',
    seoDescription:
      'Should your wedding seating chart be listed alphabetically by last name or grouped by table? Learn the 100-guest rule planners swear by.',
    readTime: '3 min read',
    category: 'Planning',
    intro:
      'Both formats look gorgeous—but choosing the right one for your guest count makes a dramatic difference in how quickly guests find their seats.',
    sections: [
      {
        heading: 'The 100-Guest Rule of Thumb',
        paragraphs: [
          'Under 100 guests (up to 10–12 tables), By-Table layout is warm and social—guests love spotting which friends are seated with them. Over 100–120 guests, A–Z Alphabetical layout wins every time because guests scan straight to their own last name in 3 seconds.',
        ],
        bullets: [
          'By-Table Pros: Shows table groupings at a glance; great for creative table names (cities, flowers, songs).',
          'A–Z Alphabetical Pros: Eliminates entrance lines for 120–250 guests; hides uneven table headcounts (e.g., 7 vs. 10 guests).',
        ],
      },
      {
        heading: 'Test Both Layouts in 1 Click',
        paragraphs: [
          'You do not have to guess before designing. Paste your guest list once in EasyWeddingSeating and toggle between By-Table and A–Z Alphabetical live on screen to see which fits your guest count better.',
          'Also consider your cocktail hour bottleneck: if 160 guests enter the dining room within a 10-minute window, an A–Z board cuts average scan time from ~25 seconds down to ~4 seconds per guest.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'By-Table vs. A–Z Alphabetical Seating Chart Comparison',
      headers: ['Criteria', 'By-Table Grouped', 'A–Z Alphabetical by Last Name'],
      rows: [
        ['Best Guest Count', '30 – 100 guests (4–12 tables)', '100 – 260+ guests (12–30 tables)'],
        ['Average Scan Time', '15–30 seconds (scan every table)', '3–5 seconds (jump straight to initial)'],
        ['Custom Table Names', 'Highlights creative names (cities/flowers)', 'Pairs cleanly with "Table 4 · Amalfi"'],
        ['Uneven Tables (7 vs 10)', 'Visible on board', 'Completely hidden from guests'],
      ],
    },
    faqs: [
      {
        q: 'How should couples with different last names be listed on an alphabetical chart?',
        a: 'List each person individually under their own last name (e.g., "Elena Martinez — Table 5" under M and "David Park — Table 5" under P) so neither guest gets confused.',
      },
      {
        q: 'Should alphabetical charts include a separate VIP or Wedding Party section?',
        a: 'Keep everyone in one continuous A–Z list (including parents and wedding party) so guests do not scan two places—only the couple’s Sweetheart Table is commonly omitted.',
      },
    ],
  },
  {
    slug: 'wedding-seating-chart-etiquette-checklist',
    title: 'Wedding Seating Chart Etiquette: 9 Rules to Prevent Awkward Tables',
    seoTitle: 'Wedding Seating Chart Etiquette Checklist (2026) — 9 Practical Rules',
    seoDescription:
      'How to seat divorced parents, single friends, plus-ones, elderly relatives, and kids without drama. Practical wedding seating etiquette checklist.',
    readTime: '5 min read',
    category: 'Etiquette',
    intro:
      'Building a seating chart is half logistics, half diplomacy. Follow these nine battle-tested planner rules to keep every table happy from dinner through dancing.',
    sections: [
      {
        heading: 'Table Card & Floorplan Placement Rules',
        paragraphs: [
          'Once names are grouped, confirm physical table clearances before locking the print PDF: standard 60-inch round tables seat 8–10 adults comfortably, while 72-inch rounds seat 10–12.',
          'Leave at least 54–60 inches between table edges on main catering aisles so servers can clear plates behind seated chairs without bumping guests.',
        ],
      },
    ],
    stepChecklist: [
      'Seat VIP tables (parents, siblings, grandparents) first with clear sightlines to the sweetheart table and speeches.',
      'Separate high-conflict family members across opposite quadrants rather than adjacent tables.',
      'Check dietary/accessibility tags (wheelchair clearances, highchairs, nursing-friendly aisle seats) before exporting.',
    ],
    faqs: [
      {
        q: 'Do wedding vendors need to be on the seating chart?',
        a: 'No—photographers, DJs, and coordinators eat in a separate vendor area or side table and do not appear on the guest seating board.',
      },
      {
        q: 'Should the bride and groom put themselves on the seating chart?',
        a: 'Usually no—if you sit at a Sweetheart Table, guests already know where it is. If you join a large Head Table or King’s Table, listing it as Table 1 helps wedding party partners find their spots.',
      },
    ],
  },
  {
    slug: 'creative-wedding-table-names-ideas',
    title: '45 Creative Wedding Table Name Ideas (Beyond Boring Numbers)',
    seoTitle: '45 Creative Wedding Table Name Ideas (Travel, Floral, Wine & Classic)',
    seoDescription:
      'Inspiring wedding table name ideas—from favorite travel destinations and botanical herbs to vintage wines—plus tips for keeping them easy to find.',
    readTime: '4 min read',
    category: 'Design',
    intro:
      'Naming tables after places you have traveled or flowers in your bouquet adds instant personality—just make sure guests can still locate their table quickly.',
    sections: [
      {
        heading: 'How to Make Named Tables Easy for Catering & Guests',
        paragraphs: [
          'Even the most charming table theme breaks down if catering servers carrying 10 hot entrees cannot figure out where "Lavender" sits in a dark ballroom.',
          'The proven planner workaround is printing a subtle numeric anchor directly underneath or beside each name—both on your 18×24" or 24×36" seating chart and on your matching 5×7" table cards (e.g., "Table 4 · Amalfi").',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Popular Table Theme Categories & Pairing Tips',
      headers: ['Theme Category', 'Sample Table Names', 'Best Matching Stationery Style'],
      rows: [
        ['Travel & Milestones', 'Kyoto, Amalfi, Banff, Paris, Lisbon, Maui', 'Minimalist Editorial / Classic Serif'],
        ['Botanical & Herbs', 'Eucalyptus, Sage, Olive, Rosemary, Lavender', 'Botanical Eucalyptus / Sage Arch'],
        ['Wine & Cocktails', 'Pinot Noir, Barolo, Champagne, Aperol, Negroni', 'Midnight Gold / Vintage Floral'],
        ['Classic Numbered', 'Table 1 – Table 20 (with Sweetheart Table)', 'All 12 Themes (fastest for 150+ guests)'],
      ],
    },
    faqs: [
      {
        q: 'Are table numbers or table names better for large weddings?',
        a: 'For 15+ tables, either use classic numbers (Table 1–18) or combine both ("Table 7 — Florence") so guests know roughly where in the room to walk.',
      },
      {
        q: 'Should table names be ordered alphabetically or geographically on a By-Table chart?',
        a: 'Keep numbered hybrids in numerical order (Table 1 through Table 16) and switch your guest seating chart to A–Z Alphabetical by last name if you have over 110 guests.',
      },
    ],
  },
  {
    slug: 'escort-cards-vs-wedding-seating-chart',
    title: 'Escort Cards vs. Wedding Seating Chart: Pros, Cons & When to Use Both',
    seoTitle: 'Escort Cards vs Wedding Seating Chart — Which Should You Choose?',
    seoDescription:
      'Compare printable wedding seating chart posters against individual escort cards and place cards—cost, setup time, meal icons, and last-minute RSVP flexibility.',
    readTime: '4 min read',
    category: 'Planning',
    intro:
      'Seating charts are faster to set up and photograph beautifully; escort cards are easier to swap if someone cancels the night before. Here is how to decide.',
    sections: [
      {
        heading: 'Side-by-Side Comparison',
        paragraphs: [
          'Consider setup time, wind (for outdoor venues), and catering meal requirements before choosing one format or pairing both:',
        ],
        bullets: [
          'Seating Chart Poster: 60-second venue setup, windproof outdoors, $30–$55 total print cost, effortless focal-point decor.',
          'Escort / Place Cards: Required by some caterers when guests pre-selected plated entrees (chicken/beef/vegan) and need an individual seat card.',
          'Best of Both Worlds: EasyWeddingSeating’s $14.90 Print Pack includes BOTH your 300 DPI Poster PDF AND matching Cut-Ready Place/Escort Cards + 5×7 Table Number Cards.',
        ],
      },
      {
        heading: 'When Caterers Require Escort or Place Cards',
        paragraphs: [
          'If your caterer serves plated multi-choice entrees (such as beef short rib, salmon, or vegan risotto), servers rely on individual place cards with a discreet meal icon or color dot at each seat.',
          'For buffet, family-style, or single-entree receptions, a single 18×24" or 24×36" seating chart poster eliminates cutting and alphabetizing 150 tiny cards while saving $80–$180 in stationery printing.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Seating Chart Poster vs. Escort Cards vs. Hybrid Bundle',
      headers: ['Factor', 'Seating Chart Poster', 'Individual Escort Cards', 'Hybrid (Chart + Place Cards)'],
      rows: [
        ['Total Print Cost (120 guests)', '$26 – $58 (1 foam board)', '$45 – $120 (cardstock/calligraphy)', '$35 – $70 (print cards at home)'],
        ['Venue Setup Time', 'Under 2 minutes on easel', '30–45 minutes alphabetizing', '15–20 minutes'],
        ['Outdoor Wind Risk', 'Zero (rigid 3/16" board)', 'High unless weighted/pinned', 'Low if place cards sit indoors'],
        ['Plated Meal Tracking', 'Table assignment only', 'Supports meal color/icon codes', 'Best for plated dinners'],
      ],
    },
    faqs: [
      {
        q: 'What is the difference between escort cards and place cards?',
        a: 'Escort cards sit at the reception entrance and direct guests to their table; place cards sit at each individual chair setting.',
      },
      {
        q: 'Can I use a seating chart poster AND place cards together?',
        a: 'Yes! Many couples display an 18×24" or 24×36" seating chart at the cocktail entrance to keep traffic moving and place matching cut-ready place cards at each seat for plated meal service.',
      },
    ],
  },
  {
    slug: 'how-to-import-guest-list-csv-wedding-seating-chart',
    title: 'How to Turn Your Google Sheets or Excel Guest List into a Seating Chart in 60 Seconds',
    seoTitle: 'Turn Excel or Google Sheets Guest List into a Wedding Seating Chart (60s Guide)',
    seoDescription:
      'Stop copy-pasting names one by one in Canva. Format your Excel, Google Sheets, or Zola guest list as CSV and generate a 300 DPI seating chart PDF instantly.',
    readTime: '3 min read',
    category: 'Planning',
    intro:
      'Manually aligning 140 text boxes in Canva or Word takes hours—and one last-minute cancellation breaks the entire grid. Using a clean CSV import solves it permanently.',
    sections: [
      {
        heading: 'Simple 2-Column Format (Name, Table)',
        paragraphs: [
          'In Google Sheets, Excel, Zola, or The Knot export, keep two columns: Guest Name and Table Name, then copy-paste straight into EasyWeddingSeating.',
        ],
        bullets: [
          'Format example: "Hannah Alvarez, Table 1" or "Marcus Chen, Table 2".',
          'Need to move a guest from Table 3 to Table 7? Edit one line and the entire 18×24" or 24×36" layout re-balances automatically.',
          'Zero cloud upload: your guest names stay 100% private in your local browser.',
        ],
      },
      {
        heading: 'Cleaning Zola, The Knot & Excel Exports Before Importing',
        paragraphs: [
          'Before pasting, strip extra columns like mailing address, RSVP date, or dietary notes so only Guest Name and Table Number remain. If you have couples with different last names, put one guest per row for crisp A–Z sorting.',
        ],
        bullets: [
          'Recommended Column A: Full Name (e.g., "Elena Martinez" — avoid "Mr. & Mrs. Smith" if you want A–Z first/last accuracy).',
          'Recommended Column B: Table Label (e.g., "Table 4" or "4" — our parser automatically normalizes table numbers and names).',
          'Verification Tip: Sort Column B in Google Sheets first to verify no table exceeds 10–12 chairs before printing.',
        ],
      },
    ],
    stepChecklist: [
      'Open your guest list in Google Sheets, Excel, Zola, or The Knot and select only the Name and Table columns.',
      'Copy (Ctrl+C / Cmd+C) and paste directly into EasyWeddingSeating’s Bulk CSV Importer.',
      'Switch between By-Table and A–Z Alphabetical views in 1 click and share the read-only proof link with your fiancé to verify spellings.',
    ],
    faqs: [
      {
        q: 'Can I paste directly from Google Sheets without saving a CSV file?',
        a: 'Yes! Our importer accepts both comma-separated (`Name, Table`) and tab-separated rows copied straight from Google Sheets or Excel.',
      },
      {
        q: 'How many guests can the CSV importer handle at once?',
        a: 'It handles 20 to 350+ guests instantaneously in your browser—and automatically distributes columns across 18×24", 24×36", A1, or A2 layouts.',
      },
    ],
  },
  {
    slug: 'last-minute-rsvp-changes-wedding-seating-chart',
    title: 'How to Handle Last-Minute RSVP Cancellations After Printing Your Seating Chart',
    seoTitle: 'Last-Minute RSVP Changes on a Printed Wedding Seating Chart — 4 Quick Fixes',
    seoDescription:
      'Had a guest cancel or add a plus-one the week of your wedding? Here are 4 stress-free ways to update your seating chart without panicking.',
    readTime: '3 min read',
    category: 'Planning',
    intro:
      'Almost every wedding has 1–3 last-minute changes in the final 72 hours. Knowing these four quick fixes ahead of time eliminates wedding-week stress.',
    sections: [
      {
        heading: '4 Stress-Free Fixes',
        paragraphs: [
          'Because EasyWeddingSeating saves your chart locally and gives you unlimited 300 DPI re-downloads once unlocked, you can regenerate a corrected PDF in 10 seconds.',
        ],
        bullets: [
          'If someone cancels: Honestly? Do nothing. Leaving one absent name on a 150-person board is completely unnoticeable.',
          'If someone adds a last-minute guest: Re-download your updated 300 DPI PDF (free unlimited edits after unlock) and send for same-day Staples foam-board pickup.',
          'Zero-reprint backup: Print a small matching "Updated Seating" card or let your coordinator escort the late addition directly to their table.',
        ],
      },
      {
        heading: 'When to Reprint vs. Leave As-Is (72-Hour Decision Rule)',
        paragraphs: [
          'Do not waste $50 reprinting an entire 24×36" foam board just because one cousin caught a cold on Thursday. Guests rarely notice an empty chair, and coordinators simply pull that place setting before dinner.',
          'Only trigger a same-day Staples or Walgreens reprint if 3+ seats shifted across different tables—for example, when an entire out-of-town family cancels or a VIP table splits.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Last-Minute Change Scenario & Recommended Fix',
      headers: ['Scenario (Final 72 Hours)', 'Should You Reprint?', 'Fastest Stress-Free Fix'],
      rows: [
        ['1–2 guests cancel', 'No — leave board untouched', 'Have venue staff remove extra chair(s) before doors open'],
        ['1 late plus-one added', 'Optional ($24–$35 Walgreens/Staples)', 'Or add matching mini card + coordinator escort'],
        ['Table number swapped (4+ guests)', 'Yes — reprint same day', 'Update 1 line in EasyWeddingSeating → upload before 2 PM'],
        ['Spelling typo on a VIP name', 'Yes — reprint same day', 'Fix in 5s; unlimited free 300 DPI re-downloads after unlock'],
      ],
    },
    faqs: [
      {
        q: 'Do I have to pay again if I edit my seating chart after unlocking?',
        a: 'No! Your $14.90 unlock code lets you edit guest names, switch sizes or layouts, and re-download unlimited 300 DPI PDFs for your wedding.',
      },
      {
        q: 'What is the fastest same-day reprint option on wedding week?',
        a: 'Walgreens Photo 20×30" Board Print (1–2 hour pickup, 1:1 ratio with our 24×36" PDF) and Staples 18×24" / 24×36" Matte Foam Board (order before 2:00 PM for same-day pickup).',
      },
    ],
  },
  {
    slug: 'diy-wedding-seating-chart-display-easel-ideas',
    title: '7 Effortless Ways to Display Your Printed Wedding Seating Chart',
    seoTitle: '7 Easy Ways to Display a Printed Wedding Seating Chart (Easels, Frames & Stands)',
    seoDescription:
      'From brass tripod easels and thrifted gold frames to copper pipe stands—7 budget-friendly ways to display your 18×24 or 24×36 seating chart.',
    readTime: '3 min read',
    category: 'Design',
    intro:
      'A $35 printed foam-board seating chart looks like a $400 custom installation when styled thoughtfully at your reception entrance.',
    sections: [
      {
        heading: 'Top Display Ideas',
        paragraphs: [
          'Place the seating chart right where cocktail hour transitions into the dining space, with 6+ feet of open floor space in front.',
        ],
        bullets: [
          'Brass or Matte-Black Tripod Easel: Most venues already own one—ask your venue coordinator before buying.',
          'Thrifted Ornate Gold Frame: Drop a 24×36" matte poster inside (remove glass to eliminate glare).',
          'Floral Corner Swag: Zip-tie a small eucalyptus or rose cluster to the top-left corner of the easel.',
          'Dual-Board Setup: For 180+ guests, place two identical easels on opposite sides of the cocktail terrace.',
        ],
      },
      {
        heading: 'Wind, Lighting & Venue Placement Checklist',
        paragraphs: [
          'Outdoor cocktail hours and tented receptions need extra stability: lightweight easel tripods tip over easily in a 10 mph breeze unless weighted at the back leg with a discrete sandbag or floral urn.',
          'Always test sightlines from the cocktail bar: avoid tucking your seating chart behind a narrow doorway where 30 guests bottleneck at once.',
        ],
      },
    ],
    stepChecklist: [
      'Confirm easel height (60–65" floor tripod) and weight capacity if using a glassed vintage frame.',
      'Choose 3/16" Matte Foam Board over glossy acrylic/glass under string lights or afternoon sun to prevent harsh glare.',
      'Place the board 6+ feet clear of entry doors so groups of 4–6 guests can scan names comfortably without blocking traffic.',
    ],
    faqs: [
      {
        q: 'How tall should a wedding seating chart easel be?',
        a: 'A 60 to 65 inch floor easel positions the center of an 18×24" or 24×36" sign right at natural eye level (~54–60 inches).',
      },
      {
        q: 'Will a 3/16" foam board bend on an easel outdoors?',
        a: 'Standard 3/16" foam core stays rigid indoors and in light air, but in breezy outdoor courtyards clip the top edge discreetly to the easel lip or upgrade to 1/4" gatorboard/coroplast.',
      },
    ],
  },
  {
    slug: 'wedding-table-numbers-and-escort-card-printing-guide',
    title: 'How to Print Matching 5×7 Table Numbers & Cut-Ready Escort Cards at Home',
    seoTitle: 'Print Matching 5×7 Wedding Table Numbers & Escort Cards at Home (Cardstock Guide)',
    seoDescription:
      'Exact cardstock weights (80–110 lb), printer settings, and cutting tips for printing matching 5×7 table number cards and guest escort cards from PDF.',
    readTime: '3 min read',
    category: 'Printing',
    intro:
      'Coordinating your seating chart poster with matching table number cards and escort cards ties the entire reception room together—and takes just 15 minutes on heavyweight cardstock.',
    sections: [
      {
        heading: 'Best Cardstock & Printer Settings',
        paragraphs: [
          'Skip standard 20 lb copy paper—thick matte cardstock immediately makes DIY stationery feel bespoke.',
        ],
        bullets: [
          'Cardstock Weight: Use 80 lb to 110 lb (220–300 gsm) matte ivory or bright-white cardstock.',
          'Printer Settings: Select "Actual Size (100%)" and set media type to "Heavyweight / Cardstock" so ink dries crisp without smudging.',
          'Clean Cuts: Use a $15 sliding paper trimmer rather than scissors for razor-straight 5×7" table cards and escort cards.',
        ],
      },
      {
        heading: 'Paper Quantity & Print-Shop Cost Breakdown',
        paragraphs: [
          'Because EasyWeddingSeating lays out two 5×7" table number cards per US Letter/A4 sheet and 8–10 cut-ready escort cards per sheet, a 16-table, 120-guest wedding requires only 8 sheets for table numbers and ~14 sheets for place cards.',
          'Even buying a fresh 50-sheet pack of 100 lb matte ivory cardstock ($14) plus a $15 sliding rotary trimmer costs under $30 total—less than a quarter of custom Etsy stationery.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Table Number & Escort Card Paper Specifications',
      headers: ['Item', 'Finished Size', 'Cards Per 8.5×11" Sheet', 'Recommended Paper Weight'],
      rows: [
        ['Table Number Cards', '5×7 inches', '2 cards per sheet', '100–110 lb (270–300 gsm) Matte Cover'],
        ['Flat Escort / Place Cards', '3.5×2 inches', '8–10 cards per sheet', '80–100 lb (216–270 gsm) Matte Cover'],
        ['Tent Folded Place Cards', '3.5×2" folded', '4 cards per sheet', '80–90 lb cover (score before folding)'],
      ],
    },
    faqs: [
      {
        q: 'Are matching table number cards included with EasyWeddingSeating?',
        a: 'Yes! Our $14.90 Print Pack automatically generates matching 5×7" Table Number Cards PDF and Cut-Ready Escort Cards PDF using your exact chosen theme and table names.',
      },
      {
        q: 'Can Staples or FedEx print my 5×7 table number cards if my home printer jams on thick cardstock?',
        a: 'Yes! Upload the generated multi-up PDF to Staples or FedEx Office, select "110 lb Matte Cover Stock (Color, Single-Sided)", and ask their counter to run it on their commercial guillotine cutter (~$15–$25 total).',
      },
    ],
  },
];

export const guideBySlug = new Map(GUIDES.map((g) => [g.slug, g]));
