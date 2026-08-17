"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import MatchScore from "@/src/components/analysis/MatchScore";
import CategoryScores from "@/src/components/analysis/CategoryScores";
import MatchedSkills from "@/src/components/analysis/MatchedSkills";
import MissingSkills from "@/src/components/analysis/MissingSkills";
import KeywordAnalysis from "@/src/components/analysis/KeywordAnalysis";
import Recommendations from "@/src/components/analysis/Recommendations";
import OptimizeResumeButton from "@/src/components/optimization/OptimizeResumeButton";

interface AnalysisData {
  id: string;
  resumeText: string;
  jobDescription: string;
  jobTitle: string;
  company: string;
  analysis: {
    overallScore: number;

    categoryScores: {
      name: string;
      score: number;
    }[];

    matchedSkills: string[];

    missingSkills: {
      name: string;
      importance: "required" | "preferred";
      reason: string;
    }[];

    keywordAnalysis: {
      matched: {
        name: string;
      }[];

      missing: {
        name: string;
        reason: string;
      }[];

      underrepresented: {
        name: string;
        reason: string;
      }[];
    };

    recommendations: {
      title: string;
      description: string;
      priority: "high" | "medium" | "low";
    }[];
  };
}

export default function AnalysisPage() {
  const params = useParams();
  const router = useRouter();

  const [data, setData] =
    useState<AnalysisData | null>(null);

  const [loading, setLoading] =
    useState(true);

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
      const parsed: AnalysisData =
        JSON.parse(stored);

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

  /*
   * Loading state
   */
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-50">
        <p className="text-sm text-neutral-500">
          Loading analysis...
        </p>
      </main>
    );
  }

  /*
   * No data
   */
  if (!data) {
    return null;
  }

  const analysis = data.analysis;

  /*
   * Debug logs
   *
   * Remove these once everything is confirmed working.
   */
  console.log(
    "FULL ANALYSIS:",
    analysis
  );

  console.log(
    "OVERALL SCORE:",
    analysis.overallScore
  );

  console.log(
    "CATEGORY SCORES:",
    analysis.categoryScores
  );

  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-5xl px-6 py-12">

        {/* Header */}

        <div className="mb-10">
          <p className="text-sm font-medium uppercase tracking-widest text-neutral-500">
            Resume Analysis
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950">
            {data.jobTitle || "Job Match Analysis"}
          </h1>

          {data.company && (
            <p className="mt-2 text-sm text-neutral-500">
              {data.company}
            </p>
          )}

          <p className="mt-4 max-w-2xl text-sm leading-6 text-neutral-500">
            Heres how your current resume aligns
            with this specific job description.
          </p>
        </div>

        {/* Overall Score + Category Scores */}

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <MatchScore
            score={analysis.overallScore}
          />

          <CategoryScores
            categories={
              analysis.categoryScores
            }
          />
        </div>

        {/* Matched Skills */}

        <div className="mt-6">
          <MatchedSkills
            skills={
              analysis.matchedSkills
            }
          />
        </div>

        {/* Missing Skills */}

        <div className="mt-6">
          <MissingSkills
            skills={
              analysis.missingSkills
            }
          />
        </div>

        {/* Keyword Analysis */}

        <div className="mt-6">
          <KeywordAnalysis
            matched={
              analysis.keywordAnalysis
                .matched
            }
            missing={
              analysis.keywordAnalysis
                .missing
            }
            underrepresented={
              analysis.keywordAnalysis
                .underrepresented
            }
          />
        </div>

        {/* Recommendations */}

        <div className="mt-6">
          <Recommendations
            recommendations={
              analysis.recommendations
            }
          />
        </div>

        {/* Optimize Resume */}

        <section className="mt-10 rounded-2xl border border-neutral-200 bg-white p-8 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-neutral-500">
            Next Step
          </p>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            Tailor your resume for this job
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-neutral-500">
            Let AI rewrite your resume based on
            the job requirements while keeping
            your actual experience and skills
            intact.
          </p>

          <div className="mt-6 flex justify-center">
            <OptimizeResumeButton
              analysisId={
                params.id as string
              }
            />
          </div>
        </section>

      </div>
    </main>
  );
}