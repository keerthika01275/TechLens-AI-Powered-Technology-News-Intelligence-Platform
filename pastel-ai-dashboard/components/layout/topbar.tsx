"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Search,
  Moon,
  Sun,
  RefreshCw,
  LogOut,
  LogIn,
  X,
  Sparkles,
  BookOpen,
  FileText,
  GitBranch,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/auth-context";
import { useWebSocket } from "@/components/providers/websocket-provider";
import { triggerNewsCollection, globalSearch } from "@/lib/api";
import { toast } from "sonner";

export function Topbar() {
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();
  const { isConnected, isIngesting, notifications, clearNotifications } = useWebSocket();
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);

    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchDropdown(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotificationsDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Debounced search effect
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults(null);
      setShowSearchDropdown(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await globalSearch(searchQuery.trim());
        setSearchResults(res);
        setShowSearchDropdown(true);
      } catch (e) {
        console.error("Search failed:", e);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSync = async () => {
    try {
      setSyncing(true);
      toast.info("Triggering Live Technology Intelligence Feeds...");
      const res = await triggerNewsCollection();
      toast.success(
        `Feeds Synced! ${res.data?.new_articles || 0} articles, ${res.data?.new_research_papers || 0} papers added.`
      );
    } catch (e: any) {
      toast.error(e.message || "Failed to trigger news collection");
    } finally {
      setSyncing(false);
    }
  };

  if (!mounted) return null;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="glass flex items-center justify-between rounded-[28px] px-6 py-4 z-30 relative"
    >
      {/* Search Bar with Instant Results Dropdown */}
      <div ref={searchRef} className="relative w-[360px]">
        <div className="flex items-center gap-3 rounded-2xl border border-pink-200 bg-white/70 dark:bg-gray-800/70 px-4 py-2.5">
          <Search size={18} className="text-pink-500 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Real-time search technologies, papers, news..."
            className="w-full bg-transparent outline-none text-sm dark:text-white"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery("");
                setShowSearchDropdown(false);
              }}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Live Search Results Dropdown */}
        <AnimatePresence>
          {showSearchDropdown && searchResults && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute left-0 right-0 top-14 z-50 glass rounded-2xl p-4 shadow-xl border border-pink-200 dark:border-pink-900 max-h-[400px] overflow-y-auto space-y-4"
            >
              {isSearching ? (
                <div className="text-xs text-center py-4 text-muted-foreground">Searching TechLens Intelligence...</div>
              ) : (
                <>
                  {/* Technologies */}
                  {searchResults.technologies?.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold text-pink-600 dark:text-pink-400 flex items-center gap-1 mb-2">
                        <Sparkles size={14} /> Technologies ({searchResults.technologies.length})
                      </h4>
                      <div className="space-y-1">
                        {searchResults.technologies.map((tech: any) => (
                          <Link
                            key={tech.id}
                            href={`/technologies/${tech.id}`}
                            onClick={() => setShowSearchDropdown(false)}
                            className="block rounded-xl p-2 hover:bg-pink-50 dark:hover:bg-pink-950/40 text-xs font-medium truncate"
                          >
                            {tech.name} <span className="text-[10px] text-muted-foreground">({tech.category})</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Articles */}
                  {searchResults.articles?.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold text-purple-600 dark:text-purple-400 flex items-center gap-1 mb-2">
                        <FileText size={14} /> News Articles ({searchResults.articles.length})
                      </h4>
                      <div className="space-y-1">
                        {searchResults.articles.slice(0, 3).map((art: any) => (
                          <a
                            key={art.id}
                            href={art.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block rounded-xl p-2 hover:bg-purple-50 dark:hover:bg-purple-950/40 text-xs truncate"
                          >
                            <span className="font-semibold text-gray-800 dark:text-gray-200">{art.title}</span>
                            <span className="block text-[10px] text-muted-foreground">{art.source}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Papers */}
                  {searchResults.research_papers?.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 mb-2">
                        <BookOpen size={14} /> Research Papers ({searchResults.research_papers.length})
                      </h4>
                      <div className="space-y-1">
                        {searchResults.research_papers.slice(0, 3).map((paper: any) => (
                          <a
                            key={paper.id}
                            href={paper.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block rounded-xl p-2 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-xs truncate"
                          >
                            <span className="font-semibold text-gray-800 dark:text-gray-200">{paper.title}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* GitHub Projects */}
                  {searchResults.github_projects?.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mb-2">
                        <GitBranch size={14} /> GitHub Repos ({searchResults.github_projects.length})
                      </h4>
                      <div className="space-y-1">
                        {searchResults.github_projects.slice(0, 3).map((repo: any) => (
                          <a
                            key={repo.id}
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block rounded-xl p-2 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-xs truncate"
                          >
                            <span className="font-semibold text-gray-800 dark:text-gray-200">{repo.name}</span>
                            <span className="block text-[10px] text-muted-foreground">⭐ {repo.stars} stars</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults.technologies?.length === 0 &&
                    searchResults.articles?.length === 0 &&
                    searchResults.research_papers?.length === 0 && (
                      <div className="text-xs text-center py-4 text-muted-foreground">
                        No intelligence items matched "{searchQuery}"
                      </div>
                    )}
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {/* Trigger Sync Button */}
        <button
          onClick={handleSync}
          disabled={syncing || isIngesting}
          title="Sync Technology News & Research Feeds"
          className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 px-4 py-2.5 text-xs font-medium text-white shadow-md hover:scale-105 transition-all disabled:opacity-50"
        >
          <RefreshCw size={14} className={syncing || isIngesting ? "animate-spin" : ""} />
          <span>{syncing || isIngesting ? "Syncing Live..." : "Sync Intelligence"}</span>
        </button>

        {/* Notifications Dropdown */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => setShowNotificationsDropdown(!showNotificationsDropdown)}
            className="glass rounded-2xl p-3 hover:scale-105 transition-all relative"
            title="Real-Time Notifications"
          >
            <Bell size={18} />
            {notifications.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-pink-500 text-[10px] font-bold text-white shadow-sm">
                {notifications.length}
              </span>
            )}
          </button>

          <AnimatePresence>
            {showNotificationsDropdown && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 top-14 z-50 glass w-80 rounded-2xl p-4 shadow-xl border border-pink-200 dark:border-pink-900 max-h-96 overflow-y-auto"
              >
                <div className="flex items-center justify-between border-b border-pink-100 dark:border-pink-900/40 pb-2 mb-3">
                  <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200">Real-Time Notifications</h4>
                  {notifications.length > 0 && (
                    <button
                      onClick={clearNotifications}
                      className="text-[10px] text-pink-500 hover:underline font-medium"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {notifications.length === 0 ? (
                  <p className="text-xs text-center py-6 text-muted-foreground">No recent notifications</p>
                ) : (
                  <div className="space-y-2">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className="rounded-xl bg-white/60 dark:bg-gray-800/60 p-2.5 text-xs border border-pink-100/50 dark:border-pink-950/40"
                      >
                        <div className="flex items-center justify-between font-semibold">
                          <span className="text-pink-600 dark:text-pink-300">{n.title}</span>
                          <span className="text-[10px] text-muted-foreground">{n.timestamp}</span>
                        </div>
                        <p className="mt-1 text-[11px] text-muted-foreground">{n.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="glass rounded-2xl p-3 hover:scale-105 transition-all"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* User Profile / Login */}
        {user ? (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3 rounded-2xl bg-white/70 dark:bg-gray-800/70 px-4 py-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-pink-500 text-xs font-bold text-white">
                {user.full_name[0]?.toUpperCase() || "U"}
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold">{user.full_name}</p>
                <p className="text-[10px] text-[var(--text-secondary)]">{user.role}</p>
              </div>
            </div>
            <button
              onClick={logout}
              title="Logout"
              className="glass rounded-2xl p-3 text-red-500 hover:scale-105 transition-all"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-2xl border border-pink-300 px-4 py-2.5 text-xs font-semibold text-pink-600 hover:bg-pink-50 transition-all dark:hover:bg-pink-950/40"
          >
            <LogIn size={14} />
            <span>Login / Register</span>
          </Link>
        )}
      </div>
    </motion.header>
  );
}