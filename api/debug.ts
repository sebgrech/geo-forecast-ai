import type { VercelRequest, VercelResponse } from '@vercel/node';
import 'dotenv/config';

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.status(200).json({
    SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    SERVICE_ROLE: process.env.SUPABASE_SERVICE_ROLE?.slice(0, 8),
    NOTION: process.env.NOTION_DATABASE_ID,
  });
}
