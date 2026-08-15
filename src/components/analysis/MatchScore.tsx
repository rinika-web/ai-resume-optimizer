interface MatchScoreProps {
  score: number;
}

export default function MatchScore({ score }: MatchScoreProps) {
  const radius = 78;
  const circumference = 2 * Math.PI * radius;

  const progress = Math.min(Math.max(score, 0), 100);

  const offset =
    circumference - (progress / 100) * circumference;

  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-8">
      <div className="flex flex-col items-center justify-center">
        <p className="text-sm font-medium uppercase tracking-widest text-neutral-500">
          Overall Match
        </p>

        <div className="relative mt-6 h-52 w-52">
          <svg
            viewBox="0 0 200 200"
            className="h-full w-full -rotate-90"
          >
            {/* Background circle */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="12"
              className="text-neutral-100"
            />

            {/* Progress circle */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="text-black transition-all duration-700 ease-out"
            />
          </svg>

          {/* Score in center */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-semibold tracking-tight text-neutral-950">
              {score}
            </span>

            <span className="text-sm text-neutral-500">
              / 100
            </span>
          </div>
        </div>

        <h2 className="mt-4 text-2xl font-semibold">
          Strong Match
        </h2>

        <p className="mt-2 max-w-md text-center text-sm leading-6 text-neutral-500">
          Your resume has a strong alignment with this job, but there are
          still some areas that could be improved.
        </p>
      </div>
    </section>
  );
}