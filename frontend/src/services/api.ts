import axios from "axios";

// API Base URL - uses env variable or falls back to localhost
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
  ? `${import.meta.env.VITE_API_BASE_URL}/api`
  : "http://localhost:4000/api";

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ── Request interceptor: attach auth token ──────────────────
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("buildestate_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ── Response interceptor: auto-logout on 401 ────────────────
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("buildestate_token");
      // Optionally redirect to login
      // window.location.href = '/signin';
    }
    return Promise.reject(error);
  },
);

// ═══════════════════════════════════════════════════════════
// API Endpoints — aligned with backend routes
// ═══════════════════════════════════════════════════════════

import {
  mockProperties,
  mockAppointments,
  mockLocationTrends,
  mockAiAnalysis,
} from "../data/mockData";

// Helper to simulate network latency
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// User Authentication
// Backend register expects { name, email, password }
// We transform fullName → name here so the UI can keep using fullName
export const userAPI = {
  register: async (data: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) => {
    await delay(500);
    return {
      data: {
        success: true,
        message: "Registration successful via mock API",
        token: "mock-jwt-token-123",
        user: { name: data.fullName, email: data.email },
      },
    };
  },

  login: async (data: { email: string; password: string }) => {
    await delay(500);
    return {
      data: {
        success: true,
        message: "Login successful via mock API",
        token: "mock-jwt-token-123",
        user: { email: data.email },
      },
    };
  },

  forgotPassword: async (email: string) => {
    await delay(500);
    return {
      data: { success: true, message: "Password reset link sent (mock)" },
    };
  },

  resetPassword: async (token: string, password: string) => {
    await delay(500);
    return {
      data: { success: true, message: "Password reset successful (mock)" },
    };
  },

  getProfile: async () => {
    await delay(500);
    return {
      data: {
        success: true,
        user: { name: "Demo User", email: "demo@example.com" },
      },
    };
  },
};

// Properties (CRUD — admin-managed listings)
export const propertiesAPI = {
  getAll: async () => {
    await delay(500);
    return { data: { success: true, property: mockProperties } };
  },

  getById: async (id: string) => {
    await delay(500);
    const property = mockProperties.find((p) => p._id === id);
    if (property) {
      return { data: { success: true, property } };
    }
    return { data: { success: false, message: "Property not found" } };
  },
};

// Appointments (supports guest + auth bookings)
export const appointmentsAPI = {
  schedule: async (data: {
    propertyId: string;
    date: string;
    time: string;
    name: string;
    email: string;
    phone: string;
    message?: string;
  }) => {
    await delay(800);
    return {
      data: {
        success: true,
        message: "Appointment scheduled successfully (mock)",
      },
    };
  },

  getByUser: async () => {
    await delay(500);
    return { data: { success: true, appointments: mockAppointments } };
  },

  cancel: async (id: string, reason?: string) => {
    await delay(500);
    return {
      data: {
        success: true,
        message: "Appointment cancelled successfully (mock)",
      },
    };
  },
};

// AI-Powered Property Search
// Backend transforms the request via middleware at POST /api/ai/search
export const aiAPI = {
  search: async (data: {
    city?: string;
    price?: { min: number; max: number };
    type?: string;
    category?: string;
  }) => {
    await delay(1200);
    // Simple mock filter based on city
    let filteredProps = mockProperties;
    if (data.city) {
      filteredProps = mockProperties.filter((p) =>
        p.location.toLowerCase().includes(data.city!.toLowerCase()),
      );
    }
    return {
      data: {
        success: true,
        properties: filteredProps,
        analysis: mockAiAnalysis,
      },
    };
  },

  locationTrends: async (city: string) => {
    await delay(1000);
    return {
      data: {
        success: true,
        locations: mockLocationTrends.trends,
        analysis: mockLocationTrends,
      },
    };
  },
};

// Helpers to read/write user API keys in localStorage
export const apiKeyStorage = {
  getGithubKey: () => localStorage.getItem("buildestate_github_key") || "",
  getFirecrawlKey: () =>
    localStorage.getItem("buildestate_firecrawl_key") || "",
  setGithubKey: (key: string) =>
    localStorage.setItem("buildestate_github_key", key),
  setFirecrawlKey: (key: string) =>
    localStorage.setItem("buildestate_firecrawl_key", key),
  hasKeys: () =>
    !!(
      localStorage.getItem("buildestate_github_key") &&
      localStorage.getItem("buildestate_firecrawl_key")
    ),
  clear: () => {
    localStorage.removeItem("buildestate_github_key");
    localStorage.removeItem("buildestate_firecrawl_key");
  },
};

// Contact Form
export const contactAPI = {
  submit: async (data: {
    name: string;
    email: string;
    phone: string;
    message: string;
  }) => {
    await delay(600);
    return {
      data: { success: true, message: "Message sent successfully (mock)" },
    };
  },
};

export default apiClient;
