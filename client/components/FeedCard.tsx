"use client";

import { Feed } from "../types";
import { formatDistanceToNow } from "date-fns";
import clsx from "clsx";

interface FeedCardProps {
  feed: Feed;
  isNew?: boolean;
  index?: number;
}

export const FeedCard = ({ feed, isNew = false, index = 0 }: FeedCardProps) => {
  const timeAgo = formatDistanceToNow(new Date(feed.createdAt), { addSuffix: true });

  return (
    <article
      className={clsx(
        "group relative rounded-2xl border transition-all duration-300 overflow-hidden",
        "bg-ink-800 border-ink-700",
        "hover:border-pulse/30 hover:-translate-y-1",
        "hover:shadow-[0_8px_40px_rgba(0,217,166,0.1)]",
        isNew && "animate-slide-in border-pulse/40 shadow-[0_4px_24px_rgba(0,217,166,0.12)]"
      )}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Left accent bar */}
      <div
        className={clsx(
          "absolute left-0 inset-y-0 w-[3px] transition-all duration-300",
          isNew
            ? "bg-gradient-to-b from-pulse via-pulse-dark to-pulse/40"
            : "opacity-0 group-hover:opacity-100 bg-gradient-to-b from-pulse/70 via-pulse/40 to-pulse/10"
        )}
      />

      {/* Live badge */}
      {isNew && (
        <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-pulse/15 border border-pulse/30 px-2.5 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-pulse animate-pulse-dot" />
          <span className="text-[10px] font-bold font-mono tracking-widest text-pulse uppercase">
            Live
          </span>
        </div>
      )}

      <div className="p-6 pl-7">
        {/* Title */}
        <h2
          className={clsx(
            "font-display text-lg font-semibold leading-snug line-clamp-2 transition-colors duration-200 mb-2",
            isNew ? "text-pulse pr-20" : "text-ink-100 group-hover:text-pulse pr-4"
          )}
        >
          {feed.title}
        </h2>

        {/* Description */}
        <p className="font-body text-sm text-ink-300 leading-relaxed line-clamp-3 mb-5">
          {feed.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-ink-700/80">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-signal to-pulse flex items-center justify-center">
              <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
              </svg>
            </div>
            <span className="text-xs font-mono text-ink-400">Coach</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="h-3 w-3 text-ink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <time className="text-xs font-mono text-ink-500" dateTime={feed.createdAt}>
              {timeAgo}
            </time>
          </div>
        </div>
      </div>
    </article>
  );
};
