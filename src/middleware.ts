import { NextRequest, NextResponse } from "next/server";

const PUBLIC_ROUTES = [
  "/auth/login",
  "/auth/register",
  "/auth/forgot-password",
  "/auth/2fa-setup",
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token = request.cookies.get("accessToken")?.value;

  const isPublicRoute =
      PUBLIC_ROUTES.some((route) =>
          pathname.startsWith(route)
      ) || pathname === "/";

  const isAuthPage = pathname.startsWith("/auth");

  // 🚫 Not logged in → block protected routes
  if (!token && !isPublicRoute) {
    return NextResponse.redirect(
        new URL("/auth/login", request.url)
    );
  }

  // 🚫 Logged in → block auth pages
  if (token && isAuthPage) {
    return NextResponse.redirect(
        new URL("/dashboard", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
