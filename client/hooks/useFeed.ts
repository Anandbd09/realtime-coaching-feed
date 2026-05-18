"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { feedApi } from "../services/api";
import { Feed } from "../types";

interface UseFeedReturn {
  feeds: Feed[];
  isLoading: boolean;
  error: string | null;
  hasMore: boolean;
  loadMore: () => void;
  prependFeed: (feed: Feed) => void;
  refresh: () => void;
}

export const useFeed = (): UseFeedReturn => {
  const [feeds, setFeeds] = useState<Feed[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const seenIds = useRef<Set<string>>(new Set());

  const fetchFeeds = useCallback(async (pageNum: number, reset = false) => {
    try {
      setIsLoading(true);
      setError(null);
      const result = await feedApi.getFeeds(pageNum, 10);

      if (result.success && result.data) {
        const newFeeds = result.data.filter((f) => !seenIds.current.has(f._id));
        newFeeds.forEach((f) => seenIds.current.add(f._id));

        setFeeds((prev) => (reset ? newFeeds : [...prev, ...newFeeds]));
        setHasMore(pageNum < result.totalPages);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to load feeds";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFeeds(1, true);
  }, [fetchFeeds]);

  const loadMore = useCallback(() => {
    if (!isLoading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchFeeds(nextPage);
    }
  }, [isLoading, hasMore, page, fetchFeeds]);

  const prependFeed = useCallback((feed: Feed) => {
    if (seenIds.current.has(feed._id)) return;
    seenIds.current.add(feed._id);
    setFeeds((prev) => [feed, ...prev]);
  }, []);

  const refresh = useCallback(() => {
    seenIds.current.clear();
    setPage(1);
    fetchFeeds(1, true);
  }, [fetchFeeds]);

  return { feeds, isLoading, error, hasMore, loadMore, prependFeed, refresh };
};
