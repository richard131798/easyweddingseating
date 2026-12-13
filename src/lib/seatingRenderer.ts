import { TEMPLATES, type SeatingTemplate } from '../data/templates';

export type PosterSizeKey = '18x24' | '24x36' | 'A1' | 'A2' | 'letter' | 'a4';
export type LayoutMode = 'tables' | 'alphabetical';

export interface TableGroup {
  id: string;
  name: string;
  guests: string[];
}

export interface SeatingChartData {
  templateSlug: string;
  size: PosterSizeKey;
  mode: LayoutMode;
  fontScale?: number;
  headline: string;
  coupleNames: string;
  weddingDate: string;
  footerNote: string;
  tables: TableGroup[];
}

export const POSTER_SIZES: Record<
  PosterSizeKey,
  { label: string; widthIn: number; heightIn: number; mmW: number; mmH: number; badge: string }
> = {
  '18x24': { label: '18×24 in (Standard Easel)', widthIn: 18, heightIn: 24, mmW: 457.2, mmH: 609.6, badge: 'Most Popular' },
  '24x36': { label: '24×36 in (Large Reception)', widthIn: 24, heightIn: 36, mmW: 609.6, mmH: 914.4, badge: '120+ Guests' },
  A1: { label: 'A1 (594×841 mm · EU/UK/AU)', widthIn: 23.39, heightIn: 33.11, mmW: 594, mmH: 841, badge: 'Large Metric' },
  A2: { label: 'A2 (420×594 mm · EU/UK/AU)', widthIn: 16.54, heightIn: 23.39, mmW: 420, mmH: 594, badge: 'Medium Metric' },
  letter: { label: 'US Letter (8.5×11 in · Frame)', widthIn: 8.5, heightIn: 11, mmW: 215.9, mmH: 279.4, badge: 'Home Print' },
  a4: { label: 'A4 (210×297 mm · Frame)', widthIn: 8.27, heightIn: 11.69, mmW: 210, mmH: 297, badge: 'Home Print' },
};

export const SAMPLE_WEDDING_80: TableGroup[] = [
  { id: 't1', name: 'Table 1', guests: ['Evelyn Carter', 'Daniel Carter', 'Margaret Hayes', 'Robert Hayes', 'Sophia Bennett', 'Liam Bennett', 'Claire Reynolds', 'Nathan Reynolds'] },
  { id: 't2', name: 'Table 2', guests: ['Hannah Alvarez', 'Lucas Alvarez', 'Maya Patel', 'Rohan Patel', 'Olivia Brooks', 'Ethan Brooks', 'Chloe Morgan', 'Owen Morgan'] },
  { id: 't3', name: 'Table 3', guests: ['Grace Kim', 'Minjun Kim', 'Isabella Rossi', 'Matteo Rossi', 'Amelia Foster', 'Jack Foster', 'Zoe Sullivan', 'Caleb Sullivan'] },
  { id: 't4', name: 'Table 4', guests: ['Charlotte Price', 'Benjamin Price', 'Ava Jenkins', 'Noah Jenkins', 'Harper Powell', 'Henry Powell', 'Ella Long', 'Sebastian Long'] },
  { id: 't5', name: 'Table 5', guests: ['Victoria Hughes', 'Alexander Hughes', 'Scarlett Ward', 'Julian Ward', 'Aria Flores', 'Mateo Flores', 'Lily Washington', 'Wyatt Washington'] },
  { id: 't6', name: 'Table 6', guests: ['Audrey Simmons', 'Samuel Simmons', 'Nora Bryant', 'Leo Bryant', 'Hazel Russell', 'Isaac Russell', 'Stella Griffin', 'Gabriel Griffin'] },
  { id: 't7', name: 'Table 7', guests: ['Eleanor Diaz', 'Anthony Diaz', 'Penelope Hayes', 'Dylan Hayes', 'Layla Myers', 'Andrew Myers', 'Riley Ford', 'Joshua Ford'] },
  { id: 't8', name: 'Table 8', guests: ['Savannah Hamilton', 'Christopher Hamilton', 'Brooklyn Graham', 'Ryan Graham', 'paisley Wallace', 'Luke Wallace', 'Claire Woods', 'Evan Woods'].map(s => s[0].toUpperCase() + s.slice(1)) },
  { id: 't9', name: 'Table 9', guests: ['Aaliyah Cole', 'Jordan Cole', 'Madelyn West', 'Connor West', 'Elena Jordan', 'Thomas Jordan', 'Ruby Owens', 'Charles Owens'] },
];

export function generateSampleWedding(targetGuests: 50 | 100 | 150): TableGroup[] {
  const firstNames = [
    'Evelyn', 'Daniel', 'Margaret', 'Robert', 'Sophia', 'Liam', 'Claire', 'Nathan',
    'Hannah', 'Lucas', 'Maya', 'Rohan', 'Olivia', 'Ethan', 'Chloe', 'Owen',
    'Grace', 'Minjun', 'Isabella', 'Matteo', 'Amelia', 'Jack', 'Zoe', 'Caleb',
    'Charlotte', 'Benjamin', 'Ava', 'Noah', 'Harper', 'Henry', 'Ella', 'Sebastian',
    'Victoria', 'Alexander', 'Scarlett', 'Julian', 'Aria', 'Mateo', 'Lily', 'Wyatt',
    'Audrey', 'Samuel', 'Nora', 'Leo', 'Hazel', 'Isaac', 'Stella', 'Gabriel',
  ];
  const lastNames = [
    'Carter', 'Hayes', 'Bennett', 'Reynolds', 'Alvarez', 'Patel', 'Brooks', 'Morgan',
    'Kim', 'Rossi', 'Foster', 'Sullivan', 'Price', 'Jenkins', 'Powell', 'Long',
    'Hughes', 'Ward', 'Flores', 'Washington', 'Simmons', 'Bryant', 'Russell', 'Griffin',
    'Diaz', 'Myers', 'Ford', 'Hamilton', 'Graham', 'Wallace', 'Woods', 'Cole',
    'West', 'Jordan', 'Owens', 'Fisher', 'Ellis', 'Harrison', 'Gibson', 'McDonald',
  ];
  const perTable = targetGuests === 50 ? 8 : 10;
  const tableCount = Math.ceil(targetGuests / perTable);
  const tables: TableGroup[] = [];
  let gIdx = 0;
  for (let t = 1; t <= tableCount; t++) {
    const guests: string[] = [];
    for (let s = 0; s < perTable && gIdx < targetGuests; s++, gIdx++) {
      const fn = firstNames[gIdx % firstNames.length];
      const ln = lastNames[Math.floor(gIdx / 2) % lastNames.length];
      guests.push(`${fn} ${ln}`);
    }
    tables.push({ id: `t_${t}`, name: `Table ${t}`, guests });
  }
  return tables;
}

export function exportTablesToCsv(tables: TableGroup[]): string {
  const rows = ['Guest Name,Table Name'];
  for (const t of tables) {
    for (const g of t.guests) {
      if (g.trim()) rows.push(`"${g.trim().replace(/"/g, '""')}","${t.name.replace(/"/g, '""')}"`);
    }
  }
  return rows.join('\n') + '\n';
}

export function findDuplicateGuests(tables: TableGroup[]): { name: string; tables: string[] }[] {
  const seen = new Map<string, { display: string; tables: string[] }>();
  for (const t of tables) {
    for (const g of t.guests) {
      const clean = g.trim();
      if (!clean) continue;
      const key = clean.toLowerCase().replace(/\s+/g, ' ');
      const entry = seen.get(key);
      if (entry) {
        entry.tables.push(t.name);
      } else {
        seen.set(key, { display: clean, tables: [t.name] });
      }
    }
  }
  return Array.from(seen.values())
    .filter((v) => v.tables.length > 1)
    .map((v) => ({ name: v.display, tables: v.tables }));
}

export function getDefaultChartData(templateSlug = 'botanical-eucalyptus'): SeatingChartData {
  return {
    templateSlug,
    size: '18x24',
    mode: 'tables',
    fontScale: 1,
    headline: 'FIND YOUR SEAT',
    coupleNames: 'CLARA & BENJAMIN',
    weddingDate: 'OCTOBER 18, 2026 · NAPA VALLEY, CALIFORNIA',
    footerNote: 'WE ARE SO GLAD YOU ARE HERE TO CELEBRATE WITH US',
    tables: SAMPLE_WEDDING_80.map((t) => ({ ...t, guests: [...t.guests] })),
  };
}

export function parseCsvGuestList(raw: string): TableGroup[] {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const map = new Map<string, string[]>();

  for (const line of lines) {
    // Skip obvious header row
    if (/^(guest|name|full\s*name)[,\t;]/i.test(line)) continue;
    const parts = line.includes('\t') ? line.split('\t') : line.split(/[,;]/);
    if (parts.length >= 2) {
      const guest = parts[0].trim().replace(/^["']|["']$/g, '');
      const table = parts[1].trim().replace(/^["']|["']$/g, '') || 'Table 1';
      if (!guest) continue;
      if (!map.has(table)) map.set(table, []);
      map.get(table)!.push(guest);
    } else if (parts[0].trim()) {
      const table = 'Table 1';
      if (!map.has(table)) map.set(table, []);
      map.get(table)!.push(parts[0].trim());
    }
  }

  return Array.from(map.entries()).map(([name, guests], idx) => ({
    id: `t_${idx + 1}`,
    name,
    guests,
  }));
}

function getFontFamilies(pair: SeatingTemplate['fontPair']) {
  if (pair === 'editorial') {
    return {
      display: 'Georgia, "Times New Roman", serif',
      script: 'Georgia, "Times New Roman", serif',
      body: '"Helvetica Neue", Arial, sans-serif',
    };
  }
  if (pair === 'modern') {
    return {
      display: '"Helvetica Neue", Arial, sans-serif',
      script: 'Georgia, serif',
      body: '"Helvetica Neue", Arial, sans-serif',
    };
  }
  if (pair === 'script') {
    return {
      display: 'Georgia, "Palatino Linotype", serif',
      script: 'italic Georgia, "Palatino Linotype", serif',
      body: '"Helvetica Neue", Arial, sans-serif',
    };
  }
  return {
    display: 'Georgia, "Palatino Linotype", serif',
    script: 'italic Georgia, serif',
    body: 'Georgia, "Times New Roman", serif',
  };
}

function drawMotif(ctx: CanvasRenderingContext2D, tpl: SeatingTemplate, w: number, h: number) {
  const m = w * 0.048;
  const p = tpl.palette;
  ctx.save();

  if (tpl.motif === 'gold-frame') {
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = Math.max(2, w * 0.0022);
    ctx.strokeRect(m, m, w - m * 2, h - m * 2);
    ctx.lineWidth = Math.max(1, w * 0.001);
    ctx.strokeRect(m + w * 0.012, m + w * 0.012, w - (m + w * 0.012) * 2, h - (m + w * 0.012) * 2);
    // Corner diamonds
    const corners = [
      [m, m],
      [w - m, m],
      [m, h - m],
      [w - m, h - m],
    ];
    ctx.fillStyle = p.accent;
    const d = w * 0.008;
    for (const [cx, cy] of corners) {
      ctx.beginPath();
      ctx.moveTo(cx, cy - d);
      ctx.lineTo(cx + d, cy);
      ctx.lineTo(cx, cy + d);
      ctx.lineTo(cx - d, cy);
      ctx.closePath();
      ctx.fill();
    }
  } else if (tpl.motif === 'arch') {
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = Math.max(2, w * 0.0022);
    const r = (w - m * 2) / 2;
    ctx.beginPath();
    ctx.moveTo(m, h - m);
    ctx.lineTo(m, m + r * 0.42);
    ctx.quadraticCurveTo(m, m, w / 2, m);
    ctx.quadraticCurveTo(w - m, m, w - m, m + r * 0.42);
    ctx.lineTo(w - m, h - m);
    ctx.closePath();
    ctx.stroke();
  } else if (tpl.motif === 'art-deco') {
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = Math.max(2, w * 0.0024);
    ctx.strokeRect(m, m, w - m * 2, h - m * 2);
    const cLen = w * 0.055;
    const inset = w * 0.015;
    const corners = [
      [m + inset, m + inset, 1, 1],
      [w - m - inset, m + inset, -1, 1],
      [m + inset, h - m - inset, 1, -1],
      [w - m - inset, h - m - inset, -1, -1],
    ];
    for (const [x, y, sx, sy] of corners) {
      ctx.beginPath();
      ctx.moveTo(x, y + sy * cLen);
      ctx.lineTo(x, y);
      ctx.lineTo(x + sx * cLen, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + sx * 10, y + sy * (cLen * 0.65));
      ctx.lineTo(x + sx * 10, y + sy * 10);
      ctx.lineTo(x + sx * (cLen * 0.65), y + sy * 10);
      ctx.stroke();
    }
  } else if (tpl.motif === 'botanical' || tpl.motif === 'floral') {
    // Subtle outer hairline + decorative leaf sprigs in top corners
    ctx.strokeStyle = p.border;
    ctx.lineWidth = Math.max(1.5, w * 0.0014);
    ctx.strokeRect(m, m, w - m * 2, h - m * 2);

    const drawSprig = (ox: number, oy: number, flipX: number, flipY: number) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.scale(flipX, flipY);
      ctx.strokeStyle = p.accent;
      ctx.fillStyle = p.accent;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = Math.max(1.5, w * 0.0018);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(w * 0.06, w * 0.02, w * 0.13, w * 0.08);
      ctx.stroke();
      for (let i = 1; i <= 5; i++) {
        const t = i / 6;
        const lx = w * 0.13 * t;
        const ly = w * 0.075 * t * t + w * 0.015 * t;
        ctx.beginPath();
        ctx.ellipse(lx + w * 0.012, ly - w * 0.01, w * 0.015, w * 0.007, -0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(lx - w * 0.006, ly + w * 0.014, w * 0.014, w * 0.0065, 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };
    drawSprig(m + w * 0.01, m + w * 0.01, 1, 1);
    drawSprig(w - m - w * 0.01, m + w * 0.01, -1, 1);
    drawSprig(m + w * 0.01, h - m - w * 0.01, 1, -1);
    drawSprig(w - m - w * 0.01, h - m - w * 0.01, -1, -1);
  } else {
    // Minimal editorial thin border
    ctx.strokeStyle = p.border;
    ctx.lineWidth = Math.max(1.5, w * 0.0015);
    ctx.strokeRect(m, m, w - m * 2, h - m * 2);
  }

  ctx.restore();
}

export function renderSeatingPoster(
  canvas: HTMLCanvasElement,
  data: SeatingChartData,
  opts: { targetWidthPx?: number; watermark?: boolean } = {}
) {
  const tpl = TEMPLATES.find((t) => t.slug === data.templateSlug) || TEMPLATES[0];
  const sizeSpec = POSTER_SIZES[data.size] || POSTER_SIZES['18x24'];
  const aspect = sizeSpec.heightIn / sizeSpec.widthIn;
  const w = opts.targetWidthPx || 1200;
  const h = Math.round(w * aspect);

  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const p = tpl.palette;
  const fonts = getFontFamilies(tpl.fontPair);

  // Background
  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, w, h);

  // Decorative Frame / Motif
  drawMotif(ctx, tpl, w, h);

  // Header Block
  const topY = h * 0.11;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillStyle = p.accent;
  ctx.font = `600 ${Math.round(w * 0.016)}px ${fonts.body}`;
  ctx.fillText((data.weddingDate || '').toUpperCase(), w / 2, topY);

  ctx.fillStyle = p.primary;
  const headlineSize = Math.round(w * (tpl.fontPair === 'script' ? 0.056 : 0.048));
  ctx.font = `${tpl.fontPair === 'script' ? 'italic ' : ''}400 ${headlineSize}px ${fonts.display}`;
  ctx.fillText(data.headline || 'FIND YOUR SEAT', w / 2, topY + h * 0.045);

  ctx.fillStyle = p.muted;
  ctx.font = `500 ${Math.round(w * 0.02)}px ${fonts.body}`;
  ctx.fillText((data.coupleNames || '').toUpperCase(), w / 2, topY + h * 0.082);

  // Subtle Divider
  ctx.strokeStyle = p.accent;
  ctx.lineWidth = Math.max(1, w * 0.0012);
  ctx.beginPath();
  ctx.moveTo(w * 0.42, topY + h * 0.104);
  ctx.lineTo(w * 0.58, topY + h * 0.104);
  ctx.stroke();

  // Content Area
  const contentTop = topY + h * 0.135;
  const contentBottom = h * 0.91;
  const contentLeft = w * 0.095;
  const contentWidth = w - contentLeft * 2;
  const contentHeight = contentBottom - contentTop;

  const nonEmptyTables = data.tables.filter((t) => t.guests.some((g) => g.trim()));
  const scale = Math.max(0.85, Math.min(1.2, Number(data.fontScale) || 1));

  if (data.mode === 'tables') {
    const count = nonEmptyTables.length || 1;
    const cols = count <= 4 ? 2 : count <= 12 ? 3 : 4;
    const rows = Math.ceil(count / cols);
    const colW = contentWidth / cols;
    const rowH = contentHeight / rows;

    const maxGuestsInTable = Math.max(1, ...nonEmptyTables.map((t) => t.guests.length));
    const tableTitleSize = Math.round(Math.min(Math.round(w * 0.022), Math.max(12, Math.floor(rowH * 0.14))) * scale);
    const guestFontSize = Math.round(
      Math.min(
        Math.round(w * 0.0155),
        Math.max(10, Math.floor((rowH - tableTitleSize * 2.2) / (maxGuestsInTable + 0.6)))
      ) * scale
    );
    const lineGap = Math.min(guestFontSize * 1.45, (rowH - tableTitleSize * 2.0) / Math.max(1, maxGuestsInTable));

    nonEmptyTables.forEach((tbl, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cx = contentLeft + col * colW + colW / 2;
      const cy = contentTop + row * rowH;

      // Table Name
      ctx.fillStyle = p.primary;
      ctx.textAlign = 'center';
      ctx.font = `700 ${tableTitleSize}px ${fonts.display}`;
      ctx.fillText(tbl.name.toUpperCase(), cx, cy + tableTitleSize * 0.6);

      // Tiny accent underline
      ctx.strokeStyle = p.accent;
      ctx.lineWidth = Math.max(1, w * 0.001);
      ctx.beginPath();
      ctx.moveTo(cx - colW * 0.14, cy + tableTitleSize * 1.15);
      ctx.lineTo(cx + colW * 0.14, cy + tableTitleSize * 1.15);
      ctx.stroke();

      // Guests
      ctx.fillStyle = p.text;
      ctx.font = `400 ${guestFontSize}px ${fonts.body}`;
      tbl.guests.forEach((guest, gi) => {
        ctx.fillText(guest.trim(), cx, cy + tableTitleSize * 1.85 + gi * lineGap, colW * 0.9);
      });
    });
  } else {
    // Alphabetical A-Z Mode (sorted by last name)
    const entries: { guest: string; sortKey: string; letter: string; table: string }[] = [];
    for (const t of nonEmptyTables) {
      for (const g of t.guests) {
        const clean = g.trim();
        if (!clean) continue;
        const tokens = clean.split(/\s+/);
        const last = tokens[tokens.length - 1] || clean;
        const letter = (last[0] || '#').toUpperCase();
        entries.push({ guest: clean, sortKey: `${last.toLowerCase()} ${clean.toLowerCase()}`, letter, table: t.name });
      }
    }
    entries.sort((a, b) => a.sortKey.localeCompare(b.sortKey));

    // Build flat display items (letter headers + guest rows)
    type AlphaItem = { kind: 'letter'; text: string } | { kind: 'guest'; name: string; table: string };
    const items: AlphaItem[] = [];
    let currentLetter = '';
    for (const e of entries) {
      if (e.letter !== currentLetter) {
        currentLetter = e.letter;
        items.push({ kind: 'letter', text: currentLetter });
      }
      items.push({ kind: 'guest', name: e.guest, table: e.table });
    }

    const cols = entries.length <= 50 ? 2 : entries.length <= 130 ? 3 : 4;
    // Anti-orphan column distributor: never leave a standalone letter header at the bottom of a column
    const columns: AlphaItem[][] = Array.from({ length: cols }, () => []);
    const targetPerCol = Math.ceil(items.length / cols);
    let colIdx = 0;
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const isLastSlotInCol = columns[colIdx].length >= targetPerCol - 1;
      if (item.kind === 'letter' && isLastSlotInCol && colIdx < cols - 1) {
        colIdx++;
      } else if (columns[colIdx].length >= targetPerCol && colIdx < cols - 1) {
        colIdx++;
      }
      columns[colIdx].push(item);
    }

    const maxRows = Math.max(1, ...columns.map((c) => c.length));
    const colGap = w * 0.032;
    const colW = (contentWidth - colGap * (cols - 1)) / cols;
    const lineH = Math.min(w * 0.022 * scale, contentHeight / maxRows);
    const guestFontSize = Math.round(Math.max(9, Math.min(Math.round(w * 0.0135), Math.floor(lineH * 0.68))) * scale);
    const letterFontSize = Math.round(guestFontSize * 1.25);

    columns.forEach((colItems, col) => {
      const xLeft = contentLeft + col * (colW + colGap);
      const xRight = xLeft + colW;
      colItems.forEach((item, row) => {
        const y = contentTop + row * lineH + lineH * 0.5;
        if (item.kind === 'letter') {
          ctx.fillStyle = p.primary;
          ctx.textAlign = 'left';
          ctx.font = `700 ${letterFontSize}px ${fonts.display}`;
          ctx.fillText(item.text, xLeft, y);
          ctx.strokeStyle = p.border;
          ctx.lineWidth = Math.max(1, w * 0.0008);
          ctx.beginPath();
          ctx.moveTo(xLeft + letterFontSize * 1.1, y);
          ctx.lineTo(xRight, y);
          ctx.stroke();
        } else {
          ctx.fillStyle = p.text;
          ctx.textAlign = 'left';
          ctx.font = `400 ${guestFontSize}px ${fonts.body}`;
          ctx.fillText(item.name, xLeft, y, colW * 0.66);

          ctx.fillStyle = p.muted;
          ctx.textAlign = 'right';
          ctx.font = `600 ${Math.round(guestFontSize * 0.88)}px ${fonts.body}`;
          ctx.fillText(item.table, xRight, y, colW * 0.32);
        }
      });
    });
  }

  // Footer Note
  if (data.footerNote) {
    ctx.textAlign = 'center';
    ctx.fillStyle = p.muted;
    ctx.font = `500 ${Math.round(w * 0.0125)}px ${fonts.body}`;
    ctx.fillText(data.footerNote.toUpperCase(), w / 2, h * 0.935);
  }

  // Optional Free Draft Watermark
  if (opts.watermark) {
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(-Math.PI / 6);
    ctx.textAlign = 'center';
    ctx.fillStyle = tpl.slug === 'midnight-black-tie' ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.10)';
    ctx.font = `700 ${Math.round(w * 0.055)}px "Helvetica Neue", Arial, sans-serif`;
    ctx.fillText('FREE PREVIEW — EASYWEDDINGSEATING.COM', 0, -h * 0.14);
    ctx.fillText('UNLOCK 300 DPI PRINT PACK ($14.90)', 0, h * 0.06);
    ctx.fillText('FREE PREVIEW — EASYWEDDINGSEATING.COM', 0, h * 0.26);
    ctx.restore();
    // Subtle bottom viral attribution line on free draft PDFs (automatically removed in Pro 300 DPI PDF)
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = tpl.slug === 'midnight-black-tie' ? 'rgba(255,255,255,0.55)' : 'rgba(71,85,105,0.65)';
    ctx.font = `500 ${Math.max(10, Math.round(w * 0.011))}px "Helvetica Neue", Arial, sans-serif`;
    ctx.fillText('Created free with EasyWeddingSeating.com — Print-ready 300 DPI version removes this line', w / 2, h * 0.972);
    ctx.restore();
  }
}

export function renderTableNumberPreview(canvas: HTMLCanvasElement, data: SeatingChartData, tableIndex = 0) {
  const tpl = TEMPLATES.find((t) => t.slug === data.templateSlug) || TEMPLATES[0];
  const p = tpl.palette;
  const fonts = getFontFamilies(tpl.fontPair);
  const w = 1000;
  const h = 1400;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, w, h);
  drawMotif(ctx, tpl, w, h);

  const validTables = data.tables.filter((t) => t.name.trim());
  const safeIdx = validTables.length ? ((tableIndex % validTables.length) + validTables.length) % validTables.length : 0;
  const targetTable = validTables[safeIdx] || { name: 'Table 1' };
  const shortLabel = targetTable.name.replace(/^Table\s+/i, '');

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = p.accent;
  ctx.font = `600 30px ${fonts.body}`;
  ctx.fillText('TABLE', w / 2, h * 0.35);

  ctx.fillStyle = p.primary;
  ctx.font = `400 ${shortLabel.length <= 3 ? 220 : 96}px ${fonts.display}`;
  ctx.fillText(shortLabel, w / 2, h * 0.51, w * 0.76);

  ctx.strokeStyle = p.accent;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w * 0.38, h * 0.67);
  ctx.lineTo(w * 0.62, h * 0.67);
  ctx.stroke();

  ctx.fillStyle = p.muted;
  ctx.font = `500 24px ${fonts.body}`;
  ctx.fillText((data.coupleNames || '').toUpperCase(), w / 2, h * 0.75);
  ctx.font = `500 18px ${fonts.body}`;
  ctx.fillText((data.weddingDate || '').toUpperCase(), w / 2, h * 0.80, w * 0.78);
}

export function renderEscortCardsPreview(canvas: HTMLCanvasElement, data: SeatingChartData) {
  const tpl = TEMPLATES.find((t) => t.slug === data.templateSlug) || TEMPLATES[0];
  const p = tpl.palette;
  const fonts = getFontFamilies(tpl.fontPair);
  const w = 1100;
  const h = 1424;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, w, h);

  const sample: { name: string; table: string }[] = [];
  for (const t of data.tables) {
    for (const g of t.guests) {
      if (g.trim()) sample.push({ name: g.trim(), table: t.name });
      if (sample.length >= 8) break;
    }
    if (sample.length >= 8) break;
  }

  const cardW = 450;
  const cardH = 285;
  const startX = (w - cardW * 2 - 40) / 2;
  const startY = (h - cardH * 4 - 66) / 2;

  sample.forEach((g, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = startX + col * (cardW + 40);
    const y = startY + row * (cardH + 22);

    ctx.fillStyle = p.bg;
    ctx.fillRect(x, y, cardW, cardH);
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 14, y + 14, cardW - 28, cardH - 28);

    ctx.strokeStyle = '#CBD5E1';
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y, cardW, cardH);
    ctx.setLineDash([]);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = p.primary;
    ctx.font = `600 30px ${fonts.display}`;
    ctx.fillText(g.name, x + cardW / 2, y + cardH * 0.44, cardW - 60);

    ctx.fillStyle = p.accent;
    ctx.font = `600 18px ${fonts.body}`;
    ctx.fillText(g.table.toUpperCase(), x + cardW / 2, y + cardH * 0.68);
  });
}

export async function exportPosterPdf(data: SeatingChartData, isPro: boolean) {
  const { jsPDF } = await import('jspdf');
  const sizeSpec = POSTER_SIZES[data.size] || POSTER_SIZES['18x24'];
  const aspect = sizeSpec.heightIn / sizeSpec.widthIn;
  const canvas = document.createElement('canvas');
  // 72 DPI draft (~820px) vs 300 DPI print-ready, safely clamped <= 15.5M total pixels for iOS Safari compatibility
  const maxSafeWidth = Math.floor(Math.sqrt(15_500_000 / aspect));
  const targetWidthPx = isPro ? Math.min(3600, maxSafeWidth, Math.round(sizeSpec.widthIn * 150)) : 820;
  renderSeatingPoster(canvas, data, { targetWidthPx, watermark: !isPro });

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'in',
    format: [sizeSpec.widthIn, sizeSpec.heightIn],
    compress: true,
  });
  const imgData = canvas.toDataURL('image/jpeg', isPro ? 0.95 : 0.78);
  pdf.addImage(imgData, 'JPEG', 0, 0, sizeSpec.widthIn, sizeSpec.heightIn);
  const suffix = isPro ? `${data.size}-300dpi-print` : `${data.size}-free-preview`;
  pdf.save(`wedding-seating-chart-${suffix}.pdf`);
}

export async function exportTableNumberCardsPdf(data: SeatingChartData) {
  const { jsPDF } = await import('jspdf');
  const tpl = TEMPLATES.find((t) => t.slug === data.templateSlug) || TEMPLATES[0];
  const p = tpl.palette;
  const fonts = getFontFamilies(tpl.fontPair);

  // 5x7 inch Table Number Cards (1 per page)
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'in', format: [5, 7], compress: true });
  const canvas = document.createElement('canvas');
  const w = 1500;
  const h = 2100;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const tables = data.tables.filter((t) => t.name.trim());
  tables.forEach((tbl, idx) => {
    if (idx > 0) pdf.addPage([5, 7], 'portrait');
    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);
    drawMotif(ctx, tpl, w, h);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = p.accent;
    ctx.font = `600 42px ${fonts.body}`;
    ctx.fillText('TABLE', w / 2, h * 0.36);

    const shortLabel = tbl.name.replace(/^Table\s+/i, '');
    ctx.fillStyle = p.primary;
    ctx.font = `400 ${shortLabel.length <= 3 ? 320 : 140}px ${fonts.display}`;
    ctx.fillText(shortLabel, w / 2, h * 0.52, w * 0.78);

    ctx.fillStyle = p.muted;
    ctx.font = `500 34px ${fonts.body}`;
    ctx.fillText((data.coupleNames || '').toUpperCase(), w / 2, h * 0.78);

    const img = canvas.toDataURL('image/jpeg', 0.94);
    pdf.addImage(img, 'JPEG', 0, 0, 5, 7);
  });

  pdf.save('wedding-table-number-cards-5x7-300dpi.pdf');
}

export async function exportEscortCardsPdf(data: SeatingChartData) {
  const { jsPDF } = await import('jspdf');
  const tpl = TEMPLATES.find((t) => t.slug === data.templateSlug) || TEMPLATES[0];
  const p = tpl.palette;
  const fonts = getFontFamilies(tpl.fontPair);

  // 8 cut-ready 3.5 x 2.0 in escort cards per US Letter sheet
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'in', format: 'letter', compress: true });
  const allGuests: { name: string; table: string }[] = [];
  for (const t of data.tables) {
    for (const g of t.guests) {
      if (g.trim()) allGuests.push({ name: g.trim(), table: t.name });
    }
  }

  const canvas = document.createElement('canvas');
  const w = 1700;
  const h = 2200;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const perPage = 8;
  const totalPages = Math.max(1, Math.ceil(allGuests.length / perPage));
  for (let page = 0; page < totalPages; page++) {
    if (page > 0) pdf.addPage('letter', 'portrait');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    const slice = allGuests.slice(page * perPage, (page + 1) * perPage);
    const cardW = 700;
    const cardH = 440;
    const startX = (w - cardW * 2 - 60) / 2;
    const startY = (h - cardH * 4 - 90) / 2;

    slice.forEach((g, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = startX + col * (cardW + 60);
      const y = startY + row * (cardH + 30);

      ctx.fillStyle = p.bg;
      ctx.fillRect(x, y, cardW, cardH);
      ctx.strokeStyle = p.accent;
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 18, y + 18, cardW - 36, cardH - 36);

      // Cut guide
      ctx.strokeStyle = '#CBD5E1';
      ctx.setLineDash([8, 8]);
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, cardW, cardH);
      ctx.setLineDash([]);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = p.primary;
      ctx.font = `600 44px ${fonts.display}`;
      ctx.fillText(g.name, x + cardW / 2, y + cardH * 0.44, cardW - 80);

      ctx.fillStyle = p.accent;
      ctx.font = `600 28px ${fonts.body}`;
      ctx.fillText(g.table.toUpperCase(), x + cardW / 2, y + cardH * 0.68);
    });

    pdf.addImage(canvas.toDataURL('image/jpeg', 0.94), 'JPEG', 0, 0, 8.5, 11);
  }

  pdf.save('wedding-escort-place-cards-300dpi.pdf');
}
