import { PaginatedFeedResponse, CreateFeedPayload, ApiResponse, Feed } from "../types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public data?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE}${endpoint}`;

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new ApiError(
      response.status,
      data.error || data.message || "An error occurred",
      data
    );
  }

  return data as T;
}

export const feedApi = {
  getFeeds: (page = 1, limit = 20): Promise<PaginatedFeedResponse> =>
    request<PaginatedFeedResponse>(`/api/feed?page=${page}&limit=${limit}`),

  createFeed: (payload: CreateFeedPayload): Promise<ApiResponse<Feed>> =>
    request<ApiResponse<Feed>>("/api/feed", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};

export { ApiError };
