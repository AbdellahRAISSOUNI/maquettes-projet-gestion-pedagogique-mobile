/**
 * Meetings (Reunions) API functions
 */

import { apiClient } from "./client";
import type { Reunion, PaginatedResponse } from "@/lib/types";

export const meetingsApi = {
  getMeetings: async (params?: {
    page?: number;
    limit?: number;
    type?: string;
    status?: string;
    dateFrom?: string;
    dateTo?: string;
  }) => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append("page", params.page.toString());
    if (params?.limit) queryParams.append("limit", params.limit.toString());
    if (params?.type) queryParams.append("type", params.type);
    if (params?.status) queryParams.append("status", params.status);
    if (params?.dateFrom) queryParams.append("dateFrom", params.dateFrom);
    if (params?.dateTo) queryParams.append("dateTo", params.dateTo);
    
    const query = queryParams.toString();
    return apiClient.get<PaginatedResponse<Reunion>>(
      `/meetings${query ? `?${query}` : ""}`
    );
  },

  getMeeting: async (id: string) => {
    return apiClient.get<Reunion>(`/meetings/${id}`);
  },

  createMeeting: async (meeting: Partial<Reunion>) => {
    return apiClient.post<Reunion>("/meetings", meeting);
  },

  updateMeeting: async (id: string, meeting: Partial<Reunion>) => {
    return apiClient.put<Reunion>(`/meetings/${id}`, meeting);
  },

  deleteMeeting: async (id: string) => {
    return apiClient.delete(`/meetings/${id}`);
  },

  addParticipant: async (meetingId: string, userId: string) => {
    return apiClient.post(`/meetings/${meetingId}/participants`, { userId });
  },

  removeParticipant: async (meetingId: string, userId: string) => {
    return apiClient.delete(`/meetings/${meetingId}/participants/${userId}`);
  },

  updateStatus: async (meetingId: string, status: string) => {
    return apiClient.patch(`/meetings/${meetingId}/status`, { status });
  },
};

