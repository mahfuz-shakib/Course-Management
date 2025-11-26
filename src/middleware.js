import { NextResponse } from "next/server"
import { getToken } from "next-auth/jwt"

export async function middleware(request) {
  const token = await getToken({ req: request })
  const isAuthPage = request.nextUrl.pathname.startsWith("/login")
  
  // Protect routes that require authentication
  if (request.nextUrl.pathname.startsWith("/add-course") || 
      request.nextUrl.pathname.startsWith("/manage-courses")) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url))
    }
  }
  
  // Redirect authenticated users away from login page
  if (isAuthPage && token) {
    return NextResponse.redirect(new URL("/", request.url))
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: ["/add-course/:path*", "/manage-courses/:path*", "/login"]
}

