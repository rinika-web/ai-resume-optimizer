import { ArrowUpRight, Lightbulb } from "lucide-react";

interface Recommendation {
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
}

interface RecommendationsProps {
  recommendations: Recommendation[];
}

export default function Recommendations({
  recommendations,
}: RecommendationsProps) {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
      <div className="mb-8">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100">
            <Lightbulb size={20} />
          </div>

          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-neutral-500">
              Action Plan
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Recommendations
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-500">
              Prioritized changes that can improve your resume alignment
              with this specific job.
            </p>
          </div>
        </div>
      </div>

      {recommendations.length > 0 ? (
        <div className="space-y-4">
          {recommendations.map((recommendation, index) => (
            <RecommendationCard
              key={`${recommendation.title}-${index}`}
              recommendation={recommendation}
              number={index + 1}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6 text-sm text-neutral-500">
          No additional recommendations were identified.
        </div>
      )}
    </section>
  );
}

interface RecommendationCardProps {
  recommendation: Recommendation;
  number: number;
}

function RecommendationCard({
  recommendation,
  number,
}: RecommendationCardProps) {
  const priorityStyles = {
    high: "bg-black text-white",
    medium: "border border-neutral-300 bg-white text-neutral-700",
    low: "border border-neutral-200 bg-neutral-50 text-neutral-500",
  };

  return (
    <article className="rounded-xl border border-neutral-200 bg-neutral-50 p-5 transition hover:border-neutral-300">
      <div className="flex gap-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-sm font-semibold text-neutral-500">
          {String(number).padStart(2, "0")}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-semibold text-neutral-900">
              {recommendation.title}
            </h3>

            <span
              className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${priorityStyles[recommendation.priority]}`}
            >
              {recommendation.priority} priority
            </span>
          </div>

          <p className="mt-2 text-sm leading-6 text-neutral-600">
            {recommendation.description}
          </p>
        </div>

        <ArrowUpRight
          size={18}
          className="hidden shrink-0 text-neutral-400 sm:block"
        />
      </div>
    </article>
  );
}