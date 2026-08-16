"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import MatchScore from "@/src/components/analysis/MatchScore";
import CategoryScores from "@/src/components/analysis/CategoryScores";
import MatchedSkills from "@/src/components/analysis/MatchedSkills";
import MissingSkills from "@/src/components/analysis/MissingSkills";
import KeywordAnalysis from "@/src/components/analysis/KeywordAnalysis";
import Recommendations from "@/src/components/analysis/Recommendations";

export default function AnalysisPage() {
  const params = useParams();
  const router = useRouter();

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = params.id;

    if (!id || typeof id !== "string") {
      router.push("/analyze");
      return;
    }

    const stored = sessionStorage.getItem(
      `analysis-${id}`
    );

    if (!stored) {
      router.push("/analyze");
      return;
    }

    try {
      const parsed = JSON.parse(stored);

      setData(parsed);
    } catch (error) {
      console.error(
        "Failed to read analysis:",
        error
      );

      router.push("/analyze");
    } finally {
      setLoading(false);
    }
  }, [params.id, router]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-neutral-500">
          Loading analysis...
        </p>
      </main>
    );
  }

  if (!data) {
    return null;
  }

  const analysis = data.analysis;

  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-5xl px-6 py-12">

        {/* Your existing header */}

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <MatchScore
            score={analysis.overallScore}
          />

          <CategoryScores
            categories={analysis.categoryScores}
          />
        </div>

        <div className="mt-6">
          <MatchedSkills
            skills={analysis.matchedSkills}
          />
        </div>

        <div className="mt-6">
          <MissingSkills
            skills={analysis.missingSkills}
          />
        </div>

        <div className="mt-6">
          <KeywordAnalysis
            matched={
              analysis.keywordAnalysis.matched
            }
            missing={
              analysis.keywordAnalysis.missing
            }
            underrepresented={
              analysis.keywordAnalysis
                .underrepresented
            }
          />
        </div>

        <div className="mt-6">
          <Recommendations
            recommendations={
              analysis.recommendations
            }
          />
        </div>

      </div>
    </main>
  );
}