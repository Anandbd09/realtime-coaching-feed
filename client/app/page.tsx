"use client";

import { useCallback } from "react";
import toast from "react-hot-toast";
import { FeedCard } from "../components/FeedCard";
import { ConnectionStatus } from "../components/ConnectionStatus";
import { LoadingState } from "../components/LoadingState";
import { useFeed } from "../hooks/useFeed";
import { useSocket } from "../hooks/useSocket";
import { Feed } from "../types";

export default function HomePage() {
  const { feeds, isLoading, error, hasMore, loadMore, prependFeed, refresh } = useFeed();

  const handleNewFeed = useCallback(
    (feed: Feed) => {
      prependFeed(feed);
      toast.success(`New update: "${feed.title.slice(0, 40)}${feed.title.length > 40 ? "…" : ""}"`, {
        duration: 4000,
      });
    },
    [prependFeed]
  );

  const { isConnected, isReconnecting } = useSocket(handleNewFeed);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="relative">
        {/* Decorative background glow */}
        <div className="absolute -top-12 -left-12 h-72 w-72 rounded-full bg-pulse/5 blur-3xl pointer-events-none" />
        <div className="absolute -top-4 left-1/3 h-40 w-40 rounded-full bg-signal/3 blur-3xl pointer-events-none" />

        <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ink-50 leading-none">
                Coach<span className="gradient-text">Feed</span>
              </h1>
              <ConnectionStatus isConnected={isConnected} isReconnecting={isReconnecting} />
            </div>
            <p className="font-body text-ink-400 text-sm">
              Real-time coaching updates & insights
            </p>
          </div>

          <button
            onClick={refresh}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-ink-600 text-ink-300 hover:text-ink-50 hover:border-pulse/30 hover:bg-pulse/5 text-sm font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg
              className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      {!isLoading && !error && (
        <div className="flex items-center gap-5 py-3 px-5 rounded-2xl bg-ink-800/80 border border-ink-700 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-pulse/10 border border-pulse/20 flex items-center justify-center shrink-0">
              <svg className="h-3.5 w-3.5 text-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <div>
              <span className="text-sm font-mono font-semibold text-ink-50">{feeds.length}</span>
              <span className="text-xs font-mono text-ink-400 ml-1.5">updates loaded</span>
            </div>
          </div>

          <div className="h-5 w-px bg-ink-700" />

          <div className="flex items-center gap-3">
            <div
              className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 border ${
                isConnected
                  ? "bg-pulse/10 border-pulse/20"
                  : "bg-signal/10 border-signal/20"
              }`}
            >
              <div className={`h-2.5 w-2.5 rounded-full ${isConnected ? "bg-pulse animate-pulse-dot" : "bg-signal"}`} />
            </div>
            <span className="text-xs font-mono text-ink-400">
              {isConnected ? "Live updates active" : "Not receiving live updates"}
            </span>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && !isLoading && (
        <div className="rounded-2xl border border-signal/20 bg-signal/5 p-8 text-center">
          <div className="h-12 w-12 rounded-2xl bg-signal/10 flex items-center justify-center mx-auto mb-4">
            <svg className="h-6 w-6 text-signal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <p className="font-body text-signal font-medium mb-1">Failed to load feeds</p>
          <p className="text-ink-400 text-sm mb-4">{error}</p>
          <button
            onClick={refresh}
            className="px-4 py-2 rounded-xl bg-signal/10 text-signal border border-signal/20 text-sm font-medium hover:bg-signal/20 transition-colors"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Loading State */}
      {isLoading && feeds.length === 0 && <LoadingState />}

      {/* Empty State */}
      {!isLoading && !error && feeds.length === 0 && (
        <div className="rounded-2xl border border-ink-700 bg-ink-800 p-16 text-center">
          <div className="h-16 w-16 rounded-2xl bg-ink-700 flex items-center justify-center mx-auto mb-6">
            <svg className="h-8 w-8 text-ink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
          </div>
          <h3 className="font-display text-xl text-ink-300 mb-2">No updates yet</h3>
          <p className="text-ink-500 text-sm">
            Head to the{" "}
            <a href="/admin" className="text-pulse hover:underline">
              Admin page
            </a>{" "}
            to post the first coaching update.
          </p>
        </div>
      )}

      {/* Feed Grid */}
      {feeds.length > 0 && (
        <>
          {/* Section header */}
          <div className="flex items-center gap-4">
            <h2 className="font-body text-xs font-semibold text-ink-400 uppercase tracking-widest whitespace-nowrap">
              Latest Updates
            </h2>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-ink-700 text-ink-400 border border-ink-600">
              {feeds.length}
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-ink-700 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {feeds.map((feed, index) => (
              <FeedCard
                key={feed._id}
                feed={feed}
                isNew={index === 0 && !isLoading}
                index={index}
              />
            ))}
          </div>

          {/* Load More */}
          {hasMore && (
            <div className="flex justify-center pt-4">
              <button
                onClick={loadMore}
                disabled={isLoading}
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-ink-600 text-ink-300 hover:text-ink-50 hover:border-pulse/30 hover:bg-pulse/5 text-sm font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Loading...
                  </>
                ) : (
                  <>
                    Load more
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
