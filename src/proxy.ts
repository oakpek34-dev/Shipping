import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Fast signed-out redirect. Real authorization happens in requireCtx() next to the data. */
export function proxy(request: NextRequest) {
  if (!request.cookies.has("sp_session")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  matcher: ["/orders/:path*", "/shipments/:path*", "/stores/:path*", "/carriers/:path*", "/settings/:path*", "/labels/:path*"],
};
