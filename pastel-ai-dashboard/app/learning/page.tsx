"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { LiveTicker } from "@/components/dashboard/live-ticker";
import { fetchLearningResources, fetchTechnologies } from "@/lib/api";
import { GraduationCap, BookOpen, ExternalLink, Filter, CheckCircle2, Trophy, Code, PlayCircle } from "lucide-react";

export default function LearningPage() {
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [selectedTech, setSelectedTech] = useState<number | undefined>(undefined);

  const { data: technologies } = useQuery({
    queryKey: ["technologies"],
    queryFn: fetchTechnologies,
  });

  const { data: resources, isLoading } = useQuery({
    queryKey: ["learning-resources", selectedTech, selectedLevel],
    queryFn: () => fetchLearningResources(selectedTech, selectedLevel === "all" ? undefined : selectedLevel),
  });

  const levels = ["all", "Beginner", "Intermediate", "Advanced"];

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
                  <GraduationCap className="text-pink-500" /> Technology Skill Roadmaps & Learning Hub
                </h1>
                <p className="mt-2 text-muted-foreground">
                  Step-by-step learning roadmaps, documentation, and hands-on projects to master emerging technologies.
                </p>
              </div>

              {/* Level Filter */}
              <div className="flex flex-wrap items-center gap-2">
                <Filter size={14} className="text-pink-500" />
                {levels.map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setSelectedLevel(lvl)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all capitalize ${
                      selectedLevel === lvl
                        ? "bg-pink-500 text-white shadow-sm"
                        : "glass text-gray-700 dark:text-gray-300 hover:text-pink-500"
                    }`}
                  >
                    {lvl === "all" ? "All Levels" : lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Tech Selector Chips */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <button
                onClick={() => setSelectedTech(undefined)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  selectedTech === undefined
                    ? "bg-purple-600 text-white shadow-sm"
                    : "glass text-gray-700 dark:text-gray-300 hover:text-purple-600"
                }`}
              >
                All Technologies
              </button>
              {technologies?.map((tech: any) => (
                <button
                  key={tech.id}
                  onClick={() => setSelectedTech(tech.id)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    selectedTech === tech.id
                      ? "bg-purple-600 text-white shadow-sm"
                      : "glass text-gray-700 dark:text-gray-300 hover:text-purple-600"
                  }`}
                >
                  {tech.name}
                </button>
              ))}
            </div>

            {isLoading ? (
              <div className="py-20 text-center text-muted-foreground animate-pulse">Loading skill roadmaps...</div>
            ) : !resources || resources.length === 0 ? (
              <div className="mt-10 rounded-3xl glass p-8 text-center text-muted-foreground">
                No learning resources found for this filter. Check back soon or select another technology!
              </div>
            ) : (
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {resources.map((res: any) => (
                  <div key={res.id} className="glass rounded-3xl p-6 flex flex-col justify-between hover:scale-[1.02] transition-all border border-pink-100/60 dark:border-pink-900/30 shadow-sm">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-600 dark:bg-purple-900/40 dark:text-purple-300">
                          {res.level}
                        </span>
                        <span className="rounded-full bg-pink-100 px-3 py-1 text-[11px] font-semibold text-pink-600 dark:bg-pink-900/40 dark:text-pink-300">
                          {res.type}
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-bold text-gray-900 dark:text-white leading-snug">{res.title}</h3>
                      <p className="mt-2 text-xs text-muted-foreground font-medium">
                        Target Technology: <span className="text-pink-600 dark:text-pink-400">{res.technology_name}</span>
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-pink-100 dark:border-pink-900/30 flex items-center justify-between">
                      <span className="text-xs text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
                        <CheckCircle2 size={14} /> Verified Resource
                      </span>
                      <a
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs font-semibold text-pink-600 hover:underline"
                      >
                        Start Learning <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
