"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { connectSocket, disconnectSocket, SOCKET_EVENTS } from "../lib/socket";
import { Feed } from "../types";
import { Socket } from "socket.io-client";

interface UseSocketReturn {
  isConnected: boolean;
  isReconnecting: boolean;
  newFeeds: Feed[];
  clearNewFeeds: () => void;
}

export const useSocket = (onNewFeed: (feed: Feed) => void): UseSocketReturn => {
  const [isConnected, setIsConnected] = useState(false);
  const [isReconnecting, setIsReconnecting] = useState(false);
  const [newFeeds, setNewFeeds] = useState<Feed[]>([]);
  const seenFeedIds = useRef<Set<string>>(new Set());
  const socketRef = useRef<Socket | null>(null);

  const clearNewFeeds = useCallback(() => {
    setNewFeeds([]);
  }, []);

  useEffect(() => {
    const socket = connectSocket();
    socketRef.current = socket;

    const handleConnect = () => {
      setIsConnected(true);
      setIsReconnecting(false);
    };

    const handleDisconnect = () => {
      setIsConnected(false);
    };

    const handleConnectError = () => {
      setIsConnected(false);
    };

    const handleReconnectAttempt = () => {
      setIsReconnecting(true);
    };

    const handleReconnect = () => {
      setIsConnected(true);
      setIsReconnecting(false);
    };

    const handleNewFeed = (feed: Feed) => {
      // Deduplicate by feed ID
      if (seenFeedIds.current.has(feed._id)) return;
      seenFeedIds.current.add(feed._id);

      setNewFeeds((prev) => [feed, ...prev]);
      onNewFeed(feed);
    };

    socket.on(SOCKET_EVENTS.CONNECT, handleConnect);
    socket.on(SOCKET_EVENTS.DISCONNECT, handleDisconnect);
    socket.on(SOCKET_EVENTS.CONNECT_ERROR, handleConnectError);
    socket.on(SOCKET_EVENTS.RECONNECT_ATTEMPT, handleReconnectAttempt);
    socket.on(SOCKET_EVENTS.RECONNECT, handleReconnect);
    socket.on(SOCKET_EVENTS.NEW_FEED, handleNewFeed);

    return () => {
      socket.off(SOCKET_EVENTS.CONNECT, handleConnect);
      socket.off(SOCKET_EVENTS.DISCONNECT, handleDisconnect);
      socket.off(SOCKET_EVENTS.CONNECT_ERROR, handleConnectError);
      socket.off(SOCKET_EVENTS.RECONNECT_ATTEMPT, handleReconnectAttempt);
      socket.off(SOCKET_EVENTS.RECONNECT, handleReconnect);
      socket.off(SOCKET_EVENTS.NEW_FEED, handleNewFeed);
      disconnectSocket();
    };
  }, [onNewFeed]);

  return { isConnected, isReconnecting, newFeeds, clearNewFeeds };
};
