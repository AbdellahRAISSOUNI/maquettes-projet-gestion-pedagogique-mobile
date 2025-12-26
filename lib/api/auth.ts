/**
 * Authentication API functions
 */

import { apiClient } from "./client";
import type { LoginCredentials, AuthResponse, User } from "@/lib/types";

export const authApi = {
  login: async (credentials: LoginCredentials) => {
    const response = await apiClient.post<AuthResponse>("/auth/login", credentials);
    if (response.success && response.data) {
      apiClient.setToken(response.data.token);
    }
    return response;
  },

  logout: async () => {
    await apiClient.post("/auth/logout");
    apiClient.setToken(null);
  },

  getCurrentUser: async () => {
    return apiClient.get<User>("/auth/me");
  },

  refreshToken: async () => {
    return apiClient.post<AuthResponse>("/auth/refresh");
  },
};

