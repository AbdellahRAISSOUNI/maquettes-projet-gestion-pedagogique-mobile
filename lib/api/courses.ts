/**
 * Courses/Modules API functions
 */

import { apiClient } from "./client";
import type { Module, Formation, PaginatedResponse } from "@/lib/types";

export const coursesApi = {
  getModules: async (params?: {
    page?: number;
    limit?: number;
    formationId?: string;
    status?: string;
  }) => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append("page", params.page.toString());
    if (params?.limit) queryParams.append("limit", params.limit.toString());
    if (params?.formationId) queryParams.append("formationId", params.formationId);
    if (params?.status) queryParams.append("status", params.status);
    
    const query = queryParams.toString();
    return apiClient.get<PaginatedResponse<Module>>(
      `/courses/modules${query ? `?${query}` : ""}`
    );
  },

  getModule: async (id: string) => {
    return apiClient.get<Module>(`/courses/modules/${id}`);
  },

  createModule: async (module: Partial<Module>) => {
    return apiClient.post<Module>("/courses/modules", module);
  },

  updateModule: async (id: string, module: Partial<Module>) => {
    return apiClient.put<Module>(`/courses/modules/${id}`, module);
  },

  deleteModule: async (id: string) => {
    return apiClient.delete(`/courses/modules/${id}`);
  },

  getFormations: async (params?: {
    page?: number;
    limit?: number;
    type?: string;
    status?: string;
  }) => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append("page", params.page.toString());
    if (params?.limit) queryParams.append("limit", params.limit.toString());
    if (params?.type) queryParams.append("type", params.type);
    if (params?.status) queryParams.append("status", params.status);
    
    const query = queryParams.toString();
    return apiClient.get<PaginatedResponse<Formation>>(
      `/courses/formations${query ? `?${query}` : ""}`
    );
  },

  getFormation: async (id: string) => {
    return apiClient.get<Formation>(`/courses/formations/${id}`);
  },

  createFormation: async (formation: Partial<Formation>) => {
    return apiClient.post<Formation>("/courses/formations", formation);
  },

  updateFormation: async (id: string, formation: Partial<Formation>) => {
    return apiClient.put<Formation>(`/courses/formations/${id}`, formation);
  },

  deleteFormation: async (id: string) => {
    return apiClient.delete(`/courses/formations/${id}`);
  },
};

