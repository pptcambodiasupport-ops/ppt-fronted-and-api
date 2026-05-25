module.exports = [
"[externals]/next/dist/build/adapter/setup-node-env.external.js [external] (next/dist/build/adapter/setup-node-env.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/build/adapter/setup-node-env.external.js", () => require("next/dist/build/adapter/setup-node-env.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/lib/incremental-cache/tags-manifest.external.js [external] (next/dist/server/lib/incremental-cache/tags-manifest.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/lib/incremental-cache/tags-manifest.external.js", () => require("next/dist/server/lib/incremental-cache/tags-manifest.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/node:async_hooks [external] (node:async_hooks, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/next/dist/server/lib/incremental-cache/memory-cache.external.js [external] (next/dist/server/lib/incremental-cache/memory-cache.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/lib/incremental-cache/memory-cache.external.js", () => require("next/dist/server/lib/incremental-cache/memory-cache.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/lib/incremental-cache/shared-cache-controls.external.js [external] (next/dist/server/lib/incremental-cache/shared-cache-controls.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/lib/incremental-cache/shared-cache-controls.external.js", () => require("next/dist/server/lib/incremental-cache/shared-cache-controls.external.js"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/api/util/connectDB.js [middleware] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$mongoose$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs, [project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/mongoose)");
;
const uri = `mongodb+srv://${process.env.MONGO_USER}:${process.env.MONGO_PASS}@cluster0.klxwy18.mongodb.net/mef_attendance?retryWrites=true&w=majority`;
// Global cache for serverless environments
let cached = /*TURBOPACK member replacement*/ __turbopack_context__.g.mongoose;
if (!cached) {
    cached = /*TURBOPACK member replacement*/ __turbopack_context__.g.mongoose = {
        conn: null,
        promise: null
    };
}
const connectDB = async ()=>{
    // Return cached connection if it exists
    if (cached.conn) {
        console.log("✅ Using cached MongoDB connection");
        return cached.conn;
    }
    // If no cached promise, create a new connection
    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
            serverSelectionTimeoutMS: 10000,
            socketTimeoutMS: 45000,
            connectTimeoutMS: 10000,
            maxPoolSize: 10,
            family: 4
        };
        console.log("🔄 Creating new MongoDB connection...");
        cached.promise = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$mongoose$29$__["default"].connect(uri, opts).then((mongoose)=>{
            console.log("✅ Connected to MongoDB Atlas successfully!");
            return mongoose;
        }).catch((err)=>{
            console.error("❌ Failed to connect to MongoDB Atlas:", err.message);
            cached.promise = null;
            throw err;
        });
    }
    try {
        cached.conn = await cached.promise;
    } catch (e) {
        cached.promise = null;
        throw e;
    }
    return cached.conn;
};
const __TURBOPACK__default__export__ = connectDB;
}),
"[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/api/util/api_auth/auth_key_model.js [middleware] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const mongoose = __turbopack_context__.r("[externals]/mongoose [external] (mongoose, cjs, [project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/mongoose)");
const userSchema = new mongoose.Schema({
    api_auth_key: String
});
const __TURBOPACK__default__export__ = mongoose.models.AuthKey || mongoose.model("AuthKey", userSchema);
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/api/user/model.js [middleware] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const mongoose = __turbopack_context__.r("[externals]/mongoose [external] (mongoose, cjs, [project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/mongoose)");
const userSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true
    },
    contact: {
        type: String,
        required: false
    },
    email: {
        type: String,
        required: true
    },
    organization: {
        type: String,
        required: true
    },
    job_title: {
        type: String,
        required: false
    },
    password: {
        type: String,
        required: true
    },
    is_first_login: {
        type: Boolean,
        default: true
    },
    is_super_admin: {
        type: Boolean,
        default: false
    },
    api_level: {
        // ''
        type: String,
        required: true
    },
    bitrix_id: {
        type: String,
        required: false
    },
    office_location_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "OfficeLocation",
        required: true
    },
    // >>>>>> Defualt <<<<< //
    note: String,
    status: {
        type: Boolean,
        default: true
    },
    deleted: {
        type: Boolean,
        default: false
    },
    created_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: false
    },
    updated_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: false
    }
}, {
    timestamps: {
        createdAt: "created_date",
        updatedAt: "updated_date"
    }
});
const __TURBOPACK__default__export__ = mongoose.models.User || mongoose.model("User", userSchema);
}),
"[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/api/util/local_key.js [middleware] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
class LocalKey {
    static JWT_HARDCODED_SECRET = "mefReminder2026-AccessTokenSecretJWT";
}
const __TURBOPACK__default__export__ = LocalKey;
}),
"[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/proxy.js [middleware] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "config",
    ()=>config,
    "proxy",
    ()=>proxy
]);
// src/proxy.js - Simplified version without RouteManagement
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/server.js [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f$api$2f$util$2f$connectDB$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/api/util/connectDB.js [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f$api$2f$util$2f$api_auth$2f$auth_key_model$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/api/util/api_auth/auth_key_model.js [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/jsonwebtoken/index.js [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f$api$2f$user$2f$model$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/api/user/model.js [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f$api$2f$util$2f$local_key$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/api/util/local_key.js [middleware] (ecmascript)");
;
;
;
;
;
;
async function proxy(request) {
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
    if (pathname.startsWith("/_next") || pathname.startsWith("/__nextjs") || pathname.includes(".") || pathname === "/favicon.ico" || pathname === "/robots.txt") {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].next();
    }
    // Define valid routes (without permission checking)
    const validRoutes = [
        "/",
        "/auth",
        "/dashboard",
        "/dashboard/summary",
        "/dashboard/profile"
    ];
    const isValidRoute = validRoutes.some((route)=>pathname === route || pathname.startsWith(route + "/"));
    const token = request.cookies.get("auth_token")?.value;
    const isLoggedIn = !!token;
    // If route is not valid, redirect to /auth
    if (!isValidRoute && !pathname.startsWith("/api")) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].redirect(new URL("/auth", request.url));
    }
    // Auth logic without permission checking
    if (isLoggedIn) {
        // Allow all dashboard routes
        if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].next();
        }
        if (pathname.startsWith("/api")) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].next();
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].next();
    } else {
        // Allow auth routes
        if (pathname === "/" || pathname === "/auth") {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].next();
        }
        if (pathname.startsWith("/api")) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].next();
        }
        // Redirect everything else to /auth
        return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].redirect(new URL("/auth", request.url));
    }
}
// ==================== API ROUTE HANDLER ====================
async function handleApiRoutes(request, pathname) {
    try {
        // 1. Connect to DB
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f$api$2f$util$2f$connectDB$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["default"])();
        // 2. API Auth Check
        const authCheckResult = await AuthAPICheck(request);
        if (!authCheckResult.success) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: authCheckResult.message
            }, {
                status: authCheckResult.status
            });
        }
        // 3. JWT Check for admin API routes
        const isRestrictJWTRoute = pathname.startsWith("/api/admin");
        if (isRestrictJWTRoute) {
            const authJWT = await AuthJWT(pathname, request);
            if (!authJWT.success) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    success: false,
                    message: authJWT.message
                }, {
                    status: authJWT.status
                });
            }
            // Continue with modified headers from JWT
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].next({
                request: {
                    headers: authJWT.headers
                }
            });
        }
        // Go to route
        return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].next();
    } catch (error) {
        console.error("API Route Error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            message: "Internal server error"
        }, {
            status: 500
        });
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
                status: 500
            };
        }
        const key = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f$api$2f$util$2f$api_auth$2f$auth_key_model$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["default"].findOne({
            api_auth_key: envApiKey
        });
        if (!key) {
            return {
                success: false,
                message: "អ្នកមិនមានសិទ្ធចូល API",
                status: 401
            };
        }
        return {
            success: true,
            message: "មានសិទ្ធចូល API",
            status: 200,
            data: key
        };
    } catch (error) {
        console.error("API Auth Error:", error);
        return {
            success: false,
            message: "អ្នកមិនមានសិទ្ធចូល API",
            status: 500
        };
    }
}
async function AuthJWT(pathname, request) {
    try {
        let token = request.headers.get("x-access-token") || request.headers.get("authorization");
        if (!token) {
            return {
                success: false,
                message: "អ្នកមិនមានសិទ្ធប្រើប្រាស់ API!",
                status: 401
            };
        }
        if (token.startsWith("Bearer ")) {
            token = token.slice(7).trim();
        }
        // Verify the token
        const decoded = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["default"].verify(token, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f$api$2f$util$2f$local_key$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["default"].JWT_HARDCODED_SECRET);
        // Find user using the decoded userId
        const user = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f$api$2f$user$2f$model$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["default"].findById(decoded.userId);
        if (!user) {
            return {
                success: false,
                message: "មិនមានគណនីក្នុងប្រព័ន្ធ!",
                status: 401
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
            status: 200
        };
    } catch (err) {
        console.error("JWT Auth Error:", err.message);
        return {
            success: false,
            message: "អ្នកមិនមានសិទ្ធប្រើប្រាស់ API!",
            status: 401
        };
    }
}
const config = {
    matcher: [
        "/api/:path*",
        "/((?!_next/static|_next/image|favicon.ico).*)"
    ]
};
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__08gz77s._.js.map