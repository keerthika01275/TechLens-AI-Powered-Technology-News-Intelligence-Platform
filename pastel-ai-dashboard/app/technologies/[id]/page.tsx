"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { LiveTicker } from "@/components/dashboard/live-ticker";
import { fetchTechnology, fetchNews, fetchResearchPapers, fetchGitHubProjects, fetchAiInsights } from "@/lib/api";
import { ArrowLeft, Sparkles, Layers, BookOpen, Newspaper, GitBranch, ExternalLink, Bot, CheckCircle } from "lucide-react";
import { toast } from "sonner";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default function TechnologyPage({ params }: Props) {
  const { id } = use(params);

  const [tech, setTech] = useState<any>(null);
  const [news, setNews] = useState<any[]>([]);
  const [papers, setPapers] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState<"news" | "papers" | "projects">("news");
  
  // AI Insights
  const [aiReport, setAiReport] = useState<string>("");
  const [generatingAi, setGeneratingAi] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [techRes, newsRes, papersRes, projectsRes] = await Promise.all([
          fetchTechnology(id),
          fetchNews(undefined, Number(id)).catch(() => []),
          fetchResearchPapers(Number(id)).catch(() => []),
          fetchGitHubProjects(Number(id)).catch(() => []),
        ]);

        setTech(techRes);
        setNews(newsRes || []);
        setPapers(papersRes || []);
        setProjects(projectsRes || []);
      } catch (e: any) {
        toast.error("Failed to load technology details");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id]);

  const handleGenerateAiDeepDive = async () => {
    if (!tech) return;
    setGeneratingAi(true);
    try {
      const res = await fetchAiInsights(tech.name, tech.description || "");
      setAiReport(res.ai_insights);
      toast.success(`AI Deep Dive generated for ${tech.name}!`);
    } catch (e: any) {
      toast.error("Failed to generate AI deep dive");
    } finally {
      setGeneratingAi(false);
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
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-2xl glass px-4 py-2 text-xs font-semibold text-pink-600 dark:text-pink-300 hover:scale-105 transition-all mb-6"
            >
              <ArrowLeft size={16} /> Back to Technology Landscape
            </Link>

            {loading ? (
              <div className="py-20 text-center text-muted-foreground animate-pulse">
                Loading Technology Intelligence Details...
              </div>
            ) : !tech ? (
              <div className="py-20 text-center text-muted-foreground">
                Technology not found.
              </div>
            ) : (
              <div className="space-y-8">
                {/* Tech Header */}
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-pink-100 dark:border-pink-900/30">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-pink-100 px-4 py-1.5 text-xs font-semibold text-pink-600 dark:bg-pink-900/40 dark:text-pink-300">
                        {tech.category}
                      </span>
                      <span className="rounded-full bg-green-100 px-4 py-1.5 text-xs font-semibold text-green-700 dark:bg-green-900/40 dark:text-green-300">
                        Trend Score: {tech.trend_score}%
                      </span>
                    </div>

                    <h1 className="mt-4 text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
                      {tech.name}
                    </h1>

                    <p className="mt-3 max-w-3xl text-base text-muted-foreground leading-relaxed">
                      {tech.description}
                    </p>
                  </div>

                  <button
                    onClick={handleGenerateAiDeepDive}
                    disabled={generatingAi}
                    className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-3 text-xs font-semibold text-white shadow-md hover:scale-105 transition-all disabled:opacity-50 shrink-0"
                  >
                    <Sparkles size={16} />
                    <span>{generatingAi ? "Analyzing..." : "Generate AI Deep Dive"}</span>
                  </button>
                </div>

                {/* AI Deep Dive Analysis Box if generated */}
                {aiReport && (
                  <div className="glass rounded-3xl p-6 border border-pink-200 dark:border-pink-900 shadow-lg">
                    <div className="flex items-center gap-2 text-xs font-bold text-pink-600 dark:text-pink-400 mb-3">
                      <Bot size={18} /> TECHLENS AI STRATEGIC DEEP DIVE REPORT
                    </div>
                    <div className="whitespace-pre-wrap text-sm leading-relaxed text-gray-800 dark:text-gray-200">
                      {aiReport}
                    </div>
                    <div className="mt-4 flex items-center gap-1.5 text-xs text-green-600 font-medium">
                      <CheckCircle size={15} /> Generated by Ollama Intelligence Engine
                    </div>
                  </div>
                )}

                {/* Related Data Tabs */}
                <div>
                  <div className="flex items-center justify-between border-b border-pink-100 dark:border-pink-900/30 pb-4">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                      <Layers className="text-pink-500" /> Technology Feed Sub-verticals
                    </h2>

                    <div className="flex rounded-2xl bg-white/70 p-1.5 shadow-inner dark:bg-gray-800">
                      <button
                        onClick={() => setActiveTab("news")}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                          activeTab === "news" ? "bg-pink-500 text-white shadow-sm" : "text-gray-600 dark:text-gray-300"
                        }`}
                      >
                        <Newspaper size={14} /> News ({news.length})
                      </button>
                      <button
                        onClick={() => setActiveTab("papers")}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                          activeTab === "papers" ? "bg-pink-500 text-white shadow-sm" : "text-gray-600 dark:text-gray-300"
                        }`}
                      >
                        <BookOpen size={14} /> Papers ({papers.length})
                      </button>
                      <button
                        onClick={() => setActiveTab("projects")}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                          activeTab === "projects" ? "bg-pink-500 text-white shadow-sm" : "text-gray-600 dark:text-gray-300"
                        }`}
                      >
                        <GitBranch size={14} /> Repos ({projects.length})
                      </button>
                    </div>
                  </div>

                  {/* Tab Content */}
                  <div className="mt-6">
                    {activeTab === "news" && (
                      news.length === 0 ? (
                        <p className="text-xs text-muted-foreground py-6">No specific articles linked to this technology yet.</p>
                      ) : (
                        <div className="grid gap-4 md:grid-cols-2">
                          {news.map((item: any) => (
                            <div key={item.id} className="glass rounded-2xl p-5 flex flex-col justify-between">
                              <div>
                                <span className="text-[10px] font-bold text-pink-600 dark:text-pink-400">{item.source}</span>
                                <h4 className="mt-1 text-sm font-bold text-gray-900 dark:text-white line-clamp-2">{item.title}</h4>
                                <p className="mt-2 text-xs text-muted-foreground line-clamp-2">{item.description}</p>
                              </div>
                              <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 inline-flex items-center gap-1 text-xs text-pink-600 font-semibold hover:underline"
                              >
                                Read Article <ExternalLink size={12} />
                              </a>
                            </div>
                          ))}
                        </div>
                      )
                    )}

                    {activeTab === "papers" && (
                      papers.length === 0 ? (
                        <p className="text-xs text-muted-foreground py-6">No specific research papers linked to this technology yet.</p>
                      ) : (
                        <div className="grid gap-4 md:grid-cols-2">
                          {papers.map((paper: any) => (
                            <div key={paper.id} className="glass rounded-2xl p-5 flex flex-col justify-between">
                              <div>
                                <h4 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-2">{paper.title}</h4>
                                <p className="mt-1 text-[11px] text-muted-foreground">{paper.authors}</p>
                              </div>
                              <a
                                href={paper.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 inline-flex items-center gap-1 text-xs text-pink-600 font-semibold hover:underline"
                              >
                                Read arXiv Preprint <ExternalLink size={12} />
                              </a>
                            </div>
                          ))}
                        </div>
                      )
                    )}

                    {activeTab === "projects" && (
                      projects.length === 0 ? (
                        <p className="text-xs text-muted-foreground py-6">No specific repositories linked to this technology yet.</p>
                      ) : (
                        <div className="grid gap-4 md:grid-cols-3">
                          {projects.map((repo: any) => (
                            <div key={repo.id} className="glass rounded-2xl p-5 flex flex-col justify-between">
                              <div>
                                <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400">{repo.language || "Open Source"}</span>
                                <h4 className="mt-1 text-sm font-bold text-gray-900 dark:text-white truncate">{repo.name}</h4>
                              </div>
                              <div className="mt-4 flex items-center justify-between">
                                <span className="text-xs font-bold text-amber-500">⭐ {repo.stars}</span>
                                <a
                                  href={repo.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs text-pink-600 font-semibold hover:underline"
                                >
                                  Repository <ExternalLink size={12} />
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}