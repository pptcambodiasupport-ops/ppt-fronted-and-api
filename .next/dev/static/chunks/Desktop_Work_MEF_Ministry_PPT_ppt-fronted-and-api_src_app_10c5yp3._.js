(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/util/version.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
class VersionWebsite {
    version() {
        return "បចុប្បន្នភាព ១.០.០ (លេខកំណែ​ ១)";
    }
    title() {
        return "ប្រព័ន្ធគ្រប់គ្រងរំលឹកវត្តមាន";
    }
}
const versionWebsite = new VersionWebsite();
const __TURBOPACK__default__export__ = versionWebsite;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/util/cookie/auth.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
// utils/auth.js
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$crypto$2d$js$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/crypto-js/index.js [app-client] (ecmascript)");
;
class AuthManager {
    constructor(){
        this.secretKey = ("TURBOPACK compile-time value", "auth-login-mef-reminder-2026-keynpms") || "your-secret-key-min-32-chars-long!!!";
        this.tokenKey = "auth_token";
        this.userDataKey = "user_data";
        this.rememberMeKey = "remember_me";
        this.cookieExpiryHours = 720; // 720 hours = 30 days
    }
    // Check if running in browser
    isBrowser() {
        return ("TURBOPACK compile-time value", "object") !== "undefined";
    }
    // ============ COOKIE HELPERS ============
    // Set cookie with expiry in hours
    setCookie(name, value, hours = null) {
        if (!this.isBrowser()) return;
        const expiryHours = hours || this.cookieExpiryHours;
        const expiryDate = new Date();
        expiryDate.setTime(expiryDate.getTime() + expiryHours * 60 * 60 * 1000);
        document.cookie = `${name}=${value}; path=/; expires=${expiryDate.toUTCString()}; SameSite=Lax`;
    }
    // Get cookie value
    getCookie(name) {
        if (!this.isBrowser()) return null;
        const cookies = document.cookie.split("; ");
        const cookie = cookies.find((row)=>row.startsWith(`${name}=`));
        return cookie ? cookie.split("=")[1] : null;
    }
    // Delete cookie
    deleteCookie(name) {
        if (!this.isBrowser()) return;
        document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT`;
    }
    // ============ TOKEN MANAGEMENT ============
    // Set token (encrypted in cookie)
    setToken(token, rememberMe = false) {
        if (!this.isBrowser()) return;
        if (!token) return;
        // Store remember me preference
        this.setCookie(this.rememberMeKey, rememberMe ? "true" : "false");
        // Encrypt token and store in cookie
        const encryptedToken = this.encryptData({
            token,
            expiry: this.cookieExpiryHours
        });
        this.setCookie(this.tokenKey, encryptedToken);
    }
    // Get token (decrypted)
    getToken() {
        if (!this.isBrowser()) return null;
        try {
            const encryptedToken = this.getCookie(this.tokenKey);
            if (!encryptedToken) return null;
            const decrypted = this.decryptData(encryptedToken);
            if (!decrypted) return null;
            return decrypted.token;
        } catch (error) {
            console.error("Get token error:", error);
            return null;
        }
    }
    // ============ USER DATA MANAGEMENT ============
    // Set user data (encrypted in cookie)
    setUserData(userData) {
        if (!this.isBrowser()) return;
        if (!userData) return;
        const encryptedUser = this.encryptData(userData);
        this.setCookie(this.userDataKey, encryptedUser);
    }
    // Get user data (decrypted)
    getUserData() {
        if (!this.isBrowser()) return null;
        try {
            const encryptedUser = this.getCookie(this.userDataKey);
            if (!encryptedUser) return null;
            const decrypted = this.decryptData(encryptedUser);
            return decrypted;
        } catch (error) {
            console.error("Get user data error:", error);
            return null;
        }
    }
    // Get user with helper methods
    getUser() {
        const userData = this.getUserData();
        if (!userData) return null;
        return {
            ...userData,
            fullName: `${userData.firstname || ""} ${userData.lastname || ""}`.trim(),
            isAdmin: userData.role === "admin",
            displayName: userData.firstname || userData.username || userData.email
        };
    }
    // In authManager
    getModeStyle() {
        const cookie = this.getCookie("mode-style");
        if (cookie === "true") return true;
        return false; // "false", null, or anything else → false
    }
    // Get specific user field
    getUserField(field) {
        const userData = this.getUserData();
        return userData ? userData[field] : null;
    }
    // ============ AUTH STATE ============
    // Check if user is logged in
    isLoggedIn() {
        const token = this.getToken();
        return !!token;
    }
    // Get auth header for API requests
    getAuthHeader() {
        const token = this.getToken();
        return token ? {
            Authorization: `Bearer ${token}`
        } : {};
    }
    // ============ LOGIN/LOGOUT ============
    // Handle login response
    handleLoginResponse(response, rememberMe = false) {
        if (!this.isBrowser()) return false;
        if (response.success && response.data) {
            if (response.data.access_token) {
                this.setToken(response.data.access_token, rememberMe);
            }
            this.setUserData(response.data);
            if (response.log) {
                this.setCookie("login_log", JSON.stringify(response.log));
            }
            return true;
        }
        return false;
    }
    // Clear all auth data (logout)
    clearAuth() {
        if (!this.isBrowser()) return;
        this.deleteCookie(this.tokenKey);
        this.deleteCookie(this.userDataKey);
        this.deleteCookie(this.rememberMeKey);
        this.deleteCookie("login_log");
    }
    // Logout with redirect
    logout(redirectTo = "/auth") {
        this.clearAuth();
        if ("TURBOPACK compile-time truthy", 1) {
            window.location.href = redirectTo;
        }
    }
    // ============ ENCRYPTION ============
    // Encrypt data
    encryptData(data) {
        try {
            const jsonStr = JSON.stringify(data);
            const encrypted = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$crypto$2d$js$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].AES.encrypt(jsonStr, this.secretKey).toString();
            return encrypted;
        } catch (error) {
            console.error("Encryption error:", error);
            return null;
        }
    }
    // Decrypt data
    decryptData(encryptedData) {
        try {
            const bytes = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$crypto$2d$js$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].AES.decrypt(encryptedData, this.secretKey);
            const decrypted = bytes.toString(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$crypto$2d$js$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].enc.Utf8);
            return JSON.parse(decrypted);
        } catch (error) {
            console.error("Decryption error:", error);
            return null;
        }
    }
    // ============ UTILITIES ============
    // Update user data (partial update)
    updateUserData(updatedFields) {
        if (!this.isBrowser()) return null;
        const currentUser = this.getUserData();
        if (currentUser) {
            const updatedUser = {
                ...currentUser,
                ...updatedFields
            };
            this.setUserData(updatedUser);
            return updatedUser;
        }
        return null;
    }
    // Get remember me preference
    getRememberMe() {
        if (!this.isBrowser()) return false;
        return this.getCookie(this.rememberMeKey) === "true";
    }
    // Get token expiry in hours
    getTokenExpiry() {
        if (!this.isBrowser()) return null;
        try {
            const encryptedToken = this.getCookie(this.tokenKey);
            if (!encryptedToken) return null;
            const decrypted = this.decryptData(encryptedToken);
            return decrypted?.expiry || this.cookieExpiryHours;
        } catch (error) {
            return null;
        }
    }
    // Check if token is about to expire (less than 24 hours)
    isTokenExpiringSoon() {
        // With cookie-only approach, cookie handles expiry automatically
        // This is just a check if token exists
        return !this.getToken();
    }
}
// Create singleton
const authManager = new AuthManager();
const __TURBOPACK__default__export__ = authManager;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Breadcrumb.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
// components/Breadcrumb.jsx
"use client";
;
;
;
const Breadcrumb = ({ mode, all_route })=>{
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const [routeList, setRouteList] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Breadcrumb.useEffect": ()=>{
            findingRoute();
        }
    }["Breadcrumb.useEffect"], [
        pathname,
        all_route
    ]);
    function findingRoute() {
        let list = [];
        all_route.forEach((parent)=>{
            parent.menu.forEach((menuItem)=>{
                if (menuItem?.url?.index === pathname) {
                    let breadcrumbData = menuItem?.breadcrumb?.index;
                    if (Array.isArray(breadcrumbData)) {
                        // Ensure each crumb has an icon (use menuItem.icon as fallback)
                        list = breadcrumbData.map((crumb)=>({
                                ...crumb,
                                icon: parent.icon || parent.icon
                            }));
                    } else if (breadcrumbData && typeof breadcrumbData === "object") {
                        // Attach menuItem icon to the single crumb
                        list.push({
                            ...breadcrumbData,
                            icon: parent.icon || parent.icon
                        });
                    } else {
                        // Fallback: create crumb from menu item
                        list.push({
                            icon: menuItem.icon,
                            url: menuItem.url.index,
                            title: menuItem.title
                        });
                    }
                } else if (menuItem?.url?.create === pathname) {
                    let breadcrumbData_0 = menuItem?.breadcrumb?.create;
                    if (Array.isArray(breadcrumbData_0)) {
                        // Ensure each crumb has an icon (use menuItem.icon as fallback)
                        list = breadcrumbData_0.map((crumb_0)=>({
                                ...crumb_0,
                                icon: parent.icon || parent.icon
                            }));
                    } else if (breadcrumbData_0 && typeof breadcrumbData_0 === "object") {
                        // Attach menuItem icon to the single crumb
                        list.push({
                            ...breadcrumbData_0,
                            icon: parent.icon || parent.icon
                        });
                    } else {
                        // Fallback: create crumb from menu item
                        list.push({
                            icon: menuItem.icon,
                            url: menuItem.url.index,
                            title: menuItem.title
                        });
                    }
                } else {
                    const regex = /\/(view|edit)\/[^/]+$/;
                    const resultPath = pathname.replace(regex, "/$1");
                    const resultEdit = String(menuItem?.url?.edit || "").replace(regex, "/$1");
                    const resultView = String(menuItem?.url?.view || "").replace(regex, "/$1");
                    if (resultPath == resultEdit) {
                        let breadcrumbData_1 = menuItem?.breadcrumb?.edit;
                        if (Array.isArray(breadcrumbData_1)) {
                            // Ensure each crumb has an icon (use menuItem.icon as fallback)
                            list = breadcrumbData_1.map((crumb_1)=>({
                                    ...crumb_1,
                                    icon: parent.icon || parent.icon
                                }));
                        } else if (breadcrumbData_1 && typeof breadcrumbData_1 === "object") {
                            // Attach menuItem icon to the single crumb
                            list.push({
                                ...breadcrumbData_1,
                                icon: parent.icon || parent.icon
                            });
                        } else {
                            // Fallback: create crumb from menu item
                            list.push({
                                icon: menuItem.icon,
                                url: menuItem.url.index,
                                title: menuItem.title
                            });
                        }
                    } else if (resultPath == resultView) {
                        let breadcrumbData_2 = menuItem?.breadcrumb?.view;
                        if (Array.isArray(breadcrumbData_2)) {
                            // Ensure each crumb has an icon (use menuItem.icon as fallback)
                            list = breadcrumbData_2.map((crumb_2)=>({
                                    ...crumb_2,
                                    icon: parent.icon || parent.icon
                                }));
                        } else if (breadcrumbData_2 && typeof breadcrumbData_2 === "object") {
                            // Attach menuItem icon to the single crumb
                            list.push({
                                ...breadcrumbData_2,
                                icon: parent.icon || parent.icon
                            });
                        } else {
                            // Fallback: create crumb from menu item
                            list.push({
                                icon: menuItem.icon,
                                url: menuItem.url.index,
                                title: menuItem.title
                            });
                        }
                    }
                }
            });
        });
        setRouteList(list);
    }
    function setUpBreadCrumb() {
        if (routeList.length === 0) return null;
        return routeList.map((row, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    row.url ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        className: "siemreap-regular",
                        href: row.url,
                        style: {
                            color: mode ? "#80c9b6" : "#80938e",
                            fontSize: "12px",
                            textDecoration: "none"
                        },
                        children: [
                            index == 0 ? row.icon : "",
                            " ",
                            row.title
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Breadcrumb.jsx",
                        lineNumber: 122,
                        columnNumber: 20
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        style: {
                            fontWeight: "bold"
                        },
                        children: row.title
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Breadcrumb.jsx",
                        lineNumber: 128,
                        columnNumber: 21
                    }, this),
                    index < routeList.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "siemreap-regular",
                        style: {
                            color: mode ? "#80c9b6" : "#80938e",
                            fontSize: "12px",
                            margin: "0 5px"
                        },
                        children: "/"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Breadcrumb.jsx",
                        lineNumber: 131,
                        columnNumber: 42
                    }, this)
                ]
            }, index, true, {
                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Breadcrumb.jsx",
                lineNumber: 121,
                columnNumber: 42
            }, this));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            marginBottom: "-20px",
            color: mode === true ? "white" : "#064e3b"
        },
        children: setUpBreadCrumb()
    }, void 0, false, {
        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Breadcrumb.jsx",
        lineNumber: 140,
        columnNumber: 10
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Breadcrumb, "qJYGzr/cphLsv/BqGZ/f3WS3AV0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = Breadcrumb;
const __TURBOPACK__default__export__ = Breadcrumb;
var _c;
__turbopack_context__.k.register(_c, "Breadcrumb");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$ri$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/react-icons/ri/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/react-icons/fa/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$version$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/util/version.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$cookie$2f$auth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/util/cookie/auth.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$route$2f$route$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/route/route.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$Theme$2f$Breadcrumb$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Breadcrumb.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/sweetalert2/dist/sweetalert2.all.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/react-hot-toast/dist/index.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
const MainTheme = ({ page: PageComponent })=>{
    _s();
    const route = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$route$2f$route$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [darkMode, setDarkMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mouted, setMouted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [openLeftMenu, setOpenLeftMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [openRightMenu, setOpenRightMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [activeLeft, setActiveLeft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("dashboard");
    const [mobileLeftOpen, setMobileLeftOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mobileRightOpen, setMobileRightOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [userName, setUserName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Left menu items
    const [leftMenuItems, setleftMenuItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [showLogoutDialog, setShowLogoutDialog] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Right menu items
    const rightMenuItems = [
        {
            id: "notifications",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaBell"], {}, void 0, false, {
                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                lineNumber: 33,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            label: "ការជូនដំណឹង",
            path: "/notifications",
            dropdown: [
                {
                    label: "ជូនដំណឹងក្នុង APP",
                    path: "/messages/1",
                    icon: "💬"
                },
                {
                    label: "កំណត់ការផ្ងើរចេញ",
                    path: "/tasks/1",
                    icon: "⏱️"
                }
            ]
        },
        {
            id: "support",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaLifeRing"], {}, void 0, false, {
                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                lineNumber: 47,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            label: "ជំនួយការគាំទ្រ",
            path: "/support",
            dropdown: [
                {
                    label: "ទំនាក់ទំនង",
                    path: "/contact",
                    icon: "📧"
                }
            ]
        },
        {
            id: "settings",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaCog"], {}, void 0, false, {
                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                lineNumber: 57,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            label: "ការកំណត់",
            path: "/settings",
            dropdown: [
                {
                    label: "អំពីគណនី",
                    path: "/settings/profile",
                    icon: "👤"
                },
                {
                    label: "ប្តូរពាក្យសម្ងាត់",
                    path: "/settings/account",
                    icon: "🔒"
                },
                {
                    label: "អំពីប្រព័ន្ធ",
                    path: "/settings/appearance",
                    icon: "💻"
                }
            ]
        }
    ];
    // Loading
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MainTheme.useEffect": ()=>{
            CheckMenuLeftBar();
            CheckName();
            CheckStyle();
        }
    }["MainTheme.useEffect"], []);
    function CheckStyle() {
        setDarkMode(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$cookie$2f$auth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getModeStyle());
        setMouted(true);
    }
    function CheckName() {
        setUserName(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$cookie$2f$auth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]?.getUser()?.fullName);
    }
    function CheckMenuLeftBar() {
        const allRoutes = route.getAllRoutes();
        const tempList = [];
        allRoutes.map((row)=>{
            var subMenu = [];
            row.menu.map((rowMenu)=>{
                var isShow = rowMenu?.permission?.index;
                // Parent
                if (isShow) {
                    subMenu.push({
                        id: row.id,
                        label: rowMenu?.title,
                        path: rowMenu?.url?.index,
                        icon: rowMenu?.icon
                    });
                }
            });
            if (subMenu.length > 0) {
                tempList.push({
                    id: row.id,
                    icon: row.icon,
                    label: row.title,
                    path: "/",
                    dropdown: subMenu
                });
            }
        });
        console.log(tempList);
        setleftMenuItems(tempList);
    }
    const handleNav = (path, id = null)=>{
        router.push(path);
        if (id) setActiveLeft(id);
        setOpenLeftMenu(null);
        setOpenRightMenu(null);
        setMobileLeftOpen(false);
        setMobileRightOpen(false);
    };
    const handleLogoutClick = async ()=>{
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire({
            className: "siemreap-regular",
            title: "តើអ្នកចង់ចាកចេញពីគណនី?",
            text: "អ្នកនឹងត្រូវចេញពីគណនី ប្រសិនបើយល់ព្រម!",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            confirmButtonText: "យល់ព្រម",
            cancelButtonText: "បោះបង់",
            background: darkMode == false ? "white" : "#064e3b",
            color: darkMode == false ? "#064e3b" : "#fff",
            customClass: {
                popup: "shadow-2xl",
                confirmButton: "rounded-full px-6",
                // only extra styling, no background
                cancelButton: "rounded-full px-6"
            }
        });
        if (result.isConfirmed) {
            // Show loading popup
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire({
                className: "moul-regular",
                width: "300px",
                title: "កំពុងចាកចេញ...",
                text: "សូមមេត្តារង់ចាំ",
                background: darkMode == false ? "white" : "#064e3b",
                color: darkMode == false ? "#064e3b" : "#fff",
                allowOutsideClick: false,
                didOpen: ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].showLoading();
                },
                showConfirmButton: false
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$cookie$2f$auth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clearAuth();
            setTimeout(()=>{
                window.location.reload();
            }, 2000);
        }
    };
    const toggleLeft = (id_0)=>setOpenLeftMenu(openLeftMenu === id_0 ? null : id_0);
    const toggleRight = (id_1)=>setOpenRightMenu(openRightMenu === id_1 ? null : id_1);
    if (mouted) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `green-layout ${darkMode ? "dark" : ""}`,
            suppressHydrationWarning: true,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                    className: "green-header",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "header-left",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "mobile-menu-btn",
                                    onClick: ()=>setMobileLeftOpen(!mobileLeftOpen),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaBars"], {}, void 0, false, {
                                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                        lineNumber: 175,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                    lineNumber: 174,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "logo",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: "/images/logo/logo.png",
                                            style: {
                                                width: "40px",
                                                height: "40px",
                                                objectFit: "contain"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                            lineNumber: 178,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "logo-text moul-regular",
                                            style: {
                                                fontSize: "15px",
                                                lineHeight: "2"
                                            },
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$version$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].title()
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                            lineNumber: 183,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                    lineNumber: 177,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                            lineNumber: 173,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "header-right",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "mobile-right-btn",
                                    onClick: ()=>setMobileRightOpen(!mobileRightOpen),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaEllipsisV"], {}, void 0, false, {
                                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                        lineNumber: 193,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                    lineNumber: 192,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "theme-toggle",
                                    onClick: ()=>{
                                        setDarkMode(!darkMode);
                                        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$cookie$2f$auth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].setCookie("mode-style", !darkMode, 100000);
                                    },
                                    children: darkMode ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaSun"], {}, void 0, false, {
                                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                        lineNumber: 199,
                                        columnNumber: 27
                                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaMoon"], {}, void 0, false, {
                                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                        lineNumber: 199,
                                        columnNumber: 39
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                    lineNumber: 195,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "user",
                                    onClick: ()=>handleNav("/profile"),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "user-avatar",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$ri$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RiAccountCircleLine"], {}, void 0, false, {
                                                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                lineNumber: 203,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                            lineNumber: 202,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "user-details",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "moul-regular",
                                                    children: userName
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                    lineNumber: 206,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    className: "battambang-light",
                                                    children: "អ្នកគ្រប់គ្រង"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                    lineNumber: 207,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                            lineNumber: 205,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                    lineNumber: 201,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                            lineNumber: 191,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                    lineNumber: 172,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "green-main",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                            className: `left-float-menu ${mobileLeftOpen ? "mobile-open" : ""}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$Theme$2f$Breadcrumb$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    mode: darkMode,
                                    all_route: route.getAllRoutes()
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                    lineNumber: 217,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "menu-items",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {
                                            style: {
                                                color: "lightgray"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                            lineNumber: 219,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        leftMenuItems.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "menu-item-wrapper",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: `menu-trigger ${activeLeft === item.id ? "active" : ""}`,
                                                        onClick: ()=>{
                                                            if (item.dropdown) toggleLeft(item.id);
                                                            else handleNav(item.path, item.id);
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "menu-icon",
                                                                style: {
                                                                    marginTop: "-5px"
                                                                },
                                                                children: item.icon
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                                lineNumber: 226,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "menu-label siemreap-regular",
                                                                children: item.label
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                                lineNumber: 231,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                        lineNumber: 223,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "left-dropdown",
                                                        children: item.dropdown.map((sub, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "dropdown-link",
                                                                onClick: ()=>handleNav(sub.path, item.id),
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "dd-icon",
                                                                        style: {
                                                                            marginTop: "-5px"
                                                                        },
                                                                        children: sub.icon
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                                        lineNumber: 247,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "siemreap-regular",
                                                                        children: sub.label
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                                        lineNumber: 252,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    sub.time && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "dd-time",
                                                                        children: sub.time
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                                        lineNumber: 253,
                                                                        columnNumber: 38
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, idx, true, {
                                                                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                                lineNumber: 246,
                                                                columnNumber: 54
                                                            }, ("TURBOPACK compile-time value", void 0)))
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                        lineNumber: 245,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, item.id, true, {
                                                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                lineNumber: 222,
                                                columnNumber: 42
                                            }, ("TURBOPACK compile-time value", void 0)))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                    lineNumber: 218,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "menu-footer",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "menu-trigger",
                                        onClick: handleLogoutClick,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "menu-icon",
                                                style: {
                                                    marginTop: "-5px"
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaSignOutAlt"], {}, void 0, false, {
                                                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                    lineNumber: 264,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                lineNumber: 261,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "menu-label siemreap-regular",
                                                children: "ចាកចេញ"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                lineNumber: 266,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                        lineNumber: 260,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                    lineNumber: 259,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                            lineNumber: 216,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        mobileLeftOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mobile-backdrop left-backdrop",
                            onClick: ()=>setMobileLeftOpen(false)
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                            lineNumber: 272,
                            columnNumber: 30
                        }, ("TURBOPACK compile-time value", void 0)),
                        mobileRightOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mobile-backdrop right-backdrop",
                            onClick: ()=>setMobileRightOpen(false)
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                            lineNumber: 273,
                            columnNumber: 31
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                            className: "green-content",
                            style: {
                                color: darkMode == true ? "white" : "black"
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PageComponent, {}, void 0, false, {
                                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                lineNumber: 278,
                                columnNumber: 14
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                            lineNumber: 275,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                            className: `right-float-menu ${mobileRightOpen ? "mobile-right-open" : ""}`,
                            children: rightMenuItems.map((item_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "right-item-wrapper siemreap-regular",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "right-menu-trigger",
                                            onClick: ()=>{
                                                if (item_0.dropdown) toggleRight(item_0.id);
                                                else handleNav(item_0.path);
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "right-icon",
                                                    children: item_0.icon
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                    lineNumber: 287,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                item_0.badge && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "right-badge",
                                                    children: item_0.badge
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                    lineNumber: 288,
                                                    columnNumber: 36
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                            lineNumber: 284,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        item_0.dropdown && openRightMenu === item_0.id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "right-dropdown",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "dropdown-header",
                                                    children: item_0.label
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                    lineNumber: 291,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                item_0.dropdown.map((sub_0, idx_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: `right-dd-item ${sub_0.isDivider ? "divider" : ""}`,
                                                        onClick: ()=>!sub_0.isDivider && handleNav(sub_0.path),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "dd-icon",
                                                                children: sub_0.icon
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                                lineNumber: 293,
                                                                columnNumber: 25
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "dd-text",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: sub_0.label
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                                        lineNumber: 295,
                                                                        columnNumber: 27
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    sub_0.preview && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                                        children: sub_0.preview
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                                        lineNumber: 296,
                                                                        columnNumber: 45
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    sub_0.time && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "dd-time",
                                                                        children: sub_0.time
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                                        lineNumber: 297,
                                                                        columnNumber: 42
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                                lineNumber: 294,
                                                                columnNumber: 25
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, idx_0, true, {
                                                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                                        lineNumber: 292,
                                                        columnNumber: 60
                                                    }, ("TURBOPACK compile-time value", void 0)))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                            lineNumber: 290,
                                            columnNumber: 68
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, item_0.id, true, {
                                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                    lineNumber: 283,
                                    columnNumber: 43
                                }, ("TURBOPACK compile-time value", void 0)))
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                            lineNumber: 282,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                    lineNumber: 213,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                    className: "green-footer",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "siemreap-regular",
                            children: "© ២០២៦ រក្សាសិទ្ធិគ្រប់យ៉ាង"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                            lineNumber: 306,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "footer-links",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "siemreap-regular",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$version$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].version()
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                                lineNumber: 308,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                            lineNumber: 307,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
                    lineNumber: 305,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx",
            lineNumber: 170,
            columnNumber: 12
        }, ("TURBOPACK compile-time value", void 0));
    } else {
        return null;
    }
};
_s(MainTheme, "ZXKZb8qh4xaCIMA+SNBWZ0O2Bes=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = MainTheme;
const __TURBOPACK__default__export__ = MainTheme;
var _c;
__turbopack_context__.k.register(_c, "MainTheme");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MaintainPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/react-icons/fa/index.mjs [app-client] (ecmascript)");
"use client";
;
;
;
;
;
function MaintainPage() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(11);
    if ($[0] !== "12873523a45f0f2b225d4ea555ad5cb8d672741a8c7e162e52055094363a7d67") {
        for(let $i = 0; $i < 11; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "12873523a45f0f2b225d4ea555ad5cb8d672741a8c7e162e52055094363a7d67";
    }
    let t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "maintain-icon",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaTools"], {}, void 0, false, {
                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
                lineNumber: 19,
                columnNumber: 41
            }, this)
        }, void 0, false, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
            lineNumber: 19,
            columnNumber: 10
        }, this);
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "maintain-title",
            children: "យើងនឹងត្រលប់មកវិញឆាប់ៗនេះ"
        }, void 0, false, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
            lineNumber: 20,
            columnNumber: 10
        }, this);
        $[1] = t0;
        $[2] = t1;
    } else {
        t0 = $[1];
        t1 = $[2];
    }
    let t2;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "maintain-message",
            children: [
                "គេហទំព័ររបស់យើងកំពុងស្ថិតក្រោមការថែទាំតាមកាលវិភាគ។",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
                    lineNumber: 29,
                    columnNumber: 92
                }, this),
                "យើងរំពឹងថានឹងត្រលប់មកវិញក្នុងរយៈពេលប៉ុន្មានម៉ោងខាងមុខនេះ។"
            ]
        }, void 0, true, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
            lineNumber: 29,
            columnNumber: 10
        }, this);
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    let t3;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaClock"], {}, void 0, false, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
            lineNumber: 36,
            columnNumber: 10
        }, this);
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    let t4;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "maintain-timer",
            children: [
                t3,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: [
                        "ពេលវេលាប៉ាន់ស្មាន: ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            children: "24 ម៉ោង"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
                            lineNumber: 43,
                            columnNumber: 71
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
                    lineNumber: 43,
                    columnNumber: 46
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
            lineNumber: 43,
            columnNumber: 10
        }, this);
        $[5] = t4;
    } else {
        t4 = $[5];
    }
    let t5;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "maintain-contact",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: [
                    "ត្រូវការជំនួយជាបន្ទាន់មែនទេ?",
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "mailto:support@greenflow.com",
                        children: "mefgsitd@gmail.com"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
                        lineNumber: 50,
                        columnNumber: 80
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
                lineNumber: 50,
                columnNumber: 44
            }, this)
        }, void 0, false, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
            lineNumber: 50,
            columnNumber: 10
        }, this);
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    let t6;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
            href: "#",
            "aria-label": "Twitter",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaTwitter"], {}, void 0, false, {
                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
                lineNumber: 57,
                columnNumber: 43
            }, this)
        }, void 0, false, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
            lineNumber: 57,
            columnNumber: 10
        }, this);
        $[7] = t6;
    } else {
        t6 = $[7];
    }
    let t7;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
            href: "#",
            "aria-label": "Facebook",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaFacebook"], {}, void 0, false, {
                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
                lineNumber: 64,
                columnNumber: 44
            }, this)
        }, void 0, false, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
            lineNumber: 64,
            columnNumber: 10
        }, this);
        $[8] = t7;
    } else {
        t7 = $[8];
    }
    let t8;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "maintain-social",
            children: [
                t6,
                t7,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: "#",
                    "aria-label": "Instagram",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaInstagram"], {}, void 0, false, {
                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
                        lineNumber: 71,
                        columnNumber: 86
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
                    lineNumber: 71,
                    columnNumber: 51
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
            lineNumber: 71,
            columnNumber: 10
        }, this);
        $[9] = t8;
    } else {
        t8 = $[9];
    }
    let t9;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "maintain-wrapper",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "maintain-card",
                children: [
                    t0,
                    t1,
                    t2,
                    t4,
                    t5,
                    t8,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "maintain-footer",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                            children: "© ២០២៦ រក្សាសិទ្ធិគ្រប់យ៉ាង"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
                            lineNumber: 78,
                            columnNumber: 132
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
                        lineNumber: 78,
                        columnNumber: 99
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
                lineNumber: 78,
                columnNumber: 44
            }, this)
        }, void 0, false, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx",
            lineNumber: 78,
            columnNumber: 10
        }, this);
        $[10] = t9;
    } else {
        t9 = $[10];
    }
    return t9;
}
_c = MaintainPage;
var _c;
__turbopack_context__.k.register(_c, "MaintainPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/summary/page.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Summary
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$Theme$2f$Main$2f$MainTheme$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$cookie$2f$auth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/util/cookie/auth.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$MaintainPage$2f$Maintain$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx [app-client] (ecmascript)");
"use client";
;
;
;
;
;
function Summary() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(2);
    if ($[0] !== "328f6fdf3fede68e18e6758fbf1cca60fa672dde267e8a0012cebcb70d4207a8") {
        for(let $i = 0; $i < 2; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "328f6fdf3fede68e18e6758fbf1cca60fa672dde267e8a0012cebcb70d4207a8";
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$cookie$2f$auth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getUser();
    const body = _SummaryBody;
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$Theme$2f$Main$2f$MainTheme$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            page: body
        }, void 0, false, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/summary/page.js",
            lineNumber: 19,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    return t0;
}
_c = Summary;
function _SummaryBody() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$MaintainPage$2f$Maintain$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/summary/page.js",
            lineNumber: 27,
            columnNumber: 15
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/summary/page.js",
        lineNumber: 27,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "Summary");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/page.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Users
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$Theme$2f$Main$2f$MainTheme$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$cookie$2f$auth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/util/cookie/auth.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$MaintainPage$2f$Maintain$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx [app-client] (ecmascript)");
"use client";
;
;
;
;
;
function Users() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(2);
    if ($[0] !== "d834355357567863ff9c65d298ad44178f1ab223aebfab599eab5112a071d3bf") {
        for(let $i = 0; $i < 2; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d834355357567863ff9c65d298ad44178f1ab223aebfab599eab5112a071d3bf";
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$cookie$2f$auth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getUser();
    const body = _UsersBody;
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$Theme$2f$Main$2f$MainTheme$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            page: body
        }, void 0, false, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/page.js",
            lineNumber: 19,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    return t0;
}
_c = Users;
function _UsersBody() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$MaintainPage$2f$Maintain$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/page.js",
            lineNumber: 27,
            columnNumber: 15
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/page.js",
        lineNumber: 27,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "Users");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/create/page.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>UsersCreate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$Theme$2f$Main$2f$MainTheme$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$cookie$2f$auth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/util/cookie/auth.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$MaintainPage$2f$Maintain$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx [app-client] (ecmascript)");
"use client";
;
;
;
;
;
function UsersCreate() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(2);
    if ($[0] !== "c8fe5a0700d82b04db6f10c74cd392a82b93484acf26571ed359718dc823817c") {
        for(let $i = 0; $i < 2; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "c8fe5a0700d82b04db6f10c74cd392a82b93484acf26571ed359718dc823817c";
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$cookie$2f$auth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getUser();
    const body = _UsersCreateBody;
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$Theme$2f$Main$2f$MainTheme$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            page: body
        }, void 0, false, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/create/page.js",
            lineNumber: 19,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    return t0;
}
_c = UsersCreate;
function _UsersCreateBody() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$MaintainPage$2f$Maintain$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/create/page.js",
            lineNumber: 27,
            columnNumber: 15
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/create/page.js",
        lineNumber: 27,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "UsersCreate");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/edit/[id]/page.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>UsersEdit
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$Theme$2f$Main$2f$MainTheme$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$cookie$2f$auth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/util/cookie/auth.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$MaintainPage$2f$Maintain$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx [app-client] (ecmascript)");
"use client";
;
;
;
;
;
function UsersEdit() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(2);
    if ($[0] !== "861cdd8af86e28e9bd08bfd0d210f37ce098784d6ea241a711530f0b1165bff0") {
        for(let $i = 0; $i < 2; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "861cdd8af86e28e9bd08bfd0d210f37ce098784d6ea241a711530f0b1165bff0";
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$cookie$2f$auth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getUser();
    const body = _UsersEditBody;
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$Theme$2f$Main$2f$MainTheme$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            page: body
        }, void 0, false, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/edit/[id]/page.js",
            lineNumber: 19,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    return t0;
}
_c = UsersEdit;
function _UsersEditBody() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$MaintainPage$2f$Maintain$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/edit/[id]/page.js",
            lineNumber: 27,
            columnNumber: 15
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/edit/[id]/page.js",
        lineNumber: 27,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "UsersEdit");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/view/[id]/page.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>UsersView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$Theme$2f$Main$2f$MainTheme$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/Theme/Main/MainTheme.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$cookie$2f$auth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/util/cookie/auth.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$MaintainPage$2f$Maintain$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/component/MaintainPage/Maintain.jsx [app-client] (ecmascript)");
"use client";
;
;
;
;
;
function UsersView() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(2);
    if ($[0] !== "e2a390dad6e3c593867cccba4e1596c566317d2daeadca835c0974dd249facce") {
        for(let $i = 0; $i < 2; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "e2a390dad6e3c593867cccba4e1596c566317d2daeadca835c0974dd249facce";
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$cookie$2f$auth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getUser();
    const body = _UsersViewBody;
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$Theme$2f$Main$2f$MainTheme$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            page: body
        }, void 0, false, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/view/[id]/page.js",
            lineNumber: 19,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    return t0;
}
_c = UsersView;
function _UsersViewBody() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$component$2f$MaintainPage$2f$Maintain$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/view/[id]/page.js",
            lineNumber: 27,
            columnNumber: 15
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/view/[id]/page.js",
        lineNumber: 27,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "UsersView");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/route/route.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$dashboard$2f$summary$2f$page$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/summary/page.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$dashboard$2f$users$2f$page$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/page.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$dashboard$2f$users$2f$create$2f$page$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/create/page.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$dashboard$2f$users$2f$edit$2f5b$id$5d2f$page$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/edit/[id]/page.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$dashboard$2f$users$2f$view$2f5b$id$5d2f$page$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/dashboard/users/view/[id]/page.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$util$2f$cookie$2f$auth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/util/cookie/auth.js [app-client] (ecmascript)");
//Icon
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$md$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/react-icons/md/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/react-icons/fa/index.mjs [app-client] (ecmascript)");
// RouteManagement.js
"use client";
;
;
;
;
;
;
;
;
;
;
;
class RouteManagement {
    routeList() {
        return [
            {
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$md$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MdDashboard"], {}, void 0, false, {
                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/route/route.js",
                    lineNumber: 19,
                    columnNumber: 15
                }, this),
                id: "summary",
                title: "ផ្ទាំងស្ថិតិ",
                menu: [
                    {
                        title: "សង្ខេប",
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaChartBar"], {}, void 0, false, {
                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/route/route.js",
                            lineNumber: 25,
                            columnNumber: 19
                        }, this),
                        url: {
                            index: "/dashboard/summary",
                            create: null,
                            edit: null,
                            view: null
                        },
                        permission: {
                            index: true,
                            create: false,
                            edit: false,
                            view: false,
                            delete: false
                        },
                        component: {
                            index: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$dashboard$2f$summary$2f$page$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                user: "currentUser"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/route/route.js",
                                lineNumber: 40,
                                columnNumber: 22
                            }, this),
                            create: null,
                            edit: null,
                            view: null
                        },
                        breadcrumb: {
                            index: [
                                {
                                    title: "ផ្ទាំងស្ថិតិ",
                                    url: "/dashboard/summary"
                                },
                                {
                                    title: "សង្ខេប​",
                                    url: "#"
                                }
                            ],
                            create: null,
                            edit: null,
                            view: null
                        }
                    }
                ]
            },
            {
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaUsers"], {}, void 0, false, {
                    fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/route/route.js",
                    lineNumber: 64,
                    columnNumber: 15
                }, this),
                id: "users",
                title: "អ្នកប្រើប្រាស់ប្រព័ន្ធ",
                menu: [
                    {
                        title: "គណនី",
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$react$2d$icons$2f$md$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MdAccountCircle"], {}, void 0, false, {
                            fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/route/route.js",
                            lineNumber: 70,
                            columnNumber: 19
                        }, this),
                        url: {
                            index: "/dashboard/users",
                            create: "/dashboard/users/create",
                            edit: "/dashboard/users/edit/:id",
                            view: "/dashboard/users/view/:id"
                        },
                        permission: {
                            index: true,
                            create: true,
                            edit: true,
                            view: true,
                            delete: true
                        },
                        component: {
                            index: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$dashboard$2f$users$2f$page$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/route/route.js",
                                lineNumber: 87,
                                columnNumber: 22
                            }, this),
                            create: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$dashboard$2f$users$2f$create$2f$page$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/route/route.js",
                                lineNumber: 88,
                                columnNumber: 23
                            }, this),
                            edit: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$dashboard$2f$users$2f$edit$2f5b$id$5d2f$page$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/route/route.js",
                                lineNumber: 89,
                                columnNumber: 21
                            }, this),
                            view: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$dashboard$2f$users$2f$view$2f5b$id$5d2f$page$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/route/route.js",
                                lineNumber: 90,
                                columnNumber: 21
                            }, this)
                        },
                        breadcrumb: {
                            index: [
                                {
                                    title: "អ្នកប្រើប្រាស់ប្រព័ន្ធ",
                                    url: "/dashboard/users"
                                },
                                {
                                    title: "គណនី",
                                    url: "/dashboard/users"
                                },
                                {
                                    title: "បញ្ជី",
                                    url: "#"
                                }
                            ],
                            create: [
                                {
                                    title: "អ្នកប្រើប្រាស់ប្រព័ន្ធ",
                                    url: "/dashboard/users"
                                },
                                {
                                    title: "គណនី",
                                    url: "/dashboard/users"
                                },
                                {
                                    title: "បង្កើតថ្មី",
                                    url: "#"
                                }
                            ],
                            edit: [
                                {
                                    title: "អ្នកប្រើប្រាស់ប្រព័ន្ធ",
                                    url: "/dashboard/users"
                                },
                                {
                                    title: "គណនី",
                                    url: "/dashboard/users"
                                },
                                {
                                    title: "កែប្រែ",
                                    url: "#"
                                }
                            ],
                            view: [
                                {
                                    title: "អ្នកប្រើប្រាស់ប្រព័ន្ធ",
                                    url: "/dashboard/users"
                                },
                                {
                                    title: "គណនី",
                                    url: "/dashboard/users"
                                },
                                {
                                    title: "ពិនិត្យ",
                                    url: "#"
                                }
                            ]
                        }
                    }
                ]
            }
        ];
    }
    // Helper method to get all routes
    getAllRoutes() {
        return this.routeList();
    }
    // Helper method to get route by id
    getRouteById(id) {
        return this.routeList().find((route)=>route.id === id);
    }
    // Helper method to check permission
    hasPermission(routeId, action = "index") {
        const route = this.getRouteById(routeId);
        return route?.permission?.[action] || false;
    }
}
const __TURBOPACK__default__export__ = RouteManagement;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/page.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$route$2f$route$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/(fronted)/route/route.js [app-client] (ecmascript)");
"use client";
;
;
;
function page() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Work$2f$MEF$2f$Ministry$2f$PPT$2f$ppt$2d$fronted$2d$and$2d$api$2f$src$2f$app$2f28$fronted$292f$route$2f$route$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
        fileName: "[project]/Desktop/Work/MEF/Ministry/PPT/ppt-fronted-and-api/src/app/page.js",
        lineNumber: 6,
        columnNumber: 10
    }, this);
}
const __TURBOPACK__default__export__ = page;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Desktop_Work_MEF_Ministry_PPT_ppt-fronted-and-api_src_app_10c5yp3._.js.map