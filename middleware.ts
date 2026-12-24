import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);

// Every section under app/(app). Anything not listed is public, so unknown
// URLs reach the 404 page instead of bouncing to /login.
const PROTECTED = [
  "/ai-eval",
  "/clients",
  "/dashboard",
  "/expenses",
  "/invoices",
  "/profile",
  "/settings",
  "/upgrade",
];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isProtected = PROTECTED.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
  const isAuthPage = pathname === "/login" || pathname === "/signup";
  if (!isProtected && !isAuthPage) return NextResponse.next();

  const token = req.cookies.get("token")?.value;
  let isAuthenticated = false;
  if (token) {
    try {
      await jwtVerify(token, JWT_SECRET);
      isAuthenticated = true;
    } catch {
      // Expired or tampered token: treated as signed out below.
    }
  }

  if (isProtected && !isAuthenticated) {
    const res = NextResponse.redirect(new URL("/login", req.url));
    if (token) res.cookies.set("token", "", { maxAge: 0, path: "/" });
    return res;
  }

  if (isAuthPage && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api|.*\\..*).*)"],
};
