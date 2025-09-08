import { getSession } from "@/utils/jwt";
import { NextResponse } from "next/server";

const protectedRoutes = ["/", "/dashboard", "/logout"];
const publicRoutes = ["/login", "/signup"];

export default async function Middleware(req) {
  const path = req.nextUrl.pathname;
  const isPublicRoute = publicRoutes.includes(path);
  const isProtectedRoute = protectedRoutes.includes(path);

  const session = await getSession(); // works after fix above

  if (isProtectedRoute && !session) {
    return NextResponse.redirect(new URL("/login", req.nextUrl));
  } else if (isPublicRoute && session) {
    return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
  }

  return NextResponse.next();
}

// import { getSession } from "@/utils/jwt";
// import { NextResponse } from "next/server";

// const protectedRoutes = ["/", "/dashboard", "/logout"];
// const publicRoutes = ["/login"];

// export default async function Middleware(req) {
//   const path = req.nextUrl.pathname;
//   const isPublicRoute = publicRoutes.includes(path);
//   const isProtectedRoute = protectedRoutes.includes(path);
//   const session = await getSession();

//   if (isProtectedRoute && !session) {
//     return NextResponse.redirect(new URL("/login", req.nextUrl));
//   } else if (isPublicRoute && session) {
//     return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
//   }

//   return NextResponse.next();
// }
