"use client";

import React, { useEffect, useState } from "react";
import { Zap, Radio, ExternalLink } from "lucide-react";
import { useWebSocket } from "@/components/providers/websocket-provider";

interface TickerItem {
  id: string;
  title: string;
  source: string;
  url: string;
  time: string;
}

const DEFAULT_ITEMS: TickerItem[] = [
  {
    id: "1",
    title: "DeepSeek-V3 Architecture Deep Dive: Multi-Head Latent Attention",
    source: "arXiv Paper",
    url: "https://arxiv.org",
    time: "Just now",
  },
  {
    id: "2",
    title: "Next.js 15 App Router & Server Actions Best Practices",
    source: "Tech Feeds",
    url: "https://nextjs.org",
    time: "2m ago",
  },
  {
    id: "3",
    title: "PyTorch 2.5 Released with Enhanced CUDA FlashAttention-3",
    source: "HackerNews",
    url: "https://news.ycombinator.com",
    time: "5m ago",
  },
  {
    id: "4",
    title: "Google DeepMind Announces Gemini 2.0 Flash Thinking Model",
    source: "Google Blog",
    url: "https://blog.google",
    time: "8m ago",
  },
];

export function LiveTicker() {
  const { isConnected, isIngesting, lastEvent } = useWebSocket();
  const [mounted, setMounted] = useState(false);
  const [items, setItems] = useState<TickerItem[]>(DEFAULT_ITEMS);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (lastEvent?.type === "feed_item_new" && lastEvent.data) {
      const newItem: TickerItem = {
        id: Math.random().toString(),
        title: lastEvent.data.title || "New Intelligence Update",
        source: lastEvent.data.source || "Live Stream",
        url: lastEvent.data.url || "#",
        time: "Just now",
      };
      setItems((prev) => [newItem, ...prev.slice(0, 9)]);
    }
  }, [lastEvent]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [items.length]);

  const activeItem = items[currentIndex] || DEFAULT_ITEMS[0];

  if (!mounted) return null;

  return (
    <div className="glass rounded-2xl p-3 flex items-center justify-between border border-pink-200/60 dark:border-pink-900/40 bg-gradient-to-r from-pink-50/80 via-purple-50/40 to-pink-50/80 dark:from-pink-950/20 dark:via-purple-950/20 dark:to-pink-950/20 shadow-sm">
      <div className="flex items-center gap-3 overflow-hidden">
        <div className="flex items-center gap-2 rounded-xl bg-pink-500/10 px-3 py-1 text-xs font-bold text-pink-600 dark:text-pink-400 shrink-0">
          <Radio size={14} className="animate-pulse text-pink-500" />
          <span>LIVE STREAM</span>
        </div>

        <div className="flex items-center gap-2 truncate text-xs font-medium">
          <span className="rounded-md bg-white/80 dark:bg-gray-800 px-2 py-0.5 text-[11px] font-semibold text-purple-600 dark:text-purple-300 border border-purple-200 dark:border-purple-800 shrink-0">
            {activeItem.source}
          </span>
          <a
            href={activeItem.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline text-gray-800 dark:text-gray-200 truncate flex items-center gap-1"
          >
            {activeItem.title}
          </a>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0 ml-4">
        <span className="text-[11px] text-muted-foreground hidden sm:inline">
          {activeItem.time}
        </span>
        <div className="flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400 font-semibold">
          <div className={`h-2 w-2 rounded-full ${isConnected ? "bg-green-500 animate-ping" : "bg-amber-500"}`} />
          <span className="hidden md:inline">{isConnected ? (isIngesting ? "INGESTING..." : "LIVE") : "RECONNECTING"}</span>
        </div>
      </div>
    </div>
  );
}
