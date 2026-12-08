import { NextResponse, type NextRequest } from "next/server";
import { parseAdminSegment } from "@/config/admin-route";
import { getSessionUser } from "@/lib/supabase/middleware";

/**
 * Admin URL handling. Public URL: /<ADMIN_ROUTE_SEGMENT>/...  ->  internal route: /cms/...
 * - The internal /cms path is never reachable directly (404).
 * - If ADMIN_ROUTE_SEGMENT is missing/invalid the dashboard is simply disabled.
 * - Here we only require a signed-in user. Authorization (admin allowlist) is enforced again on the
 *   server in every layout, page and action via requireAdmin(), plus database RLS.
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/cms" || pathname.startsWith("/cms/")) return new NextResponse("Not found", { status: 404 });

  const seg = parseAdminSegment(process.env.ADMIN_ROUTE_SEGMENT);
  if (!seg || !(pathname === `/${seg}` || pathname.startsWith(`/${seg}/`))) return NextResponse.next();

  const rest = pathname.slice(seg.length + 1) || "/";
  const target = request.nextUrl.clone();
  target.pathname = rest === "/" ? "/cms" : `/cms${rest}`;
  const response = NextResponse.rewrite(target);
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "no-store");

  const user = await getSessionUser(request, response);
  if (!user && rest !== "/login") return NextResponse.redirect(new URL(`/${seg}/login`, request.url));
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|assets/|.*\\.(?:svg|png|jpg|jpeg|webp|ico|txt|xml)$).*)"],
};
