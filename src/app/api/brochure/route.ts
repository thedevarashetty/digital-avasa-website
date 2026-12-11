import { readFile } from "fs/promises";
import path from "path";
import { verifyToken } from "@/lib/token";

/**
 * GET /api/brochure?t=TOKEN — the programme guide PDF, for leads only.
 * The PDF lives outside /public, so it has no public URL; a valid token
 * (issued by /api/curriculum after the unlock form) is required.
 */
export async function GET(req: Request) {
  const t = new URL(req.url).searchParams.get("t");
  if (!verifyToken(t)) {
    return new Response("This link has expired. Unlock the curriculum again at /academy/digital-marketing/curriculum to download the guide.", {
      status: 403,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
  const file = await readFile(path.join(process.cwd(), "private", "Digital-Avasa-Academy-Course-Plans-2026.pdf"));
  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="Digital-Avasa-Academy-Course-Plans-2026.pdf"',
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
