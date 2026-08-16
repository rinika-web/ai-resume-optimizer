import { AlertTriangle } from "lucide-react";

interface MissingSkill {
  name: string;
  importance: "required" | "preferred";
  reason: string;
}

interface MissingSkillsProps {
  skills: MissingSkill[];
}

export default function MissingSkills({
  skills,
}: MissingSkillsProps) {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
      <div className="mb-6">
        <p className="text-sm font-medium uppercase tracking-widest text-neutral-500">
          Areas to Improve
        </p>

        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          Missing or weak requirements
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-500">
          These job requirements are not clearly demonstrated in your
          current resume. Review them before tailoring your application.
        </p>
      </div>

      {skills.length > 0 ? (
        <div className="space-y-4">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="rounded-xl border border-neutral-200 bg-neutral-50 p-5"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white">
                  <AlertTriangle
                    size={18}
                    className="text-neutral-700"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-semibold text-neutral-900">
                      {skill.name}
                    </h3>

                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        skill.importance === "required"
                          ? "bg-black text-white"
                          : "border border-neutral-200 bg-white text-neutral-600"
                      }`}
                    >
                      {skill.importance === "required"
                        ? "Required"
                        : "Preferred"}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-neutral-600">
                    {skill.reason}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6 text-sm text-neutral-500">
          No significant gaps were identified.
        </div>
      )}
    </section>
  );
}