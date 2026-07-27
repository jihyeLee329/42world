// middleware.ts (프로젝트 루트, app과 같은 레벨)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const username = request.cookies.get("username")?.value;
  const { pathname } = request.nextUrl;

  // 로그인 안 되어 있는데 /login이 아닌 페이지 접근 → /login으로
  if (!username && pathname !== "/login") {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 이미 로그인했는데 /login 접근 → '/'로
  if (username && pathname === "/login") {
    return NextResponse.redirect(new URL("/", request.url));
  }
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|css|js)$).*)",
  ],
};
