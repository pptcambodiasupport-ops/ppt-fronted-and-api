// services/api.service.js

class ApiService {
  constructor() {
    this.baseURL =
      process.env.NEXT_PUBLIC_API_HOST || "http://localhost:3000/api";
  }

  getAuthHeader() {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("auth-token");

      if (token) {
        return { Authorization: `Bearer ${token}` };
      }
    }
    return {};
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;

    const defaultOptions = {
      headers: {
        "Content-Type": "application/json",
        ...this.getAuthHeader(),
      },
      ...options,
    };

    try {
      const response = await fetch(url, defaultOptions);

      const data = await response.json();

      return {
        success: response.ok,
        data: data,
        status: response.status,
        message: data.message,
      };
    } catch (error) {
      console.error("❌ Fetch error:", error);
      return {
        success: false,
        message: error.message,
      };
    }
  }

  async post(endpoint, data) {
    if (!endpoint) {
      return { success: false, message: "Endpoint is required" };
    }

    return this.request(endpoint, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async get(endpoint) {
    console.log("📖 get() method called");
    return this.request(endpoint, {
      method: "GET",
    });
  }
}

// Make sure this export exists
const apiService = new ApiService();
export default apiService;
