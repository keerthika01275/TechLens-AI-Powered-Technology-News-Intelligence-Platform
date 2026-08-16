"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { LiveTicker } from "@/components/dashboard/live-ticker";
import { fetchCompanies } from "@/lib/api";
import { Building2, ExternalLink, Filter, ShieldCheck, Globe, Cpu } from "lucide-react";

export default function CompaniesPage() {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");

  const { data: companies, isLoading } = useQuery({
    queryKey: ["company-profiles", selectedIndustry],
    queryFn: () => fetchCompanies(selectedIndustry === "all" ? undefined : selectedIndustry),
  });

  const industries = ["all", "Artificial Intelligence", "AI & Research", "Cloud & Developer Tools", "AI & Safety", "Cloud Computing"];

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
                  <Building2 className="text-pink-500" /> Enterprise Technology Adoption & Companies
                </h1>
                <p className="mt-2 text-muted-foreground">
                  Track leading tech enterprises, innovation focus areas, and strategic stack investments.
                </p>
              </div>

              {/* Industry Filter */}
              <div className="flex flex-wrap items-center gap-2">
                <Filter size={14} className="text-pink-500" />
                {industries.map((ind) => (
                  <button
                    key={ind}
                    onClick={() => setSelectedIndustry(ind)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all capitalize ${
                      selectedIndustry === ind
                        ? "bg-pink-500 text-white shadow-sm"
                        : "glass text-gray-700 dark:text-gray-300 hover:text-pink-500"
                    }`}
                  >
                    {ind === "all" ? "All Industries" : ind}
                  </button>
                ))}
              </div>
            </div>

            {isLoading ? (
              <div className="py-20 text-center text-muted-foreground animate-pulse">Loading company profiles...</div>
            ) : !companies || companies.length === 0 ? (
              <div className="mt-10 rounded-3xl glass p-8 text-center text-muted-foreground">
                No company profiles found for this industry. Select another filter above!
              </div>
            ) : (
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {companies.map((comp: any) => (
                  <div key={comp.id} className="glass rounded-3xl p-6 flex flex-col justify-between hover:scale-[1.02] transition-all border border-pink-100/60 dark:border-pink-900/30 shadow-sm">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-600 dark:bg-pink-900/40 dark:text-pink-300">
                          {comp.industry}
                        </span>
                        <a
                          href={comp.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass rounded-xl p-2 text-gray-500 hover:text-pink-500 transition-all"
                          title="Visit Official Website"
                        >
                          <Globe size={16} />
                        </a>
                      </div>

                      <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white leading-snug">{comp.name}</h3>
                      <p className="mt-2 text-xs text-muted-foreground leading-relaxed line-clamp-3">
                        {comp.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-pink-100 dark:border-pink-900/30 flex items-center justify-between">
                      <span className="text-xs text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
                        <ShieldCheck size={14} /> Active Tech Leader
                      </span>
                      <a
                        href={comp.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs font-semibold text-pink-600 hover:underline"
                      >
                        Company Intelligence <ExternalLink size={14} />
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
