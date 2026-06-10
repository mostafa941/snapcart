import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(req:NextRequest) {
    const {pathname} = req.nextUrl

    const publicRoutes = ["/login" , "/register", "/api/auth","/favicon.ico" , "/_next"]
    if (publicRoutes.some((path) => pathname.startsWith(path) )) {
        return NextResponse.next()
    }

    const token = await getToken({req , secret:process.env.AUTH_SECRET})
    
    if (!token) {
        const loginUrl = new URL("/login",req.url)
        loginUrl.searchParams.set("callbackUrl" , req.url)
        return NextResponse.redirect(loginUrl)
    }


    const role = token.role
    if (pathname.startsWith("/user") && role !== "user" ) {
      return NextResponse.redirect(new URL("/unauthorized",req.url))
    }
    if (pathname.startsWith("/admin") && role !== "admin" ) {
      return NextResponse.redirect(new URL("/unauthorized",req.url))
    }
    if (pathname.startsWith("/delivery") && role !== "deliveryBoy" ) {
      return NextResponse.redirect(new URL("/unauthorized",req.url))
    }


  return NextResponse.next()

}

export const config = {
  matcher: '/((?!api|_next/static|_next/image|favicon.ico).*)',
}
// req --- middleware --- server

//  login register api auth  
// home




// import { getToken } from "next-auth/jwt";
// import { NextRequest, NextResponse } from "next/server";

// export async function proxy(req: NextRequest) {
//   const { pathname } = req.nextUrl;
//   const publicRoutes = ["/api/auth", "/favicon.ico", "/_next"];
//   if (publicRoutes.some((path) => pathname.startsWith(path))) {
//     return NextResponse.next();
//   }
//   const token = await getToken({ req, secret: process.env.AUTH_SECRET });
//   const isLoggedIn = !!token; 

//   const authRoutes = ["/login", "/register"];
  
//   if (authRoutes.includes(pathname)) {
//     if (isLoggedIn) {
//       return NextResponse.redirect(new URL("/", req.url));
//     }
//     return NextResponse.next();
//   }

//   if (!isLoggedIn) {
//     const loginUrl = new URL("/login", req.url);
//     loginUrl.searchParams.set("callbackUrl", req.url);
//     return NextResponse.redirect(loginUrl);
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: '/((?!api|_next/static|_next/image|favicon.ico).*)',
// };