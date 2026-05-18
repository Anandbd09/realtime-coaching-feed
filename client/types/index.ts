export interface Feed {
  _id: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedFeedResponse extends ApiResponse<Feed[]> {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreateFeedPayload {
  title: string;
  description: string;
}
