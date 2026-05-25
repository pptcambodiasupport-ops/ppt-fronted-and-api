// utils/auth.js
import CryptoJS from "crypto-js";

class AuthManager {
  constructor() {
    this.secretKey =
      process.env.NEXT_PUBLIC_ENCRYPTION_KEY ||
      "your-secret-key-min-32-chars-long!!!";
    this.tokenKey = "auth_token";
    this.userDataKey = "user_data";
    this.rememberMeKey = "remember_me";
    this.cookieExpiryHours = 720; // 720 hours = 30 days
  }

  // Check if running in browser
  isBrowser() {
    return typeof window !== "undefined";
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
    const cookie = cookies.find((row) => row.startsWith(`${name}=`));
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
      expiry: this.cookieExpiryHours,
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
      displayName: userData.firstname || userData.username || userData.email,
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
    return token ? { Authorization: `Bearer ${token}` } : {};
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

    if (typeof window !== "undefined") {
      window.location.href = redirectTo;
    }
  }

  // ============ ENCRYPTION ============

  // Encrypt data
  encryptData(data) {
    try {
      const jsonStr = JSON.stringify(data);
      const encrypted = CryptoJS.AES.encrypt(
        jsonStr,
        this.secretKey,
      ).toString();
      return encrypted;
    } catch (error) {
      console.error("Encryption error:", error);
      return null;
    }
  }

  // Decrypt data
  decryptData(encryptedData) {
    try {
      const bytes = CryptoJS.AES.decrypt(encryptedData, this.secretKey);
      const decrypted = bytes.toString(CryptoJS.enc.Utf8);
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
      const updatedUser = { ...currentUser, ...updatedFields };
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
export default authManager;
