import { Check } from "lucide-react";

interface MatchedSkillsProps {
  skills: string[];
}

export default function MatchedSkills({
  skills,
}: MatchedSkillsProps) {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
      <div className="mb-6">
        <p className="text-sm font-medium uppercase tracking-widest text-neutral-500">
          Strong Matches
        </p>

        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          Skills you already have
        </h2>

        <p className="mt-2 text-sm leading-6 text-neutral-500">
          These skills and technologies from the job description are
          supported by your current resume.
        </p>
      </div>

      {skills.length > 0 ? (
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <div
              key={skill}
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-sm font-medium text-neutral-800"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-white">
                <Check size={12} strokeWidth={3} />
              </span>

              {skill}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-neutral-500">
          No matching skills were identified.
        </p>
      )}
    </section>
  );
}