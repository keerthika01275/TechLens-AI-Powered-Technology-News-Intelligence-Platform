import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { TechnologyList } from "@/components/dashboard/technology-list";
import { fetchHealth } from "@/lib/api";
import { StatsCard } from "@/components/cards/stats-card";
import { AnalyticsChart } from "@/components/charts/analytics-chart";

export default async function Home() {
  const health = await fetchHealth();
  return (
    <main className="flex min-h-screen">
      <Sidebar />

      <section className="flex-1 p-6">
  <div className="flex flex-col gap-6">
    <Topbar />

    <div
      className="
        glass
        rounded-[32px]
        p-8
        min-h-[calc(100vh-140px)]
      "
    >
      <div>
        <h1 className="text-5xl font-bold text-gradient">
          AI Technology Dashboard
        </h1>

        <p
          className="
            mt-4
            max-w-3xl
            text-lg
            text-[var(--text-secondary)]
          "
        >
          Discover technology trends, AI insights,
          research papers, analytics, and learning
          resources in one premium AI-powered platform.
        </p>
        <div
  className="
    mt-6
    inline-flex
    items-center
    gap-3
    rounded-2xl
    border
    border-pink-200
    bg-pink-50
    px-5
    py-3
  "
>
  <div
    className="
      h-3
      w-3
      rounded-full
      bg-green-500
    "
  />

  <p className="font-medium">
    Backend Status:
    <span className="ml-2 text-pink-600">
      {health.status}
    </span>
  </p>
</div>
      </div>

      
        <div
  className="
    mt-10
    grid
    grid-cols-1
    gap-6
    md:grid-cols-2
    xl:grid-cols-4
  "
>
  <StatsCard
    title="Trending Technologies"
    value="248"
    change="+18% this month"
    icon="trending"
  />

  <StatsCard
    title="AI Models"
    value="64"
    change="+9% this week"
    icon="brain"
  />

  <StatsCard
    title="Research Papers"
    value="1.2K"
    change="+32% growth"
    icon="book"
  />

  <StatsCard
    title="Daily Activity"
    value="89%"
    change="+12% engagement"
    icon="activity"
  />
</div>
<section className="mt-10">
  <div className="mb-6">
    <h2 className="text-2xl font-bold">
      Trending Technologies
    </h2>

    <p className="text-muted-foreground">
      Live data from TechLens backend
    </p>
  </div>

  <TechnologyList />
</section>
      
      <div
  className="
    mt-8
    grid
    grid-cols-1
    gap-6
    xl:grid-cols-3
  "
>
  <div className="xl:col-span-2">
    <AnalyticsChart />
  </div>

  <div
    className="
      glass
      rounded-[32px]
      p-6
    "
  >
    <h2 className="text-2xl font-bold">
      Recent Activity
    </h2>

    <div className="mt-6 space-y-5">
      <div className="flex items-start gap-4">
        <div
          className="
            mt-1
            h-3
            w-3
            rounded-full
            bg-pink-500
          "
        />

        <div>
          <p className="font-medium">
            New AI research paper added
          </p>

          <p
            className="
              text-sm
              text-[var(--text-secondary)]
            "
          >
            2 minutes ago
          </p>
        </div>
      </div>

      <div className="flex items-start gap-4">
        <div
          className="
            mt-1
            h-3
            w-3
            rounded-full
            bg-purple-400
          "
        />

        <div>
          <p className="font-medium">
            GitHub repository trending
          </p>

          <p
            className="
              text-sm
              text-[var(--text-secondary)]
            "
          >
            10 minutes ago
          </p>
        </div>
      </div>

      <div className="flex items-start gap-4">
        <div
          className="
            mt-1
            h-3
            w-3
            rounded-full
            bg-pink-300
          "
        />

        <div>
          <p className="font-medium">
            Analytics report updated
          </p>

          <p
            className="
              text-sm
              text-[var(--text-secondary)]
            "
          >
            1 hour ago
          </p>
        </div>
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