import { Role } from "@/constants/type";
import { decodeToken } from "@/lib/utils";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const GUEST_PATH = ["/guest"];
const MANAGE_PATH = ["/manage"];
const PRIVATE_PATH = [...GUEST_PATH, ...MANAGE_PATH];
const PUBLIC_PATH = ["/login"];

export function middleware(request: NextRequest) {
  const pathName = request.nextUrl.pathname;
  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;
  const isAuth = Boolean(accessToken);

  if (PRIVATE_PATH.some((path) => pathName.startsWith(path)) && !refreshToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (PRIVATE_PATH.some((path) => pathName.startsWith(path)) && !isAuth) {
    return NextResponse.redirect(new URL("/logout", request.url));
  }

  if (refreshToken) {
    if (PUBLIC_PATH.some((path) => pathName.startsWith(path))) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    const role = decodeToken(refreshToken).role;
    if (
      (role === Role.Guest &&
        MANAGE_PATH.some((path) => pathName.startsWith(path))) ||
      (role !== Role.Guest &&
        GUEST_PATH.some((path) => pathName.startsWith(path)))
    ) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ["/manage/:path*", "/login"],
};
