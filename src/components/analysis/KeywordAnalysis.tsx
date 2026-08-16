import { AlertCircle, Check, Minus } from "lucide-react";

interface Keyword {
  name: string;
  reason?: string;
}

interface KeywordAnalysisProps {
  matched: Keyword[];
  missing: Keyword[];
  underrepresented: Keyword[];
}

export default function KeywordAnalysis({
  matched,
  missing,
  underrepresented,
}: KeywordAnalysisProps) {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
      <div className="mb-8">
        <p className="text-sm font-medium uppercase tracking-widest text-neutral-500">
          ATS & Language
        </p>

        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          Keyword Analysis
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-500">
          See which important terms from the job description are already
          represented in your resume and which ones need attention.
        </p>
      </div>

      <div className="space-y-8">
        {/* Matched */}
        <KeywordGroup
          title="Matched Keywords"
          description="Important job-specific terms already represented in your resume."
          keywords={matched}
          type="matched"
        />

        {/* Missing */}
        <KeywordGroup
          title="Missing Keywords"
          description="Important terms from the job description that are not clearly present in your resume."
          keywords={missing}
          type="missing"
        />

        {/* Underrepresented */}
        <KeywordGroup
          title="Underrepresented Keywords"
          description="Terms that appear weakly or lack enough supporting evidence in your resume."
          keywords={underrepresented}
          type="underrepresented"
        />
      </div>
    </section>
  );
}

interface KeywordGroupProps {
  title: string;
  description: string;
  keywords: Keyword[];
  type: "matched" | "missing" | "underrepresented";
}

function KeywordGroup({
  title,
  description,
  keywords,
  type,
}: KeywordGroupProps) {
  const icon =
    type === "matched" ? (
      <Check size={14} strokeWidth={3} />
    ) : type === "missing" ? (
      <AlertCircle size={14} strokeWidth={2.5} />
    ) : (
      <Minus size={14} strokeWidth={2.5} />
    );

  const iconClass =
    type === "matched"
      ? "bg-black text-white"
      : "border border-neutral-300 bg-white text-neutral-600";

  return (
    <div>
      <div className="mb-4">
        <h3 className="font-semibold text-neutral-900">
          {title}
        </h3>

        <p className="mt-1 text-sm leading-6 text-neutral-500">
          {description}
        </p>
      </div>

      {keywords.length > 0 ? (
        <div className="flex flex-wrap gap-3">
          {keywords.map((keyword) => (
            <div
              key={keyword.name}
              className="group rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${iconClass}`}
                >
                  {icon}
                </span>

                <span className="text-sm font-medium text-neutral-800">
                  {keyword.name}
                </span>
              </div>

              {keyword.reason && (
                <p className="mt-2 max-w-sm text-xs leading-5 text-neutral-500">
                  {keyword.reason}
                </p>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-neutral-400">
          No keywords identified in this category.
        </p>
      )}
    </div>
  );
}