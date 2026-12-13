import { getSettingsMap, json, type Env } from './_auth';

const BOT_UA_RE =
  /bot|crawl|spider|slurp|curl|wget|python|httpx|axios|go-http|java\/|node-fetch|undici|headless|phantom|playwright|puppeteer|selenium|lighthouse|pingdom|uptime|checker|scraper/i;

function escHtml(s: string): string {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    const ua = context.request.headers.get('User-Agent') || '';
    const origin = context.request.headers.get('Origin') || context.request.headers.get('Referer') || '';
    if (!ua || BOT_UA_RE.test(ua) || !/^https:\/\/(www\.)?easyweddingseating\.com(\/|$)/i.test(origin)) {
      return json({ ok: false, error: 'Invalid request origin.' }, 403);
    }

    const body = (await context.request.json().catch(() => ({}))) as {
      email?: string;
      coupleNames?: string;
      guestCount?: number;
      tableCount?: number;
      templateSlug?: string;
      size?: string;
      editUrl?: string;
      shareUrl?: string;
    };

    const email = String(body.email || '').trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 160) {
      return json({ ok: false, error: 'Please enter a valid email address.' }, 400);
    }

    const coupleNames = String(body.coupleNames || 'Your Wedding').trim().slice(0, 80);
    const guestCount = Math.max(0, Math.min(999, Number(body.guestCount || 0)));
    const tableCount = Math.max(0, Math.min(200, Number(body.tableCount || 0)));
    const templateSlug = String(body.templateSlug || 'botanical-eucalyptus').trim().slice(0, 60);
    const size = String(body.size || '18x24').trim().slice(0, 20);
    const rawEditUrl = String(body.editUrl || 'https://easyweddingseating.com/editor/').trim();
    const rawShareUrl = String(body.shareUrl || 'https://easyweddingseating.com/editor/').trim();
    const safeEditUrl = rawEditUrl.startsWith('https://easyweddingseating.com/') ? rawEditUrl : 'https://easyweddingseating.com/editor/';
    const safeShareUrl = rawShareUrl.startsWith('https://easyweddingseating.com/') ? rawShareUrl : safeEditUrl;

    const settings = context.env.DB ? await getSettingsMap(context.env.DB) : {};
    const apiKey = (settings.resend_api_key_override || '').trim() || context.env.RESEND_API_KEY || '';
    if (!apiKey) {
      return json({ ok: false, error: 'Email backup is temporarily unavailable.' }, 503);
    }
    const from = (settings.resend_from || '').trim() || 'EasyWeddingSeating <hello@easyweddingseating.com>';
    const checkoutUrl = (settings.checkout_url || '').trim() || 'https://easyweddingseating.com/editor/';

    // Optional contextual printing affiliate from D1 (only included if enabled & configured)
    let printAffHtml = '';
    try {
      const affs = JSON.parse(settings.affiliates_json || '[]') as Array<{ slug?: string; name?: string; enabled?: boolean; url?: string; desc?: string }>;
      const activeAff = affs.find((a) => a && a.enabled && a.url && a.slug);
      if (activeAff) {
        const goUrl = `https://easyweddingseating.com/api/go?p=${encodeURIComponent(activeAff.slug!)}&from=email_backup`;
        printAffHtml = `<div style="margin-top:16px;padding:12px 14px;border:1px solid #e7e5e4;border-radius:10px;background:#fafaf9;">
          <p style="margin:0;font-size:12px;color:#57534e;"><strong>Recommended Print Partner:</strong> <a href="${goUrl}" style="color:#2F4538;font-weight:600;">${escHtml(activeAff.name || 'Print Your Foam Board')} →</a>${activeAff.desc ? ` — ${escHtml(activeAff.desc)}` : ''}</p>
        </div>`;
      }
    } catch {}

    // 1. Save opt-in lead & track funnel event in D1
    let alreadyPaid = false;
    if (context.env.DB) {
      try {
        await context.env.DB.prepare(
          `CREATE TABLE IF NOT EXISTS email_leads (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT NOT NULL,
            template_slug TEXT DEFAULT '',
            guest_count INTEGER DEFAULT 0,
            followup_scheduled INTEGER DEFAULT 0,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
          )`
        ).run();
        const existingOrder = await context.env.DB.prepare('SELECT id FROM orders WHERE LOWER(email) = ? LIMIT 1')
          .bind(email)
          .first<{ id: number }>();
        alreadyPaid = Boolean(existingOrder);
      } catch {}
    }

    // 2. Send Email #1 immediately (Backup Link + Print Checklist + Pro Upgrade)
    const immediateHtml = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#1c1917;background:#ffffff;border:1px solid #e7e5e4;border-radius:14px;">
      <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#2F4538;">EasyWeddingSeating Backup</p>
      <h2 style="margin:8px 0 6px;font-size:20px;color:#1c1917;">Your seating chart backup is saved ✓</h2>
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#57534e;">
        Here is your private link for <strong>${escHtml(coupleNames)}</strong> (${guestCount} guests · ${tableCount} tables · ${escHtml(size)}). Open it on your laptop or share the read-only proof with your fiancé, family, or planner.
      </p>
      <div style="margin:18px 0;">
        <a href="${escHtml(safeEditUrl)}" style="display:inline-block;background:#2F4538;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;padding:12px 20px;border-radius:10px;margin-right:8px;">Continue Editing Chart →</a>
        <a href="${escHtml(safeShareUrl)}" style="display:inline-block;background:#f5f5f4;color:#1c1917;text-decoration:none;font-size:13px;font-weight:600;padding:12px 16px;border-radius:10px;border:1px solid #d6d3d1;">Read-Only Proof Link</a>
      </div>
      <div style="margin-top:20px;padding:16px;background:#faf8f4;border:1px solid #e7e2d9;border-radius:10px;">
        <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#1c1917;">Quick Foam Board Printing Checklist (Staples / FedEx / Local Shop)</p>
        <ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.65;color:#44403c;">
          <li><strong>40–110 guests:</strong> Choose <strong>18×24"</strong> (or A2) on 3/16" matte foam board.</li>
          <li><strong>110–250 guests:</strong> Choose <strong>24×36"</strong> (or A1) so names stay readable from 4 feet away.</li>
          <li><strong>Avoid glare:</strong> Always select <em>matte</em> finish instead of glossy for reception lighting.</li>
        </ul>
      </div>
      ${printAffHtml}
      ${alreadyPaid ? '' : `<div style="margin-top:18px;padding-top:16px;border-top:1px solid #f5f5f4;">
        <p style="margin:0 0 10px;font-size:13px;color:#44403c;line-height:1.55;">
          Need the <strong>300 DPI watermark-free poster + matching 5×7" table number cards + cut-ready escort cards</strong>? Unlock unlimited RSVP re-downloads for a one-time <strong>$14.90</strong> (no subscription).
        </p>
        <a href="${escHtml(checkoutUrl)}" style="font-size:13px;font-weight:700;color:#2F4538;text-decoration:underline;">Unlock 300 DPI Wedding Print Pack ($14.90 One-Time) →</a>
      </div>`}
      <p style="margin:20px 0 0;font-size:11px;color:#a8a29e;">Your guest list lives only inside the encoded link above — we never store your guests on our servers. Reply to this email anytime if you need help.</p>
    </div>`;

    const r1 = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [email],
        subject: `Your Wedding Seating Chart Backup & Print Checklist (${coupleNames})`,
        html: immediateHtml,
      }),
    });
    const d1 = (await r1.json().catch(() => ({}))) as Record<string, any>;
    if (!r1.ok) {
      return json({ ok: false, error: d1.message || `Email service returned HTTP ${r1.status}` }, 502);
    }

    // 3. Schedule Email #2 (24 hours later via Resend native scheduled_at) if user has not purchased Pro yet
    let followupScheduled = false;
    if (!alreadyPaid) {
      try {
        const sendAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
        const followupHtml = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#1c1917;background:#ffffff;border:1px solid #e7e5e4;border-radius:14px;">
          <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#2F4538;">EasyWeddingSeating</p>
          <h2 style="margin:8px 0 6px;font-size:19px;color:#1c1917;">Last-minute RSVP change? Your seating chart is still ready</h2>
          <p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:#57534e;">
            Hi there — just a quick note that your <strong>${escHtml(coupleNames)}</strong> seating chart (${guestCount} guests) is one click away whenever you need to swap a table or send your final PDF to the print shop.
          </p>
          <div style="margin:16px 0;padding:14px 16px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;font-size:13px;color:#14532d;line-height:1.6;">
            <strong>Why couples skip $50 Etsy templates:</strong><br/>
            • Unlimited free re-downloads when Aunt Linda changes her plus-one the night before<br/>
            • Crisp 300 DPI Poster PDF + matching 5×7" Table Cards + Cut-Ready Escort Cards<br/>
            • <strong>$14.90 one-time</strong> · No subscription · 14-day money-back guarantee
          </div>
          <div style="margin:18px 0;">
            <a href="${escHtml(safeEditUrl)}" style="display:inline-block;background:#2F4538;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;padding:12px 20px;border-radius:10px;margin-right:8px;">Re-Open My Seating Chart →</a>
            <a href="${escHtml(checkoutUrl)}" style="display:inline-block;background:#ffffff;color:#2F4538;text-decoration:none;font-size:13px;font-weight:700;padding:12px 16px;border-radius:10px;border:1px solid #2F4538;">Unlock Print Pack ($14.90)</a>
          </div>
          <p style="margin:18px 0 0;font-size:11px;color:#a8a29e;">This is a one-time follow-up to the backup link you requested yesterday. We will not send recurring marketing emails.</p>
        </div>`;

        const r2 = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            from,
            to: [email],
            subject: `Quick reminder: your ${guestCount || ''}-guest seating chart is ready to print`.replace('your -guest', 'your'),
            html: followupHtml,
            scheduled_at: sendAt,
          }),
        });
        followupScheduled = r2.ok;
      } catch {}
    }

    if (context.env.DB) {
      try {
        await context.env.DB.prepare(
          'INSERT INTO email_leads (email, template_slug, guest_count, followup_scheduled) VALUES (?, ?, ?, ?)'
        )
          .bind(email, templateSlug, guestCount, followupScheduled ? 1 : 0)
          .run();
        const country = context.request.headers.get('CF-IPCountry') || '';
        await context.env.DB.prepare(
          'INSERT INTO events (type, path, template, referrer, country) VALUES (?, ?, ?, ?, ?)'
        )
          .bind('email_backup_sent', '/editor/', templateSlug, '', country)
          .run();
      } catch {}
    }

    return json({ ok: true, id: d1.id || '', followupScheduled });
  } catch (e: any) {
    return json({ ok: false, error: e?.message || 'Failed to send backup email.' }, 500);
  }
};
