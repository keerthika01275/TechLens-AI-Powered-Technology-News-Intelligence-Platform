"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { LiveTicker } from "@/components/dashboard/live-ticker";
import { AnalyticsChart } from "@/components/charts/analytics-chart";
import { StatsCard } from "@/components/cards/stats-card";
import { BarChart3, TrendingUp, Cpu, Award, Calendar, Zap, PieChart, Activity } from "lucide-react";

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30D");

  const ranges = ["7D", "30D", "90D", "1Y"];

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
                  <BarChart3 className="text-pink-500" /> Technology Intelligence Analytics
                </h1>
                <p className="mt-2 text-muted-foreground">
                  In-depth real-time analytics on adoption metrics, research velocity, and trend momentum.
                </p>
              </div>

              {/* Range Selector */}
              <div className="flex items-center gap-1.5 rounded-2xl bg-white/70 dark:bg-gray-800 p-1.5 border border-pink-100 dark:border-pink-900/30">
                <Calendar size={14} className="ml-2 text-pink-500" />
                {ranges.map((r) => (
                  <button
                    key={r}
                    onClick={() => setTimeRange(r)}
                    className={`rounded-xl px-3 py-1 text-xs font-semibold transition-all ${
                      timeRange === r
                        ? "bg-pink-500 text-white shadow-sm"
                        : "text-gray-600 hover:text-pink-500 dark:text-gray-300"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
              <StatsCard title="AI Trend Growth" value="+44%" change={`+12% vs previous ${timeRange}`} icon="trending" />
              <StatsCard title="Framework Velocity" value="94.2 Score" change="High adoption index" icon="brain" />
              <StatsCard title="arXiv Papers Tracked" value="1,420 Papers" change="+28% monthly velocity" icon="book" />
              <StatsCard title="Developer Sentiment" value="92.8%" change="+8% positive sentiment" icon="activity" />
            </div>

            {/* Analytics Chart Box */}
            <div className="mt-8 glass rounded-[32px] p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <TrendingUp className="text-pink-500" /> Technology Adoption & Momentum Dynamics ({timeRange})
                </h2>
                <span className="text-xs text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
                  <Zap size={14} /> Real-Time Telemetry
                </span>
              </div>
              <AnalyticsChart />
            </div>

            {/* Vertical Distributions */}
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div className="glass rounded-3xl p-6">
                <h3 className="text-lg font-bold flex items-center gap-2 mb-3">
                  <PieChart size={18} className="text-pink-500" /> Domain Interest Share
                </h3>
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span>Generative AI & LLMs</span>
                      <span className="text-pink-500">42%</span>
                    </div>
                    <div className="h-2 rounded-full bg-pink-100 dark:bg-pink-950">
                      <div className="h-2 rounded-full bg-pink-500" style={{ width: "42%" }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span>Cloud Infrastructure & K8s</span>
                      <span className="text-purple-500">26%</span>
                    </div>
                    <div className="h-2 rounded-full bg-purple-100 dark:bg-purple-950">
                      <div className="h-2 rounded-full bg-purple-500" style={{ width: "26%" }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span>Quantum Computing</span>
                      <span className="text-indigo-500">18%</span>
                    </div>
                    <div className="h-2 rounded-full bg-indigo-100 dark:bg-indigo-950">
                      <div className="h-2 rounded-full bg-indigo-500" style={{ width: "18%" }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span>Cybersecurity & Zero Trust</span>
                      <span className="text-emerald-500">14%</span>
                    </div>
                    <div className="h-2 rounded-full bg-emerald-100 dark:bg-emerald-950">
                      <div className="h-2 rounded-full bg-emerald-500" style={{ width: "14%" }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass rounded-3xl p-6 md:col-span-2">
                <h3 className="text-lg font-bold flex items-center gap-2 mb-3">
                  <Award size={18} className="text-pink-500" /> Strategic Benchmark Insights
                </h3>
                <div className="grid gap-4 sm:grid-cols-2 text-xs">
                  <div className="rounded-2xl bg-white/60 dark:bg-gray-800/60 p-4 border border-pink-100/60 dark:border-pink-900/30">
                    <p className="font-bold text-gray-900 dark:text-white">Research Publication Velocity</p>
                    <p className="mt-1 text-muted-foreground">
                      arXiv paper submissions in LLM alignment and retrieval augmented generation have grown by 3.4x year-over-year.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/60 dark:bg-gray-800/60 p-4 border border-pink-100/60 dark:border-pink-900/30">
                    <p className="font-bold text-gray-900 dark:text-white">GitHub Star Velocity</p>
                    <p className="mt-1 text-muted-foreground">
                      Python and Rust open-source AI frameworks lead developer repository star accumulation with 88% momentum rating.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
