"use client";

import clsx from "clsx";

interface ConnectionStatusProps {
  isConnected: boolean;
  isReconnecting: boolean;
}

export const ConnectionStatus = ({ isConnected, isReconnecting }: ConnectionStatusProps) => {
  return (
    <div
      className={clsx(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-mono font-medium transition-all duration-300",
        isReconnecting && "bg-gold/10 text-gold border border-gold/20",
        isConnected && !isReconnecting && "bg-pulse/10 text-pulse border border-pulse/20",
        !isConnected && !isReconnecting && "bg-signal/10 text-signal border border-signal/20"
      )}
    >
      <span
        className={clsx(
          "h-2 w-2 rounded-full",
          isReconnecting && "bg-gold animate-pulse",
          isConnected && !isReconnecting && "bg-pulse animate-pulse-dot",
          !isConnected && !isReconnecting && "bg-signal"
        )}
      />
      {isReconnecting ? "Reconnecting..." : isConnected ? "Live" : "Offline"}
    </div>
  );
};
