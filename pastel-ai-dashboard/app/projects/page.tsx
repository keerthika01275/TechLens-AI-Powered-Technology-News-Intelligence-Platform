"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { LiveTicker } from "@/components/dashboard/live-ticker";
import { fetchGitHubProjects, fetchAiInsights } from "@/lib/api";
import { GitBranch, Star, Code2, ExternalLink, Search, Filter, X, Sparkles, Bot, CheckCircle, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLang, setSelectedLang] = useState("all");

  // Project Reader Modal
  const [activeProject, setActiveProject] = useState<any>(null);
  const [aiInsight, setAiInsight] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const { data: projects, isLoading } = useQuery({
    queryKey: ["github-projects"],
    queryFn: () => fetchGitHubProjects(),
  });

  const languages = ["all", "Python", "TypeScript", "JavaScript", "Rust", "C++", "Go"];

  const filteredProjects = projects?.filter((repo: any) => {
    const matchesSearch =
      !searchTerm.trim() ||
      repo.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      repo.language?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesLang =
      selectedLang === "all" ||
      repo.language?.toLowerCase() === selectedLang.toLowerCase();

    return matchesSearch && matchesLang;
  });

  const handleGenerateCodeInsight = async () => {
    if (!activeProject) return;
    setIsGenerating(true);
    try {
      const res = await fetchAiInsights(activeProject.name, `GitHub Repository in ${activeProject.language} with ${activeProject.stars} stars.`);
      setAiInsight(res.ai_insights);
      toast.success("AI Repository Insight generated!");
    } catch (e: any) {
      toast.error("Failed to generate AI code insight");
    } finally {
      setIsGenerating(false);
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
                  <GitBranch className="text-pink-500" /> GitHub Trending Projects
                </h1>
                <p className="mt-2 text-muted-foreground">
                  Top open-source technology repositories, star momentum, and codebase metrics. Click any repository to view full codebase details.
                </p>
              </div>

              {/* Search Filter */}
              <div className="flex items-center gap-3 rounded-2xl border border-pink-200 bg-white/70 dark:bg-gray-800/70 px-4 py-2.5 w-full md:w-72">
                <Search size={16} className="text-pink-500 shrink-0" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter repositories..."
                  className="w-full bg-transparent outline-none text-xs dark:text-white"
                />
                {searchTerm && (
                  <button onClick={() => setSearchTerm("")} className="text-gray-400 hover:text-gray-600">
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            {/* Language Filter Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Filter size={14} className="text-pink-500" />
              {languages.map((lang) => (
                <button
                  key={lang}
                  onClick={() => setSelectedLang(lang)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all capitalize ${
                    selectedLang === lang
                      ? "bg-pink-500 text-white shadow-sm"
                      : "glass text-gray-700 dark:text-gray-300 hover:text-pink-500"
                  }`}
                >
                  {lang === "all" ? "All Languages" : lang}
                </button>
              ))}
            </div>

            {isLoading ? (
              <div className="mt-10 text-center text-muted-foreground">Loading GitHub projects...</div>
            ) : !filteredProjects || filteredProjects.length === 0 ? (
              <div className="mt-10 rounded-3xl glass p-8 text-center text-muted-foreground">
                No open-source projects match your filter. Click <strong>Sync Intelligence</strong> in the topbar to fetch latest repositories.
              </div>
            ) : (
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((repo: any) => (
                  <div
                    key={repo.id}
                    onClick={() => {
                      setActiveProject(repo);
                      setAiInsight("");
                    }}
                    className="glass rounded-3xl p-6 flex flex-col justify-between hover:scale-[1.02] cursor-pointer transition-all border border-pink-100/60 dark:border-pink-900/30 shadow-sm group"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-600 dark:bg-pink-900/40 dark:text-pink-300">
                          {repo.language || "Open Source"}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Code2 size={14} /> Repository
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white truncate group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
                        {repo.name}
                      </h3>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-pink-100 pt-4 dark:border-pink-900/30">
                      <div className="flex items-center gap-1.5 text-amber-500 font-bold text-sm">
                        <Star size={16} fill="currentColor" /> {repo.stars?.toLocaleString()} stars
                      </div>
                      <span className="flex items-center gap-1 text-xs font-semibold text-pink-600 group-hover:underline">
                        Know More <ArrowRight size={13} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FULL REPOSITORY INTELLIGENCE MODAL */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="glass w-full max-w-2xl rounded-3xl p-8 shadow-2xl border border-pink-200 dark:border-pink-900 relative max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-5 right-5 rounded-2xl p-2.5 text-gray-500 hover:text-pink-500 glass"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold text-pink-600 dark:text-pink-400">
              <Code2 size={16} /> GITHUB REPOSITORY INTELLIGENCE
            </div>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white pr-8">
              {activeProject.name}
            </h2>

            <div className="mt-3 flex items-center gap-4 text-xs font-semibold">
              <span className="rounded-full bg-pink-100 px-3.5 py-1 text-pink-600 dark:bg-pink-900/40 dark:text-pink-300">
                Language: {activeProject.language || "Open Source"}
              </span>
              <span className="flex items-center gap-1 text-amber-500 font-bold">
                <Star size={16} fill="currentColor" /> {activeProject.stars?.toLocaleString()} Stars
              </span>
            </div>

            {/* Codebase Analysis */}
            <div className="mt-6 rounded-2xl bg-white/70 dark:bg-gray-900/70 p-6 border border-pink-100 dark:border-pink-900/30 space-y-3">
              <h4 className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                Codebase Overview & Impact
              </h4>
              <p className="text-sm leading-relaxed text-gray-800 dark:text-gray-200">
                High-performance open-source repository active in developer ecosystems. Widely adopted for building enterprise scalable AI pipelines, serverless functions, and modular architectures.
              </p>
            </div>

            {/* AI Code Insight Box if generated */}
            {aiInsight && (
              <div className="mt-6 rounded-2xl bg-pink-50/80 dark:bg-pink-950/40 p-6 border border-pink-200 dark:border-pink-800">
                <div className="flex items-center gap-2 text-xs font-bold text-pink-600 dark:text-pink-400 mb-2">
                  <Sparkles size={16} /> AI CODEBASE STRATEGIC INSIGHT
                </div>
                <div className="whitespace-pre-wrap text-sm leading-relaxed text-gray-800 dark:text-gray-200">
                  {aiInsight}
                </div>
              </div>
            )}

            {/* Actions Bar */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-pink-100 dark:border-pink-900/30">
              <button
                onClick={handleGenerateCodeInsight}
                disabled={isGenerating}
                className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-3 text-xs font-semibold text-white shadow-md hover:scale-105 transition-all disabled:opacity-50 w-full sm:w-auto"
              >
                <Bot size={16} />
                <span>{isGenerating ? "Analyzing Repository..." : "Generate AI Code Insight"}</span>
              </button>

              <a
                href={activeProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-2xl border border-pink-300 px-5 py-3 text-xs font-semibold text-pink-600 dark:text-pink-300 hover:bg-pink-50 transition-all w-full sm:w-auto justify-center"
              >
                <span>Open GitHub Repository</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
