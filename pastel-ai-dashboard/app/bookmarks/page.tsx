"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { LiveTicker } from "@/components/dashboard/live-ticker";
import { fetchBookmarks, removeBookmark, summarizeText } from "@/lib/api";
import { Bookmark, ExternalLink, Trash2, Bot, Sparkles, X, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export default function BookmarksPage() {
  const queryClient = useQueryClient();

  // AI Modal State
  const [selectedArticle, setSelectedArticle] = useState<any>(null);
  const [aiSummary, setAiSummary] = useState("");
  const [isSummarizing, setIsSummarizing] = useState(false);

  const { data: bookmarks, isLoading } = useQuery({
    queryKey: ["bookmarks"],
    queryFn: fetchBookmarks,
  });

  const deleteMutation = useMutation({
    mutationFn: (articleId: number) => removeBookmark(articleId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
      toast.success("Bookmark removed!");
    },
    onError: () => {
      toast.error("Failed to remove bookmark");
    },
  });

  const handleSummarizeArticle = async (article: any) => {
    setSelectedArticle(article);
    setAiSummary("");
    setIsSummarizing(true);

    try {
      const res = await summarizeText(article.content || article.description || article.title);
      setAiSummary(res.summary);
    } catch (e: any) {
      toast.error("AI summarization failed");
      setAiSummary("• Error generating summary.");
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <main className="flex min-h-screen">
      <Sidebar />
      <section className="flex-1 p-6">
        <div className="flex flex-col gap-6">
          <Topbar />
          <LiveTicker />

          <div className="glass min-h-[calc(100vh-140px)] rounded-[32px] p-8">
            <div>
              <h1 className="text-4xl font-bold text-gradient flex items-center gap-3">
                <Bookmark className="text-pink-500" /> Bookmarked Intelligence
              </h1>
              <p className="mt-2 text-muted-foreground">
                Your saved technology articles, preprints, and intelligence updates.
              </p>
            </div>

            {isLoading ? (
              <div className="mt-10 text-center text-muted-foreground">Loading bookmarks...</div>
            ) : !bookmarks || bookmarks.length === 0 ? (
              <div className="mt-10 rounded-3xl glass p-8 text-center text-muted-foreground">
                You haven't bookmarked any articles yet. Bookmark news articles from the dashboard to save them here!
              </div>
            ) : (
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {bookmarks.map((article: any) => (
                  <div key={article.id} className="glass rounded-3xl p-6 flex flex-col justify-between border border-pink-100/60 dark:border-pink-900/30 shadow-sm">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-600 dark:bg-pink-900/40 dark:text-pink-300">
                          {article.source}
                        </span>
                        <div className="flex items-center gap-2">
                          <a
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="glass rounded-xl p-2 text-pink-600 hover:bg-pink-100 transition-all dark:bg-pink-900/40"
                            title="Open Link"
                          >
                            <ExternalLink size={16} />
                          </a>
                          <button
                            onClick={() => deleteMutation.mutate(article.id)}
                            className="glass rounded-xl p-2 text-red-600 hover:bg-red-100 transition-all dark:bg-red-900/40"
                            title="Remove Bookmark"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>

                      <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white leading-snug">{article.title}</h3>
                      <p className="mt-2 text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                        {article.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between pt-4 border-t border-pink-100 dark:border-pink-900/30">
                      <button
                        onClick={() => handleSummarizeArticle(article)}
                        className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:scale-105 transition-all"
                      >
                        <Bot size={13} />
                        <span>AI Summarize</span>
                      </button>

                      <span className="text-xs text-muted-foreground">
                        Author: {article.author || "Unknown"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* AI Summary Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="glass w-full max-w-2xl rounded-3xl p-6 shadow-2xl border border-pink-200 dark:border-pink-900 relative max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 rounded-xl p-2 text-gray-500 hover:text-pink-500 glass"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold text-pink-600">
              <Sparkles size={16} /> TECHLENS AI EXECUTIVE SUMMARY
            </div>

            <h3 className="mt-2 text-xl font-bold text-gray-900 dark:text-white pr-8">
              {selectedArticle.title}
            </h3>

            <div className="mt-6 rounded-2xl bg-white/70 dark:bg-gray-900/70 p-5 border border-pink-100 dark:border-pink-900/30">
              {isSummarizing ? (
                <div className="flex flex-col items-center justify-center py-8 text-muted-foreground gap-3">
                  <Bot size={32} className="text-pink-500 animate-bounce" />
                  <p className="text-xs font-semibold">Generating AI Summary...</p>
                </div>
              ) : (
                <div className="whitespace-pre-wrap text-sm leading-relaxed text-gray-800 dark:text-gray-200">
                  {aiSummary}
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                <CheckCircle size={14} /> Summarized by TechLens AI Engine
              </span>
              <a
                href={selectedArticle.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs font-semibold text-pink-600 hover:underline"
              >
                Read Source <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
