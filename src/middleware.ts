import { NextResponse, type NextRequest } from "next/server";

/** Returning visitors who land on "/" go straight to the mode they used last. "/?choose=1" always shows the gateway. */
export function middleware(req: NextRequest) {
  const mode = req.cookies.get("da_mode")?.value;
  if (req.nextUrl.pathname === "/" && !req.nextUrl.searchParams.has("choose") && (mode === "studio" || mode === "academy")) {
    const url = req.nextUrl.clone();
    url.pathname = `/${mode}`;
    return NextResponse.redirect(url, 307);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/"] };
