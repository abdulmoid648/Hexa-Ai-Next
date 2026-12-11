import { clerkMiddleware } from "@clerk/nextjs/server";

// Next.js 16 uses "proxy" instead of "middleware"
export const proxy = clerkMiddleware();

export const config = {
  matcher: [
    // Clerk's Vercel proxy route for loading Clerk JS and authentication assets
    "/_clerk/:path*",
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
