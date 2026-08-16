"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { LiveTicker } from "@/components/dashboard/live-ticker";
import { summarizeText, fetchAiInsights } from "@/lib/api";
import { Sparkles, FileText, Cpu, Bot, CheckCircle, ArrowRight, Lightbulb } from "lucide-react";
import { toast } from "sonner";

const SAMPLE_TEXTS = [
  {
    title: "DeepSeek V3 Model Architecture",
    text: "DeepSeek-V3 introduces Multi-Head Latent Attention (MLA) and DeepSeekMoE architecture for efficient training and inference. By decoupling positional embeddings and optimizing key-value caches, it achieves state-of-the-art benchmark performance on reasoning tasks while maintaining low latency.",
  },
  {
    title: "Quantum Supercomputing Progress",
    text: "Researchers have demonstrated fault-tolerant quantum error correction with surface codes achieving logical qubit fidelity exceeding 99.9%. This enables scalable quantum simulation for material science and cryptography applications.",
  },
  {
    title: "Next.js 15 Server Components & React 19",
    text: "Next.js 15 brings React 19 Async Request APIs, un-cached fetch by default, improved Turbopack compiler speeds, and seamless streaming server-side rendering for enterprise Web applications.",
  },
];

const PRESET_TECHS = [
  { name: "Generative AI & LLMs", desc: "Multimodal foundation models, transformer architectures, and reasoning agents." },
  { name: "Quantum Computing", desc: "Superconducting qubits, quantum error correction, and NISQ algorithm applications." },
  { name: "Cybersecurity & Zero Trust", desc: "AI-driven threat intelligence, zero trust network access, and cryptographic resilience." },
  { name: "Autonomous Systems", desc: "Robotics foundation models, real-time spatial intelligence, and edge computing." },
];

export default function AiInsightsPage() {
  const [activeTab, setActiveTab] = useState<"summarizer" | "insights">("summarizer");

  // Summarizer state
  const [inputText, setInputText] = useState("");
  const [summaryResult, setSummaryResult] = useState("");
  const [summarizing, setSummarizing] = useState(false);

  // Insights state
  const [techName, setTechName] = useState(PRESET_TECHS[0].name);
  const [techDesc, setTechDesc] = useState(PRESET_TECHS[0].desc);
  const [insightsResult, setInsightsResult] = useState<any>(null);
  const [generatingInsights, setGeneratingInsights] = useState(false);

  const handleSummarize = async () => {
    if (!inputText.trim()) {
      toast.error("Please enter text to summarize");
      return;
    }
    setSummarizing(true);
    try {
      const res = await summarizeText(inputText);
      setSummaryResult(res.summary);
      toast.success("AI Executive Summary generated!");
    } catch (e: any) {
      toast.error(e.message || "Failed to generate summary");
    } finally {
      setSummarizing(false);
    }
  };

  const handleGenerateInsights = async () => {
    if (!techName.trim()) {
      toast.error("Please provide a technology name");
      return;
    }
    setGeneratingInsights(true);
    try {
      const res = await fetchAiInsights(techName, techDesc);
      setInsightsResult(res);
      toast.success("Strategic insights generated!");
    } catch (e: any) {
      toast.error(e.message || "Failed to generate insights");
    } finally {
      setGeneratingInsights(false);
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
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-pink-100 pb-6 dark:border-pink-900/30 gap-4">
              <div>
                <h1 className="text-4xl font-bold text-gradient flex items-center gap-3">
                  <Sparkles className="text-pink-500" /> AI Technology Intelligence
                </h1>
                <p className="mt-2 text-muted-foreground">
                  Generate AI summaries of research papers, news articles, and strategic technology impacts.
                </p>
              </div>

              {/* Tab selector */}
              <div className="flex rounded-2xl bg-white/70 p-1.5 shadow-inner dark:bg-gray-800 shrink-0">
                <button
                  onClick={() => setActiveTab("summarizer")}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                    activeTab === "summarizer"
                      ? "bg-pink-500 text-white shadow-md"
                      : "text-gray-600 hover:text-pink-500 dark:text-gray-300"
                  }`}
                >
                  <FileText size={16} /> Article Summarizer
                </button>
                <button
                  onClick={() => setActiveTab("insights")}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                    activeTab === "insights"
                      ? "bg-pink-500 text-white shadow-md"
                      : "text-gray-600 hover:text-pink-500 dark:text-gray-300"
                  }`}
                >
                  <Cpu size={16} /> Strategic Impact Analysis
                </button>
              </div>
            </div>

            {/* Summarizer Tab */}
            {activeTab === "summarizer" && (
              <div className="mt-8 space-y-6">
                {/* Sample Presets */}
                <div>
                  <p className="text-xs font-bold text-pink-600 dark:text-pink-400 flex items-center gap-1.5 mb-3">
                    <Lightbulb size={15} /> QUICK PRESET ARTICLES TO SUMMARIZE:
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {SAMPLE_TEXTS.map((sample, idx) => (
                      <button
                        key={idx}
                        onClick={() => setInputText(sample.text)}
                        className="rounded-2xl glass px-4 py-2 text-xs font-medium hover:border-pink-400 text-left border border-pink-100 dark:border-pink-900/40 hover:scale-105 transition-all"
                      >
                        {sample.title}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-2">
                  <div className="glass rounded-3xl p-6 flex flex-col justify-between">
                    <div>
                      <h2 className="text-xl font-bold flex items-center gap-2">
                        <FileText size={20} className="text-pink-500" /> Source Article / Paper Abstract
                      </h2>
                      <textarea
                        rows={10}
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Paste article text, research abstract, or technology document here..."
                        className="mt-4 w-full rounded-2xl border border-pink-200 bg-white/80 p-4 text-sm outline-none dark:bg-gray-800/80 dark:border-pink-900/40"
                      />
                    </div>
                    <button
                      onClick={handleSummarize}
                      disabled={summarizing}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 py-3.5 text-sm font-semibold text-white shadow-md hover:scale-[1.01] transition-all disabled:opacity-50"
                    >
                      <Bot size={18} />
                      {summarizing ? "Generating AI Executive Summary..." : "Summarize Content Now"}
                    </button>
                  </div>

                  <div className="glass rounded-3xl p-6 flex flex-col justify-between">
                    <div>
                      <h2 className="text-xl font-bold flex items-center gap-2">
                        <Sparkles size={20} className="text-pink-500" /> AI Executive Summary
                      </h2>
                      <div className="mt-4 min-h-[250px] whitespace-pre-wrap rounded-2xl bg-white/60 p-5 text-sm leading-relaxed text-gray-800 dark:bg-gray-900/60 dark:text-gray-200">
                        {summaryResult || "AI summary bullet points will appear here once generated."}
                      </div>
                    </div>

                    {summaryResult && (
                      <div className="mt-4 flex items-center gap-2 text-xs text-green-600 font-medium">
                        <CheckCircle size={16} /> Summary successfully generated by TechLens AI engine.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Strategic Insights Tab */}
            {activeTab === "insights" && (
              <div className="mt-8 space-y-6">
                <div>
                  <p className="text-xs font-bold text-pink-600 dark:text-pink-400 flex items-center gap-1.5 mb-3">
                    <Lightbulb size={15} /> SELECT A TARGET TECHNOLOGY VERTICAL:
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {PRESET_TECHS.map((preset, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setTechName(preset.name);
                          setTechDesc(preset.desc);
                        }}
                        className={`rounded-2xl px-4 py-2 text-xs font-semibold transition-all border ${
                          techName === preset.name
                            ? "bg-pink-500 text-white border-pink-500 shadow-md"
                            : "glass text-gray-700 dark:text-gray-300 border-pink-100 dark:border-pink-900/40 hover:border-pink-400"
                        }`}
                      >
                        {preset.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-2">
                  <div className="glass rounded-3xl p-6">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                      <Cpu size={20} className="text-pink-500" /> Technology Parameters
                    </h2>
                    <div className="mt-4 space-y-4">
                      <div>
                        <label className="text-xs font-semibold text-gray-600 dark:text-gray-300">Technology Name</label>
                        <input
                          type="text"
                          value={techName}
                          onChange={(e) => setTechName(e.target.value)}
                          placeholder="e.g. PyTorch 2.0, Next.js, Quantum SDKs"
                          className="mt-1 w-full rounded-2xl border border-pink-200 bg-white/80 px-4 py-3 text-sm outline-none dark:bg-gray-800/80"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-600 dark:text-gray-300">Description / Key Focus Area</label>
                        <textarea
                          rows={4}
                          value={techDesc}
                          onChange={(e) => setTechDesc(e.target.value)}
                          placeholder="Key focus areas, features, or context..."
                          className="mt-1 w-full rounded-2xl border border-pink-200 bg-white/80 p-4 text-sm outline-none dark:bg-gray-800/80"
                        />
                      </div>
                      <button
                        onClick={handleGenerateInsights}
                        disabled={generatingInsights}
                        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 py-3.5 text-sm font-semibold text-white shadow-md hover:scale-[1.01] transition-all disabled:opacity-50"
                      >
                        <Sparkles size={18} />
                        {generatingInsights ? "Analyzing Strategic Impact..." : "Generate Strategic Analysis"}
                      </button>
                    </div>
                  </div>

                  <div className="glass rounded-3xl p-6">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                      <Bot size={20} className="text-pink-500" /> Strategic Impact Report
                    </h2>
                    <div className="mt-4 min-h-[300px] whitespace-pre-wrap rounded-2xl bg-white/60 p-5 text-sm leading-relaxed text-gray-800 dark:bg-gray-900/60 dark:text-gray-200">
                      {insightsResult ? insightsResult.ai_insights : "Strategic impact analysis, market applications, and growth trends will appear here."}
                    </div>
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
