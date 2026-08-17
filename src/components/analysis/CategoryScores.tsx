interface CategoryScore {
  name: string;
  score: number;
}

interface CategoryScoresProps {
  categories: CategoryScore[];
}

function normalizeScore(score: number) {
  if (!Number.isFinite(score)) {
    return 0;
  }

  return Math.round(
    Math.min(Math.max(score, 0), 100)
  );
}

export default function CategoryScores({
  categories,
}: CategoryScoresProps) {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
      <div className="mb-8">
        <p className="text-sm font-medium uppercase tracking-widest text-neutral-500">
          Detailed Analysis
        </p>

        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          Match by Category
        </h2>

        <p className="mt-2 text-sm leading-6 text-neutral-500">
          See how your resume performs across the
          areas that matter for this position.
        </p>
      </div>

      <div className="space-y-7">
        {categories.map((category) => {
          const score = normalizeScore(
            category.score
          );

          return (
            <div key={category.name}>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-neutral-800">
                  {category.name}
                </span>

                <span className="text-sm font-semibold text-neutral-950">
                  {score}%
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-neutral-100">
                <div
                  className="h-full rounded-full bg-black transition-all duration-700 ease-out"
                  style={{
                    width: `${score}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}