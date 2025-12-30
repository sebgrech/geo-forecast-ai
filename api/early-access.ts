import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import 'dotenv/config';


// ✅ Supabase service-role client (server-side only)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
  process.env.SUPABASE_SERVICE_ROLE ?? ''
);

// ✅ Zod schema for validation
const schema = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  email: z.string().email(),
  jobTitle: z.string().optional(),

  q1_portfolio_number: z.string().optional(),
  q2_hardest_part: z.string().optional(),
  q3_capital_scale: z.string().optional(),
  q4_walkthrough_open: z.boolean().optional(),

  utm: z
    .object({
      source: z.string().optional(),
      medium: z.string().optional(),
      campaign: z.string().optional(),
    })
    .optional(),

  meta: z
    .object({
      referrer: z.string().optional(),
      path: z.string().optional(),
      userAgent: z.string().optional(),
      ip: z.string().optional(),
    })
    .optional(),
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // 🔍 Debug: check if env vars are actually present
  console.log("SUPABASE_URL:", process.env.NEXT_PUBLIC_SUPABASE_URL);
  console.log("SUPABASE_SERVICE_ROLE (starts with):", process.env.SUPABASE_SERVICE_ROLE?.slice(0, 6));
  console.log("NOTION_DB:", process.env.NOTION_DATABASE_ID);

  try {
    // ✅ Ensure body is parsed correctly
    const body =
      typeof req.body === 'string' ? JSON.parse(req.body) : req.body ?? {};

    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      console.error('Validation error:', parsed.error.flatten());
      return res.status(400).json({ ok: false, error: 'Invalid payload' });
    }

    const data = parsed.data;

    // ✅ Insert into Supabase (source of truth)
    const { error: insertErr } = await supabase.from('early_access').insert({
      first_name: data.firstName ?? null,
      last_name: data.lastName ?? null,
      email: data.email,
      job_title: data.jobTitle ?? null,

      q1_portfolio_number: data.q1_portfolio_number ?? null,
      q2_hardest_part: data.q2_hardest_part ?? null,
      q3_capital_scale: data.q3_capital_scale ?? null,
      q4_walkthrough_open: data.q4_walkthrough_open ?? null,

      utm_source: data.utm?.source ?? null,
      utm_medium: data.utm?.medium ?? null,
      utm_campaign: data.utm?.campaign ?? null,
      referrer: data.meta?.referrer ?? null,
      path: data.meta?.path ?? null,
      user_agent: data.meta?.userAgent ?? null,
      ip: data.meta?.ip ?? null,
    });

    if (insertErr) {
      console.error('Supabase insert error:', insertErr);
      throw insertErr;
    }

    // ✅ Mirror to Notion (best effort)
    const notionOk = await sendToNotion(data);
    if (!notionOk) {
      console.warn('Notion sync failed — row still saved in Supabase');
    }

    return res.status(200).json({ ok: true });
  } catch (err: any) {
    console.error('Handler error:', err.message || err);
    return res.status(500).json({ ok: false, error: 'Server error' });
  }
}

// ✅ Helper: push record into Notion
async function sendToNotion(payload: z.infer<typeof schema>) {
  try {
    const res = await fetch('https://api.notion.com/v1/pages', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.NOTION_TOKEN}`,
        'Notion-Version': '2022-06-28',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        parent: { database_id: process.env.NOTION_DATABASE_ID },
        properties: {
          Name: {
            title: [
              {
                type: 'text',
                text: {
                  content:
                    `${payload.firstName ?? ''} ${payload.lastName ?? ''}`.trim() ||
                    payload.email,
                },
              },
            ],
          },
          Email: { email: payload.email },
          'First name': {
            rich_text: [{ type: 'text', text: { content: payload.firstName ?? '' } }],
          },
          'Last name': {
            rich_text: [{ type: 'text', text: { content: payload.lastName ?? '' } }],
          },
          'Job title': {
            rich_text: [{ type: 'text', text: { content: payload.jobTitle ?? '' } }],
          },
          'Q1 – First number & source': {
            rich_text: [
              { type: 'text', text: { content: payload.q1_portfolio_number ?? '' } },
            ],
          },
          'Q2 – Hardest part': {
            rich_text: [{ type: 'text', text: { content: payload.q2_hardest_part ?? '' } }],
          },
          'Q3 – Capital at stake': {
            rich_text: [{ type: 'text', text: { content: payload.q3_capital_scale ?? '' } }],
          },
          'Q4 – Walk-through?': {
            select: { name: payload.q4_walkthrough_open ? 'Yes' : 'No' },
          },
          'UTM source': {
            rich_text: [{ type: 'text', text: { content: payload.utm?.source ?? '' } }],
          },
          'UTM medium': {
            rich_text: [{ type: 'text', text: { content: payload.utm?.medium ?? '' } }],
          },
          'UTM campaign': {
            rich_text: [{ type: 'text', text: { content: payload.utm?.campaign ?? '' } }],
          },
          'Created at': { date: { start: new Date().toISOString() } },
        },
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error('Notion error response:', text);
    }

    return res.ok;
  } catch (err) {
    console.error('Notion fetch error:', err);
    return false;
  }
}
