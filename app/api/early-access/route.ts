import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";

// Supabase service-role client (server-side only)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE! // ⚠️ never expose this to client
);

// Zod schema to validate payload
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

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
    }

    const data = parsed.data;

    // 1) Insert into Supabase (source of truth)
    const { error: insertErr } = await supabase.from("early_access").insert({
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

    if (insertErr) throw insertErr;

    // 2) Mirror into Notion (best effort)
    const notionOk = await sendToNotion(data);
    if (!notionOk) {
      console.warn("Notion sync failed — row still saved in Supabase");
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("Error in early-access route:", err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}

async function sendToNotion(payload: z.infer<typeof schema>) {
  try {
    const res = await fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.NOTION_TOKEN}`,
        "Notion-Version": "2022-06-28",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        parent: { database_id: process.env.NOTION_DATABASE_ID },
        properties: {
          Name: {
            title: [
              {
                type: "text",
                text: {
                  content:
                    `${payload.firstName ?? ""} ${payload.lastName ?? ""}`.trim() || payload.email,
                },
              },
            ],
          },
          Email: { email: payload.email },
          "First name": {
            rich_text: [{ type: "text", text: { content: payload.firstName ?? "" } }],
          },
          "Last name": {
            rich_text: [{ type: "text", text: { content: payload.lastName ?? "" } }],
          },
          "Job title": {
            rich_text: [{ type: "text", text: { content: payload.jobTitle ?? "" } }],
          },

          // Four discovery questions
          "Q1 – First number & source": {
            rich_text: [
              { type: "text", text: { content: payload.q1_portfolio_number ?? "" } },
            ],
          },
          "Q2 – Hardest part": {
            rich_text: [{ type: "text", text: { content: payload.q2_hardest_part ?? "" } }],
          },
          "Q3 – Capital at stake": {
            rich_text: [{ type: "text", text: { content: payload.q3_capital_scale ?? "" } }],
          },
          "Q4 – Walk-through?": {
            select: { name: payload.q4_walkthrough_open ? "Yes" : "No" },
          },

          // Marketing/Meta
          "UTM source": {
            rich_text: [{ type: "text", text: { content: payload.utm?.source ?? "" } }],
          },
          "UTM medium": {
            rich_text: [{ type: "text", text: { content: payload.utm?.medium ?? "" } }],
          },
          "UTM campaign": {
            rich_text: [{ type: "text", text: { content: payload.utm?.campaign ?? "" } }],
          },
          "Created at": { date: { start: new Date().toISOString() } },
        },
      }),
    });

    return res.ok;
  } catch (err) {
    console.error("Notion error:", err);
    return false;
  }
}
