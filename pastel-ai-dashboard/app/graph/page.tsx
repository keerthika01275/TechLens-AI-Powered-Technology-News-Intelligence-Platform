"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { LiveTicker } from "@/components/dashboard/live-ticker";
import { fetchTechnologyGraph } from "@/lib/api";
import { Network, Sparkles, Filter, Info, ArrowRight, Layers, Cpu } from "lucide-react";

export default function KnowledgeGraphPage() {
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [categoryFilter, setCategoryFilter] = useState("all");

  const { data: graphData, isLoading } = useQuery({
    queryKey: ["technology-graph"],
    queryFn: fetchTechnologyGraph,
  });

  const categories = ["all", "Artificial Intelligence", "Machine Learning", "Web Development", "Cloud & Infrastructure", "Security", "Emerging Tech"];

  const filteredNodes = graphData?.nodes?.filter((node: any) => {
    if (categoryFilter === "all") return true;
    return node.category === categoryFilter;
  }) || [];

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
                  <Network className="text-pink-500" /> Technology Knowledge Graph
                </h1>
                <p className="mt-2 text-muted-foreground">
                  Interactive relationship mapping and ecosystem dependence graph across technology domains.
                </p>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap items-center gap-2">
                <Filter size={14} className="text-pink-500" />
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                      categoryFilter === cat
                        ? "bg-pink-500 text-white shadow-sm"
                        : "glass text-gray-700 dark:text-gray-300 hover:text-pink-500"
                    }`}
                  >
                    {cat === "all" ? "All Domains" : cat}
                  </button>
                ))}
              </div>
            </div>

            {isLoading ? (
              <div className="py-20 text-center text-muted-foreground animate-pulse">Loading Knowledge Graph...</div>
            ) : (
              <div className="mt-8 grid gap-8 lg:grid-cols-3">
                {/* Visual Graph Canvas / Cards Container */}
                <div className="lg:col-span-2 glass rounded-3xl p-6 min-h-[480px] flex flex-col justify-between border border-pink-100/60 dark:border-pink-900/30">
                  <div className="flex items-center justify-between pb-4 border-b border-pink-100 dark:border-pink-900/30">
                    <span className="text-xs font-bold text-pink-600 dark:text-pink-400 flex items-center gap-1.5">
                      <Sparkles size={16} /> ECOSYSTEM NODES ({filteredNodes.length})
                    </span>
                    <span className="text-xs text-muted-foreground">Click a node to inspect relationships</span>
                  </div>

                  {/* Nodes Grid */}
                  <div className="my-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                    {filteredNodes.map((node: any) => {
                      const isSelected = selectedNode?.id === node.id;
                      return (
                        <button
                          key={node.id}
                          onClick={() => setSelectedNode(node)}
                          className={`rounded-2xl p-4 text-left transition-all hover:scale-105 border ${
                            isSelected
                              ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white border-pink-500 shadow-md"
                              : "glass text-gray-800 dark:text-gray-200 border-pink-100/80 dark:border-pink-900/40 hover:border-pink-400"
                          }`}
                        >
                          <span className={`text-[10px] font-bold uppercase tracking-wider block ${isSelected ? "text-pink-100" : "text-pink-600 dark:text-pink-400"}`}>
                            {node.category}
                          </span>
                          <h4 className="mt-1 font-bold text-sm truncate">{node.name}</h4>
                          <div className="mt-3 flex items-center justify-between text-xs">
                            <span className={isSelected ? "text-white" : "text-muted-foreground"}>Score</span>
                            <span className={`font-bold ${isSelected ? "text-white" : "text-green-600 dark:text-green-400"}`}>
                              {node.trend_score}%
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Edges Summary List */}
                  <div className="pt-4 border-t border-pink-100 dark:border-pink-900/30">
                    <p className="text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">Connected Edges & Dependencies:</p>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {graphData?.edges?.map((edge: any) => {
                        const src = graphData.nodes.find((n: any) => n.id === edge.source);
                        const tgt = graphData.nodes.find((n: any) => n.id === edge.target);
                        return (
                          <span
                            key={edge.id}
                            className="rounded-xl bg-white/70 dark:bg-gray-800/70 px-3 py-1 text-[11px] font-semibold border border-pink-100 dark:border-pink-900/30 flex items-center gap-1.5"
                          >
                            <span className="text-pink-600 dark:text-pink-300">{src?.name || "Node"}</span>
                            <ArrowRight size={12} className="text-muted-foreground" />
                            <span className="text-purple-600 dark:text-purple-300">{tgt?.name || "Node"}</span>
                            <span className="rounded bg-pink-100 dark:bg-pink-950 px-1 text-[9px] text-pink-700 dark:text-pink-300 font-bold">{edge.type}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Node Inspector Panel */}
                <div className="glass rounded-3xl p-6 flex flex-col justify-between border border-pink-100/60 dark:border-pink-900/30">
                  <div>
                    <h3 className="text-xl font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                      <Info size={20} className="text-pink-500" /> Node Telemetry
                    </h3>

                    {selectedNode ? (
                      <div className="mt-6 space-y-4">
                        <div>
                          <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-600 dark:bg-pink-900/40">
                            {selectedNode.category}
                          </span>
                          <h2 className="mt-3 text-2xl font-bold">{selectedNode.name}</h2>
                        </div>

                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {selectedNode.description || "No description available."}
                        </p>

                        <div className="rounded-2xl bg-white/60 dark:bg-gray-800/60 p-4 border border-pink-100/60 dark:border-pink-900/30 space-y-2 text-xs">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Ecosystem Score:</span>
                            <span className="font-bold text-pink-600">{selectedNode.trend_score}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Graph Connections:</span>
                            <span className="font-bold text-purple-600">
                              {graphData?.edges?.filter((e: any) => e.source === selectedNode.id || e.target === selectedNode.id).length || 0} Edges
                            </span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="py-20 text-center text-xs text-muted-foreground">
                        Click any technology node on the graph to inspect its ecosystem relationships and dependency metrics.
                      </div>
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
