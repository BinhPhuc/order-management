import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PRIVATE_PATHS = ["/manage"];
const PUBLIC_PATHS = ["/login"];

export function middleware(request: NextRequest) {
  const pathName = request.nextUrl.pathname;
  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;
  const isAuth = Boolean(accessToken);

  if (PRIVATE_PATHS.some((path) => pathName.startsWith(path)) && !refreshToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (PRIVATE_PATHS.some((path) => pathName.startsWith(path)) && !isAuth) {
    return NextResponse.redirect(new URL("/logout", request.url));
  }

  if (PUBLIC_PATHS.some((path) => pathName.startsWith(path)) && isAuth) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ["/manage/:path*", "/login"],
};
