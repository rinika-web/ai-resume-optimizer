import { Search, Target, WandSparkles } from "lucide-react";

const features = [
  {
    number: "01",
    icon: Search,
    title: "Analyze",
    description:
      "Compare your resume against the requirements, skills, responsibilities, and keywords in a specific job description.",
  },
  {
    number: "02",
    icon: Target,
    title: "Find the Gaps",
    description:
      "Identify missing skills, weak evidence, keyword gaps, and sections that need improvement for the target position.",
  },
  {
    number: "03",
    icon: WandSparkles,
    title: "Optimize",
    description:
      "Generate a job-specific resume that improves alignment while keeping your real experience and qualifications intact.",
  },
];

export default function Features() {
  return (
    <section id="how-it-works" className="border-b border-neutral-200">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-neutral-500">
            How it works
          </p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            From job description to a targeted resume.
          </h2>
        </div>

        <div
          id="features"
          className="grid gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 md:grid-cols-3"
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.number}
                className="bg-white p-8"
              >
                <div className="mb-10 flex items-center justify-between">
                  <span className="text-sm text-neutral-400">
                    {feature.number}
                  </span>

                  <Icon size={22} className="text-neutral-700" />
                </div>

                <h3 className="mb-3 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="leading-7 text-neutral-600">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}