import { Document } from "mongoose";

export interface IFeed extends Document {
  title: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateFeedDTO {
  title: string;
  description: string;
}

export interface FeedResponse {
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

export interface PaginatedResponse<T> extends ApiResponse<T> {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AppError extends Error {
  statusCode?: number;
  isOperational?: boolean;
}
