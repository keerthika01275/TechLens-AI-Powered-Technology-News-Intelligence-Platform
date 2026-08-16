"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { fetchTechnologies } from "@/lib/api";

export interface Technology {
  id: number;
  name: string;
  category: string;
  description?: string;
  trend_score: number;
}

export function TechnologyList() {
  const { data, isLoading } = useQuery<Technology[]>({
    queryKey: ["technologies"],
    queryFn: fetchTechnologies,
  });

  if (isLoading) {
    return (
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="glass rounded-3xl p-6 animate-pulse h-48 bg-white/40 dark:bg-gray-800/40" />
        ))}
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <p className="text-muted-foreground">
        No technologies found in the database.
      </p>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {data.map((tech: Technology) => (
        <Link
          href={`/technologies/${tech.id}`}
          key={tech.id}
          className="
            glass
            rounded-3xl
            p-6
            transition-all
            hover:scale-[1.02]
            block
          "
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">
              {tech.name}
            </h3>

            <span
              className="
                rounded-full
                bg-pink-100
                px-3
                py-1
                text-xs
                font-medium
                text-pink-600
                dark:bg-pink-900/40
                dark:text-pink-300
              "
            >
              {tech.category}
            </span>
          </div>

          <p
            className="
              mt-4
              text-sm
              text-muted-foreground
              line-clamp-2
            "
          >
            {tech.description}
          </p>

          <div className="mt-6">
            <div className="flex items-center justify-between">
              <span className="text-sm">
                Trend Score
              </span>

              <span className="font-semibold text-pink-500">
                {tech.trend_score}%
              </span>
            </div>

            <div
              className="
                mt-2
                h-2
                rounded-full
                bg-pink-100
                dark:bg-pink-950
              "
            >
              <div
                className="
                  h-2
                  rounded-full
                  bg-gradient-to-r
                  from-pink-400
                  to-pink-500
                "
                style={{
                  width: `${Math.min(tech.trend_score, 100)}%`,
                }}
              />
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}