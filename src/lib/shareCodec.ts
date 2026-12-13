import type { SeatingChartData, LayoutMode, PosterSizeKey } from './seatingRenderer';

interface CompactSharePayload {
  v: 1;
  t: string; // templateSlug
  s: PosterSizeKey; // size
  m: LayoutMode; // mode
  h: string; // headline
  c: string; // coupleNames
  d: string; // dateVenue
  f: string; // footerNote
  g: [string, string[]][]; // [tableName, guests[]]
}

function toBase64Url(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(str: string): Uint8Array {
  const pad = str.length % 4 === 0 ? '' : '='.repeat(4 - (str.length % 4));
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/') + pad;
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export function encodeChartState(data: SeatingChartData): string {
  const compact: CompactSharePayload = {
    v: 1,
    t: data.templateSlug,
    s: data.size,
    m: data.mode,
    h: data.headline,
    c: data.coupleNames,
    d: data.dateVenue,
    f: data.footerNote,
    g: data.tables.map((tb) => [tb.name, tb.guests.filter((x) => x.trim())]),
  };
  const json = JSON.stringify(compact);
  const bytes = new TextEncoder().encode(json);
  return toBase64Url(bytes);
}

export function decodeChartState(encoded: string): SeatingChartData | null {
  try {
    if (!encoded || encoded.length > 60000) return null;
    const bytes = fromBase64Url(encoded.trim());
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as CompactSharePayload;
    if (!parsed || parsed.v !== 1 || !Array.isArray(parsed.g)) return null;
    return {
      templateSlug: String(parsed.t || 'botanical-eucalyptus'),
      size: (parsed.s || '18x24') as PosterSizeKey,
      mode: parsed.m === 'alphabetical' ? 'alphabetical' : 'tables',
      headline: String(parsed.h || 'Find Your Seat'),
      coupleNames: String(parsed.c || 'Clara & Benjamin'),
      dateVenue: String(parsed.d || ''),
      footerNote: String(parsed.f || ''),
      tables: parsed.g.map(([name, guests], idx) => ({
        id: `t_${idx + 1}`,
        name: String(name || `Table ${idx + 1}`),
        guests: Array.isArray(guests) ? guests.map((g) => String(g)) : [],
      })),
    };
  } catch {
    return null;
  }
}

export function extractChartHash(hashStr: string): string {
  const m = String(hashStr || '').match(/(?:^#|&)c=([A-Za-z0-9_-]+)/);
  return m ? m[1] : '';
}
