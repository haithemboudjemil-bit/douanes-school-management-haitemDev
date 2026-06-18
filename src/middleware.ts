import { type NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";

// Define which paths require authentication
<<<<<<< HEAD
const protectedPaths = ["/system-setup", "/dashboard"];
=======
const protectedPaths = ["/system-setup"];
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b

// Define which paths should redirect if already authenticated
const authPaths = ["/login"];

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Get token from cookies
  const token = request.cookies.get("auth-token")?.value;
  const isAuthenticated = token && (await verifyToken(token));

  // Redirect authenticated users away from auth pages
  if (isAuthenticated && authPaths.some((p) => path.startsWith(p))) {
    return NextResponse.redirect(new URL("/system-setup", request.url));
  }

  // Redirect unauthenticated users away from protected pages
  if (!isAuthenticated && protectedPaths.some((p) => path.startsWith(p))) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

<<<<<<< HEAD
// export const config = {
//   matcher: [...protectedPaths, ...authPaths],
// };
=======
export const config = {
  matcher: [...protectedPaths, ...authPaths],
};
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
