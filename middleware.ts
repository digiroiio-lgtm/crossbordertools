import { NextResponse, type NextRequest } from "next/server";

/** Password-protects /admin with HTTP Basic Auth (any username, password = ADMIN_PASSWORD). */
export function middleware(req: NextRequest) {
  const pass = process.env.ADMIN_PASSWORD;
  const header = req.headers.get("authorization") ?? "";
  if (pass && header.startsWith("Basic ")) {
    const decoded = atob(header.slice(6));
    if (decoded.slice(decoded.indexOf(":") + 1) === pass) return NextResponse.next();
  }
  return new NextResponse("Authentication required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="YourGrowthTools admin"', "X-Robots-Tag": "noindex, nofollow" },
  });
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
