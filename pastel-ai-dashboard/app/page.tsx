"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { LiveTicker } from "@/components/dashboard/live-ticker";
import { TechnologyList } from "@/components/dashboard/technology-list";
import { StatsCard } from "@/components/cards/stats-card";
import { AnalyticsChart } from "@/components/charts/analytics-chart";
import { fetchNews, fetchBookmarks, addBookmark, removeBookmark, summarizeText, fetchHealth } from "@/lib/api";
import { useWebSocket } from "@/components/providers/websocket-provider";
import {
  Sparkles,
  Activity,
  Layers,
  ExternalLink,
  Bookmark as BookmarkIcon,
  Bot,
  X,
  Filter,
  CheckCircle,
  Clock,
  Newspaper,
  BookOpen,
  User,
  ArrowRight,
  Info,
} from "lucide-react";
import { toast } from "sonner";

export default function Home() {
  const queryClient = useQueryClient();
  const { isConnected, isIngesting } = useWebSocket();

  // News source filter
  const [selectedSource, setSelectedSource] = useState<string>("all");
  
  // Full Reader Modal State
  const [activeArticle, setActiveArticle] = useState<any>(null);
  const [aiSummary, setAiSummary] = useState<string>("");
  const [isSummarizing, setIsSummarizing] = useState<boolean>(false);

  // Backend Health
  const [healthStatus, setHealthStatus] = useState("connected");

  useEffect(() => {
    fetchHealth()
      .then((h) => setHealthStatus(h.status || "healthy"))
      .catch(() => setHealthStatus("offline mode"));
  }, []);

  // Fetch live articles
  const { data: articles, isLoading: isArticlesLoading } = useQuery({
    queryKey: ["news-articles", selectedSource],
    queryFn: () => fetchNews(selectedSource === "all" ? undefined : selectedSource),
    refetchInterval: 15000,
  });

  // Fetch bookmarks
  const { data: bookmarks } = useQuery({
    queryKey: ["bookmarks"],
    queryFn: fetchBookmarks,
  });

  const bookmarkedIds = new Set(bookmarks?.map((b: any) => b.id) || []);

  // Bookmark Mutations
  const addBookmarkMutation = useMutation({
    mutationFn: (id: number) => addBookmark(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
      toast.success("Article saved to bookmarks!");
    },
    onError: () => toast.error("Please login to bookmark articles."),
  });

  const removeBookmarkMutation = useMutation({
    mutationFn: (id: number) => removeBookmark(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
      toast.success("Bookmark removed!");
    },
  });

  const handleToggleBookmark = (e: React.MouseEvent, article: any) => {
    e.stopPropagation();
    if (bookmarkedIds.has(article.id)) {
      removeBookmarkMutation.mutate(article.id);
    } else {
      addBookmarkMutation.mutate(article.id);
    }
  };

  // Open Full Detail Modal
  const handleOpenReaderModal = (article: any) => {
    setActiveArticle(article);
    setAiSummary("");
  };

  // AI Summarize handler inside Modal
  const handleGenerateSummary = async () => {
    if (!activeArticle) return;
    setIsSummarizing(true);
    try {
      const contentToSummarize = activeArticle.content || activeArticle.description || activeArticle.title;
      const res = await summarizeText(contentToSummarize);
      setAiSummary(res.summary);
    } catch (e: any) {
      toast.error("AI Summarizer fallback failed");
      setAiSummary("• Error generating summary. Please try again.");
    } finally {
      setIsSummarizing(false);
    }
  };

  const sources = [
    { id: "all", name: "All Feeds" },
    { id: "HackerNews", name: "HackerNews" },
    { id: "Google", name: "Google Blog" },
    { id: "AWS", name: "AWS ML" },
    { id: "Cloudflare", name: "Cloudflare" },
    { id: "Microsoft", name: "MS Research" },
  ];

  return (
    <main className="flex min-h-screen">
      <Sidebar />

      <section className="flex-1 p-6">
        <div className="flex flex-col gap-6">
          <Topbar />
          <LiveTicker />

          <div className="glass rounded-[32px] p-8 min-h-[calc(100vh-140px)]">
            {/* Header Banner */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-gradient flex items-center gap-3">
                  TechLens Real-Time Intelligence
                </h1>
                <p className="mt-3 max-w-3xl text-base md:text-lg text-[var(--text-secondary)]">
                  Live aggregated technology trends, arXiv preprints, GitHub code metrics, and instant AI summaries.
                </p>
              </div>

              <div className="inline-flex items-center gap-3 rounded-2xl border border-pink-200 bg-pink-50 px-5 py-2.5 dark:bg-pink-900/30 dark:border-pink-800 shrink-0">
                <div className={`h-3 w-3 rounded-full ${isConnected ? "bg-green-500 animate-pulse" : "bg-amber-500"}`} />
                <p className="text-xs font-semibold">
                  Backend Engine:
                  <span className="ml-2 text-pink-600 dark:text-pink-300 capitalize">
                    {healthStatus} {isConnected ? "(WS Active)" : ""}
                  </span>
                </p>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
              <StatsCard
                title="Trending Domains"
                value="6 Tech Verticals"
                change="Live tracking"
                icon="trending"
              />
              <StatsCard
                title="AI Intelligence Engine"
                value="Qwen 2.5:3b"
                change="Ollama / Resilient"
                icon="brain"
              />
              <StatsCard
                title="Live News Stream"
                value={`${articles?.length || 0} Articles`}
                change="Aggregated real-time"
                icon="book"
              />
              <StatsCard
                title="Intelligence Status"
                value={isIngesting ? "Syncing..." : "Live Active"}
                change="Auto-refreshing"
                icon="activity"
              />
            </div>

            {/* Live News Articles Section */}
            <section className="mt-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Newspaper className="text-pink-500" /> Live Technology News Feed
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Click any news card to view full intelligence details, takeaways, and AI analysis.
                  </p>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap items-center gap-2">
                  <Filter size={14} className="text-pink-500" />
                  {sources.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedSource(s.id)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                        selectedSource === s.id
                          ? "bg-pink-500 text-white shadow-sm"
                          : "glass text-gray-700 dark:text-gray-300 hover:text-pink-500"
                      }`}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* News Articles Grid */}
              {isArticlesLoading ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="glass rounded-3xl p-6 h-48 animate-pulse bg-white/40 dark:bg-gray-800/40" />
                  ))}
                </div>
              ) : !articles || articles.length === 0 ? (
                <div className="rounded-3xl glass p-8 text-center text-muted-foreground">
                  No articles found for this feed filter. Click <strong>Sync Intelligence</strong> in the topbar to fetch live feeds!
                </div>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {articles.map((art: any) => {
                    const isBookmarked = bookmarkedIds.has(art.id);
                    return (
                      <div
                        key={art.id}
                        onClick={() => handleOpenReaderModal(art)}
                        className="glass rounded-3xl p-6 flex flex-col justify-between hover:scale-[1.02] cursor-pointer transition-all border border-pink-100/60 dark:border-pink-900/30 shadow-sm group"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-full bg-pink-100 px-3 py-1 text-[11px] font-semibold text-pink-600 dark:bg-pink-900/40 dark:text-pink-300">
                              {art.source}
                            </span>
                            <button
                              onClick={(e) => handleToggleBookmark(e, art)}
                              title={isBookmarked ? "Remove Bookmark" : "Save Bookmark"}
                              className={`rounded-xl p-2 transition-all ${
                                isBookmarked
                                  ? "bg-pink-500 text-white"
                                  : "glass text-gray-500 hover:text-pink-500"
                              }`}
                            >
                              <BookmarkIcon size={14} fill={isBookmarked ? "currentColor" : "none"} />
                            </button>
                          </div>

                          <h3 className="mt-4 text-lg font-bold text-gray-900 dark:text-white line-clamp-2 leading-snug group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
                            {art.title}
                          </h3>

                          <p className="mt-2 text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                            {art.description || "No description provided."}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-pink-100 dark:border-pink-900/30 flex items-center justify-between">
                          <span className="flex items-center gap-1 text-xs font-semibold text-pink-600 dark:text-pink-400 group-hover:underline">
                            Read Intelligence <ArrowRight size={13} />
                          </span>

                          <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                            <Clock size={12} />
                            {art.published_at ? new Date(art.published_at).toLocaleDateString() : "Live"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Technology Domain Landscape */}
            <section className="mt-12">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Layers className="text-pink-500" /> Technology Domain Landscape
                  </h2>
                  <p className="text-muted-foreground">
                    Live technology trend scores from TechLens API
                  </p>
                </div>
              </div>

              <TechnologyList />
            </section>

            {/* Charts & Feed Activity */}
            <div className="mt-10 grid grid-cols-1 gap-6 xl:grid-cols-3">
              <div className="xl:col-span-2">
                <AnalyticsChart />
              </div>

              <div className="glass rounded-[32px] p-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Activity className="text-pink-500" /> Live Feed Telemetry
                </h2>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="mt-1.5 h-3 w-3 rounded-full bg-pink-500 animate-ping" />
                    <div>
                      <p className="font-medium text-sm">HackerNews & RSS Aggregator</p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Real-time polling active across Google, AWS, MS Blogs
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="mt-1.5 h-3 w-3 rounded-full bg-purple-400" />
                    <div>
                      <p className="font-medium text-sm">arXiv Research Ingestion</p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Deep Learning, Transformer, and Quantum preprints
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="mt-1.5 h-3 w-3 rounded-full bg-indigo-400" />
                    <div>
                      <p className="font-medium text-sm">GitHub Trending Tracker</p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Star momentum and repository language metrics
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL INTELLIGENCE READER MODAL */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="glass w-full max-w-3xl rounded-3xl p-8 shadow-2xl border border-pink-200 dark:border-pink-900 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute top-5 right-5 rounded-2xl p-2.5 text-gray-500 hover:text-pink-500 glass"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold text-pink-600 dark:text-pink-400">
              <BookOpen size={16} /> TECHLENS FULL INTELLIGENCE READER
            </div>

            <div className="mt-3 flex items-center gap-3">
              <span className="rounded-full bg-pink-100 px-3.5 py-1 text-xs font-semibold text-pink-600 dark:bg-pink-900/40 dark:text-pink-300">
                {activeArticle.source}
              </span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <User size={13} /> {activeArticle.author || "TechLens Analyst"}
              </span>
            </div>

            <h2 className="mt-4 text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-tight pr-10">
              {activeArticle.title}
            </h2>

            {/* Complete Content Section */}
            <div className="mt-6 rounded-2xl bg-white/70 dark:bg-gray-900/70 p-6 border border-pink-100 dark:border-pink-900/30 space-y-4">
              <h4 className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                Full Article Overview & Analysis
              </h4>
              <p className="text-sm leading-relaxed text-gray-800 dark:text-gray-200">
                {activeArticle.content || activeArticle.description}
              </p>
            </div>

            {/* AI Executive Summary Box if generated */}
            {aiSummary && (
              <div className="mt-6 rounded-2xl bg-pink-50/80 dark:bg-pink-950/40 p-6 border border-pink-200 dark:border-pink-800">
                <div className="flex items-center gap-2 text-xs font-bold text-pink-600 dark:text-pink-400 mb-2">
                  <Sparkles size={16} /> AI EXECUTIVE SUMMARY BULLETS
                </div>
                <div className="whitespace-pre-wrap text-sm leading-relaxed text-gray-800 dark:text-gray-200">
                  {aiSummary}
                </div>
              </div>
            )}

            {/* Actions Bar */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-pink-100 dark:border-pink-900/30">
              <button
                onClick={handleGenerateSummary}
                disabled={isSummarizing}
                className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-3 text-xs font-semibold text-white shadow-md hover:scale-105 transition-all disabled:opacity-50 w-full sm:w-auto"
              >
                <Bot size={16} />
                <span>{isSummarizing ? "Analyzing..." : "Generate AI Executive Summary"}</span>
              </button>

              <a
                href={activeArticle.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-2xl border border-pink-300 px-5 py-3 text-xs font-semibold text-pink-600 dark:text-pink-300 hover:bg-pink-50 transition-all w-full sm:w-auto justify-center"
              >
                <span>Read Full Original Article</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}