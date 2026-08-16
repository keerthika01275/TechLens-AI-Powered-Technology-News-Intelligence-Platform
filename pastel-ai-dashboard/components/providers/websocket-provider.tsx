"use client";

import React, { createContext, useContext, useEffect, useState, useRef } from "react";
import { toast } from "sonner";

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: "info" | "success" | "warning";
}

interface WebSocketContextType {
  isConnected: boolean;
  lastEvent: any;
  isIngesting: boolean;
  notifications: NotificationItem[];
  clearNotifications: () => void;
}

const WebSocketContext = createContext<WebSocketContextType>({
  isConnected: false,
  lastEvent: null,
  isIngesting: false,
  notifications: [],
  clearNotifications: () => {},
});

const WS_URL = "ws://127.0.0.1:8000/ws/live";

export function WebSocketProvider({ children }: { children: React.ReactNode }) {
  const [isConnected, setIsConnected] = useState(false);
  const [lastEvent, setLastEvent] = useState<any>(null);
  const [isIngesting, setIsIngesting] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimerRef = useRef<NodeJS.Timeout | null>(null);

  const connect = () => {
    try {
      const ws = new WebSocket(WS_URL);
      wsRef.current = ws;

      ws.onopen = () => {
        setIsConnected(true);
        console.log("Connected to TechLens Real-Time WebSocket server.");
      };

      ws.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          setLastEvent(payload);

          if (payload.type === "ingestion_started") {
            setIsIngesting(true);
            toast.info("Real-time intelligence feed aggregation started...");
            addNotification("Feed Ingestion Started", payload.data?.message || "Collecting news & research", "info");
          } else if (payload.type === "ingestion_completed") {
            setIsIngesting(false);
            const { new_articles = 0, new_research_papers = 0, new_github_projects = 0 } = payload.data || {};
            toast.success(`Feed updated! +${new_articles} news, +${new_research_papers} papers, +${new_github_projects} repos`);
            addNotification(
              "Intelligence Sync Completed",
              `Added ${new_articles} news items, ${new_research_papers} preprints, and ${new_github_projects} repos.`,
              "success"
            );
          } else if (payload.type === "feed_item_new") {
            addNotification("New Content Ingested", payload.data?.title || "New tech update available", "info");
          }
        } catch (e) {
          console.error("Error parsing WebSocket event data:", e);
        }
      };

      ws.onerror = () => {
        setIsConnected(false);
      };

      ws.onclose = () => {
        setIsConnected(false);
        // Attempt automatic reconnection every 4 seconds
        reconnectTimerRef.current = setTimeout(() => {
          connect();
        }, 4000);
      };
    } catch (e) {
      setIsConnected(false);
      reconnectTimerRef.current = setTimeout(() => {
        connect();
      }, 4000);
    }
  };

  const addNotification = (title: string, message: string, type: "info" | "success" | "warning") => {
    const newItem: NotificationItem = {
      id: Math.random().toString(36).substring(2, 9),
      title,
      message,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      type,
    };
    setNotifications((prev) => [newItem, ...prev.slice(0, 19)]);
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  useEffect(() => {
    connect();

    return () => {
      if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current);
      if (wsRef.current) wsRef.current.close();
    };
  }, []);

  return (
    <WebSocketContext.Provider
      value={{
        isConnected,
        lastEvent,
        isIngesting,
        notifications,
        clearNotifications,
      }}
    >
      {children}
    </WebSocketContext.Provider>
  );
}

export function useWebSocket() {
  return useContext(WebSocketContext);
}
