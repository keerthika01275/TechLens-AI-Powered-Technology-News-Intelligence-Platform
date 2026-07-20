import { fetchTechnology } from "@/lib/api";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function TechnologyPage({
  params,
}: Props) {
  const { id } = await params;

  const technology =
    await fetchTechnology(id);

  return (
    <main className="min-h-screen p-8">
      <div
        className="
          glass
          rounded-[32px]
          p-10
        "
      >
        <div className="flex items-center gap-4">
          <div
            className="
              rounded-full
              bg-pink-100
              px-4
              py-2
              text-sm
              font-medium
              text-pink-600
            "
          >
            {technology.category}
          </div>

          <div
            className="
              rounded-full
              bg-green-100
              px-4
              py-2
              text-sm
              font-medium
              text-green-600
            "
          >
            Trend Score:
            {" "}
            {technology.trend_score}
          </div>
        </div>

        <h1
          className="
            mt-6
            text-5xl
            font-bold
          "
        >
          {technology.name}
        </h1>

        <p
          className="
            mt-6
            max-w-3xl
            text-lg
            leading-8
            text-muted-foreground
          "
        >
          {technology.description}
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="glass rounded-3xl p-6">
            <h3 className="font-semibold">
              Importance
            </h3>

            <p
              className="
                mt-3
                text-sm
                text-muted-foreground
              "
            >
              Critical modern technology
              with growing ecosystem and
              developer adoption.
            </p>
          </div>

          <div className="glass rounded-3xl p-6">
            <h3 className="font-semibold">
              Learning Difficulty
            </h3>

            <p
              className="
                mt-3
                text-sm
                text-muted-foreground
              "
            >
              Beginner to intermediate
              learning curve.
            </p>
          </div>

          <div className="glass rounded-3xl p-6">
            <h3 className="font-semibold">
              Future Growth
            </h3>

            <p
              className="
                mt-3
                text-sm
                text-muted-foreground
              "
            >
              Strong future demand across
              industry and startups.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}