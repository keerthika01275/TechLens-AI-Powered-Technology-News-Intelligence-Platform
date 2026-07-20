"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { fetchTechnologies } from "@/lib/api";

export function TechnologyList() {
  const {
    data,
    isLoading,
  } = useQuery({
    queryKey: ["technologies"],
    queryFn: fetchTechnologies,
  });

  if (isLoading) {
    return (
      <p className="text-muted-foreground">
        Loading technologies...
      </p>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {data?.map((tech: any) => (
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
                {tech.trend_score}
              </span>
            </div>

            <div
              className="
                mt-2
                h-2
                rounded-full
                bg-pink-100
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
                  width: `${tech.trend_score}%`,
                }}
              />
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}