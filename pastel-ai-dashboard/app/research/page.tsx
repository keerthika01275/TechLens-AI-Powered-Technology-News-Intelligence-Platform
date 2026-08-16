"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { LiveTicker } from "@/components/dashboard/live-ticker";
import { fetchResearchPapers, summarizeText } from "@/lib/api";
import { BookOpen, ExternalLink, User, Calendar, Bot, Search, Sparkles, X, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export default function ResearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  
  // AI Modal
  const [selectedPaper, setSelectedPaper] = useState<any>(null);
  const [aiSummary, setAiSummary] = useState("");
  const [isSummarizing, setIsSummarizing] = useState(false);

  const { data: papers, isLoading } = useQuery({
    queryKey: ["research-papers"],
    queryFn: () => fetchResearchPapers(),
  });

  const filteredPapers = papers?.filter((paper: any) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      paper.title?.toLowerCase().includes(term) ||
      paper.abstract?.toLowerCase().includes(term) ||
      paper.authors?.toLowerCase().includes(term)
    );
  });

  const handleSummarizePaper = async (paper: any) => {
    setSelectedPaper(paper);
    setAiSummary("");
    setIsSummarizing(true);
    try {
      const res = await summarizeText(paper.abstract || paper.title);
      setAiSummary(res.summary);
    } catch (e: any) {
      toast.error("Failed to generate paper summary");
      setAiSummary("• Unable to generate summary. Please try again.");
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
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h1 className="text-4xl font-bold text-gradient flex items-center gap-3">
                  <BookOpen className="text-pink-500" /> Research Papers & Preprints
                </h1>
                <p className="mt-2 text-muted-foreground">
                  Aggregated academic research preprints from arXiv filtered by technology trends.
                </p>
              </div>

              {/* Filter Search Input */}
              <div className="flex items-center gap-3 rounded-2xl border border-pink-200 bg-white/70 dark:bg-gray-800/70 px-4 py-2.5 w-full md:w-72">
                <Search size={16} className="text-pink-500 shrink-0" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter papers..."
                  className="w-full bg-transparent outline-none text-xs dark:text-white"
                />
                {searchTerm && (
                  <button onClick={() => setSearchTerm("")} className="text-gray-400 hover:text-gray-600">
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            {isLoading ? (
              <div className="mt-10 text-center text-muted-foreground">Loading arXiv research preprints...</div>
            ) : !filteredPapers || filteredPapers.length === 0 ? (
              <div className="mt-10 rounded-3xl glass p-8 text-center text-muted-foreground">
                No research papers found. Click <strong>Sync Intelligence</strong> in the topbar to fetch arXiv papers!
              </div>
            ) : (
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {filteredPapers.map((paper: any) => (
                  <div key={paper.id} className="glass rounded-3xl p-6 flex flex-col justify-between hover:scale-[1.01] transition-all border border-pink-100/60 dark:border-pink-900/30">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-snug">{paper.title}</h3>
                        <a
                          href={paper.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-xl bg-pink-100 p-2 text-pink-600 hover:bg-pink-200 transition-all dark:bg-pink-900/40 shrink-0"
                          title="Open arXiv Paper"
                        >
                          <ExternalLink size={16} />
                        </a>
                      </div>

                      <p className="mt-3 text-xs text-[var(--text-secondary)] flex items-center gap-1.5 font-medium">
                        <User size={14} className="text-pink-500" /> {paper.authors || "Unknown Authors"}
                      </p>

                      <p className="mt-4 text-xs leading-relaxed text-muted-foreground line-clamp-4">
                        {paper.abstract}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between pt-4 border-t border-pink-100 dark:border-pink-900/30">
                      <button
                        onClick={() => handleSummarizePaper(paper)}
                        className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:scale-105 transition-all"
                      >
                        <Bot size={13} />
                        <span>AI Summarize Paper</span>
                      </button>

                      <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                        <Calendar size={13} /> {paper.published_date ? new Date(paper.published_date).toLocaleDateString() : "Recent"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* AI Paper Summary Modal */}
      {selectedPaper && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="glass w-full max-w-2xl rounded-3xl p-6 shadow-2xl border border-pink-200 dark:border-pink-900 relative max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => setSelectedPaper(null)}
              className="absolute top-4 right-4 rounded-xl p-2 text-gray-500 hover:text-pink-500 glass"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold text-pink-600">
              <Sparkles size={16} /> ARXIV PAPER AI EXECUTIVE SUMMARY
            </div>

            <h3 className="mt-2 text-xl font-bold text-gray-900 dark:text-white pr-8">
              {selectedPaper.title}
            </h3>

            <p className="mt-1 text-xs text-muted-foreground">
              Authors: {selectedPaper.authors}
            </p>

            <div className="mt-6 rounded-2xl bg-white/70 dark:bg-gray-900/70 p-5 border border-pink-100 dark:border-pink-900/30">
              {isSummarizing ? (
                <div className="flex flex-col items-center justify-center py-8 text-muted-foreground gap-3">
                  <Bot size={32} className="text-pink-500 animate-bounce" />
                  <p className="text-xs font-semibold">Summarizing Paper Abstract with AI...</p>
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
                href={selectedPaper.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs font-semibold text-pink-600 hover:underline"
              >
                Read arXiv PDF <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
