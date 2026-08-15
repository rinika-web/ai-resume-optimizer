import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import MatchScore from "@/src/components/analysis/MatchScore";
import CategoryScores from "@/src/components/analysis/CategoryScores";
import MatchedSkills from "@/src/components/analysis/MatchedSkills";

interface AnalysisPageProps {
  params: Promise<{
    id: string;
  }>;
}

const categories = [
  {
    name: "Technical Skills",
    score: 91,
  },
  {
    name: "Experience",
    score: 76,
  },
  {
    name: "Projects",
    score: 84,
  },
  {
    name: "Keywords",
    score: 79,
  },
  {
    name: "Resume Structure",
    score: 88,
  },
];

export default async function AnalysisPage({
  params,
}: AnalysisPageProps) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
        <Link
          href="/analyze"
          className="mb-10 inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-black"
        >
          <ArrowLeft size={16} />
          Back to analysis
        </Link>

        <div className="mb-10">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-neutral-500">
            Resume Analysis
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
            Your resume analysis
          </h1>

          <p className="mt-4 text-neutral-600">
            Analysis ID: {id}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <MatchScore score={82} />
          <CategoryScores categories={categories} />
        </div>
<div className="mt-6">
  <MatchedSkills
    skills={[
      "React",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "REST APIs",
    ]}
  />
</div>

      </div>
    </main>
  );
}