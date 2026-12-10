import { type NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  if (request.nextUrl.hostname === "sica.eightbits.us" && ["/", "/terms", "/privacy"].includes(request.nextUrl.pathname)) {
    const destination = request.nextUrl.clone();
    destination.pathname = request.nextUrl.pathname === "/" ? "/sica" : `/sica${request.nextUrl.pathname}`;
    return NextResponse.rewrite(destination);
  }

  if (request.nextUrl.hostname === "eightbits.us") {
    const destination = request.nextUrl.clone();
    destination.hostname = "www.eightbits.us";

    return NextResponse.redirect(destination, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
