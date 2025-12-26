/**
 * Schedules (EmploiDuTemps) API functions
 */

import { apiClient } from "./client";
import type { EmploiDuTemps, PaginatedResponse } from "@/lib/types";

export const schedulesApi = {
  getSchedules: async (params?: {
    page?: number;
    limit?: number;
    moduleId?: string;
    professeurId?: string;
    jour?: string;
  }) => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append("page", params.page.toString());
    if (params?.limit) queryParams.append("limit", params.limit.toString());
    if (params?.moduleId) queryParams.append("moduleId", params.moduleId);
    if (params?.professeurId) queryParams.append("professeurId", params.professeurId);
    if (params?.jour) queryParams.append("jour", params.jour);
    
    const query = queryParams.toString();
    return apiClient.get<PaginatedResponse<EmploiDuTemps>>(
      `/schedules${query ? `?${query}` : ""}`
    );
  },

  getSchedule: async (id: string) => {
    return apiClient.get<EmploiDuTemps>(`/schedules/${id}`);
  },

  createSchedule: async (schedule: Partial<EmploiDuTemps>) => {
    return apiClient.post<EmploiDuTemps>("/schedules", schedule);
  },

  updateSchedule: async (id: string, schedule: Partial<EmploiDuTemps>) => {
    return apiClient.put<EmploiDuTemps>(`/schedules/${id}`, schedule);
  },

  deleteSchedule: async (id: string) => {
    return apiClient.delete(`/schedules/${id}`);
  },

  getSchedulesByWeek: async (weekStart: string) => {
    return apiClient.get<EmploiDuTemps[]>(`/schedules/week/${weekStart}`);
  },
};

