// src/proxy.js - Simplified version without RouteManagement
import { NextResponse } from "next/server";
import connectDB from "./app/api/util/connectDB";
import AuthKey from "@/app/api/util/api_auth/auth_key_model";
import jwt from "jsonwebtoken";
import ModelUser from "@/app/api/user/model";
import LocalKey from "@/app/api/util/local_key";

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  // ============ HANDLE API ROUTES ============
  if (pathname.startsWith("/api/")) {
    return handleApiRoutes(request, pathname);
  }

  // ============ HANDLE FRONTEND ROUTES ============
  return handleFrontendRoutes(request, pathname);
}

// ==================== FRONTEND ROUTE HANDLER ====================
async function handleFrontendRoutes(request, pathname) {
  // ============ IMPORTANT: Allow Next.js internal files ============
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/__nextjs") ||
    pathname.includes(".") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt"
  ) {
    return NextResponse.next();
  }

  // Define valid routes (without permission checking)
  const validRoutes = [
    "/",
    "/auth",
    "/dashboard",
    "/dashboard/summary",
    "/dashboard/profile",
  ];
  const isValidRoute = validRoutes.some(
    (route) => pathname === route || pathname.startsWith(route + "/"),
  );

  const token = request.cookies.get("auth_token")?.value;
  const isLoggedIn = !!token;

  // If route is not valid, redirect to /auth
  if (!isValidRoute && !pathname.startsWith("/api")) {
    return NextResponse.redirect(new URL("/auth", request.url));
  }

  // Auth logic without permission checking
  if (isLoggedIn) {
    // Allow all dashboard routes
    if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
      return NextResponse.next();
    }

    if (pathname.startsWith("/api")) {
      return NextResponse.next();
    }

    return NextResponse.next();
  } else {
    // Allow auth routes
    if (pathname === "/" || pathname === "/auth") {
      return NextResponse.next();
    }

    if (pathname.startsWith("/api")) {
      return NextResponse.next();
    }

    // Redirect everything else to /auth
    return NextResponse.redirect(new URL("/auth", request.url));
  }
}

// ==================== API ROUTE HANDLER ====================
async function handleApiRoutes(request, pathname) {
  try {
    // 1. Connect to DB
    await connectDB();

    // 2. API Auth Check
    const authCheckResult = await AuthAPICheck(request);
    if (!authCheckResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: authCheckResult.message,
        },
        { status: authCheckResult.status },
      );
    }

    // 3. JWT Check for admin API routes
    const isRestrictJWTRoute = pathname.startsWith("/api/admin");
    if (isRestrictJWTRoute) {
      const authJWT = await AuthJWT(pathname, request);
      if (!authJWT.success) {
        return NextResponse.json(
          {
            success: false,
            message: authJWT.message,
          },
          { status: authJWT.status },
        );
      }

      // Continue with modified headers from JWT
      return NextResponse.next({
        request: { headers: authJWT.headers },
      });
    }

    // Go to route
    return NextResponse.next();
  } catch (error) {
    console.error("API Route Error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

// ==================== HELPER FUNCTIONS ====================
async function AuthAPICheck(request) {
  try {
    const envApiKey = process.env.API_AUTH_KEY;

    if (!envApiKey) {
      return {
        success: false,
        message: "អ្នកមិនមានសិទ្ធចូល API",
        status: 500,
      };
    }

    const key = await AuthKey.findOne({
      api_auth_key: envApiKey,
    });

    if (!key) {
      return {
        success: false,
        message: "អ្នកមិនមានសិទ្ធចូល API",
        status: 401,
      };
    }

    return {
      success: true,
      message: "មានសិទ្ធចូល API",
      status: 200,
      data: key,
    };
  } catch (error) {
    console.error("API Auth Error:", error);
    return {
      success: false,
      message: "អ្នកមិនមានសិទ្ធចូល API",
      status: 500,
    };
  }
}

async function AuthJWT(pathname, request) {
  try {
    let token =
      request.headers.get("x-access-token") ||
      request.headers.get("authorization");

    if (!token) {
      return {
        success: false,
        message: "អ្នកមិនមានសិទ្ធប្រើប្រាស់ API!",
        status: 401,
      };
    }

    if (token.startsWith("Bearer ")) {
      token = token.slice(7).trim();
    }

    // Verify the token
    const decoded = jwt.verify(token, LocalKey.JWT_HARDCODED_SECRET);

    // Find user using the decoded userId
    const user = await ModelUser.findById(decoded.userId);
    if (!user) {
      return {
        success: false,
        message: "មិនមានគណនីក្នុងប្រព័ន្ធ!",
        status: 401,
      };
    }

    // Set headers
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-user-id", decoded.userId);
    requestHeaders.set("x-user-email", decoded.email);
    requestHeaders.set("x-user-data", JSON.stringify(decoded));
    requestHeaders.set("x-user-bitrix", JSON.stringify(user));

    return {
      success: true,
      headers: requestHeaders,
      user: decoded,
      status: 200,
    };
  } catch (err) {
    console.error("JWT Auth Error:", err.message);
    return {
      success: false,
      message: "អ្នកមិនមានសិទ្ធប្រើប្រាស់ API!",
      status: 401,
    };
  }
}

// ==================== CONFIGURATION ====================
export const config = {
  matcher: [
    "/api/:path*", // All API routes
    "/((?!_next/static|_next/image|favicon.ico).*)", // Better matcher
  ],
};
