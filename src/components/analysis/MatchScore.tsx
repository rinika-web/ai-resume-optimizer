interface MatchScoreProps {
  score: number;
}

function getMatchStatus(score: number) {
  if (score >= 80) {
    return {
      title: "Strong Match",
      description:
        "Your resume aligns strongly with this job, with only a few areas that may need improvement.",
    };
  }

  if (score >= 60) {
    return {
      title: "Good Match",
      description:
        "Your resume shows good alignment with this job, but some requirements could be strengthened.",
    };
  }

  if (score >= 40) {
    return {
      title: "Partial Match",
      description:
        "Your resume has some relevant alignment with this job, but several important requirements are missing or weakly demonstrated.",
    };
  }

  return {
    title: "Low Match",
    description:
      "Your resume has limited alignment with this job. Several important requirements are not clearly demonstrated.",
  };
}

function normalizeScore(score: number) {
  if (!Number.isFinite(score)) {
    return 0;
  }

  return Math.round(
    Math.min(Math.max(score, 0), 100)
  );
}

export default function MatchScore({
  score,
}: MatchScoreProps) {
  const normalizedScore =
    normalizeScore(score);

  const radius = 78;

  const circumference =
    2 * Math.PI * radius;

  const offset =
    circumference -
    (normalizedScore / 100) *
      circumference;

  const matchStatus =
    getMatchStatus(normalizedScore);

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
            {/* Background */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="12"
              className="text-neutral-100"
            />

            {/* Progress */}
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

          {/* Score */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-semibold tracking-tight text-neutral-950">
              {normalizedScore}
            </span>

            <span className="text-sm text-neutral-500">
              / 100
            </span>
          </div>
        </div>

        <h2 className="mt-4 text-2xl font-semibold">
          {matchStatus.title}
        </h2>

        <p className="mt-2 max-w-md text-center text-sm leading-6 text-neutral-500">
          {matchStatus.description}
        </p>
      </div>
    </section>
  );
}