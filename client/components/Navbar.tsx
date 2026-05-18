"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export const Navbar = () => {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-ink-900/90 backdrop-blur-xl">
      <div className="border-b border-ink-700/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-signal to-pulse flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="font-display font-bold text-ink-50 text-lg tracking-tight">
                Coach<span className="text-pulse">Feed</span>
              </span>
            </Link>

            {/* Nav links */}
            <nav className="flex items-center gap-1">
              {[
                { href: "/", label: "Feed" },
                { href: "/admin", label: "Admin" },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={clsx(
                    "px-4 py-2 rounded-xl text-sm font-medium font-body transition-all duration-200",
                    pathname === href
                      ? "bg-pulse/10 text-pulse border border-pulse/20"
                      : "text-ink-300 hover:text-ink-50 hover:bg-ink-700/80"
                  )}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
      {/* Gradient accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-pulse/25 to-transparent" />
    </header>
  );
};
