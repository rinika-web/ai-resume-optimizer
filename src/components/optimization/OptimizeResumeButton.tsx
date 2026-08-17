"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Sparkles } from "lucide-react";

interface OptimizeResumeButtonProps {
  analysisId: string;
}

export default function OptimizeResumeButton({
  analysisId,
}: OptimizeResumeButtonProps) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleOptimize() {
    setLoading(true);
    setError("");

    try {
      /*
       * Get the original analysis data.
       */
      const storedData = sessionStorage.getItem(
        `analysis-${analysisId}`
      );

      if (!storedData) {
        throw new Error(
          "Analysis data could not be found. Please analyze your resume again."
        );
      }

      const data = JSON.parse(storedData);

      /*
       * Send resume + job + analysis to
       * the optimization API.
       */
      const response = await fetch(
        "/api/optimize",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            resumeText: data.resumeText,
            jobDescription:
              data.jobDescription,
            jobTitle: data.jobTitle,
            company: data.company,
            analysis: data.analysis,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error ||
            "Failed to optimize your resume."
        );
      }

      /*
       * Temporarily store the optimization result.
       *
       * Database will replace this later.
       */
      sessionStorage.setItem(
        `optimization-${analysisId}`,
        JSON.stringify({
          id: analysisId,
          optimizedResume: result.data,
        })
      );

      /*
       * Navigate to optimization page.
       */
      router.push(
        `/analysis/${analysisId}/optimize`
      );
    } catch (error) {
      console.error(
        "Optimization error:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Unable to optimize your resume."
      );

      setLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={handleOptimize}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-xl bg-black px-6 py-3 font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2
              size={18}
              className="animate-spin"
            />

            Optimizing Resume...
          </>
        ) : (
          <>
            <Sparkles size={18} />

            Optimize My Resume
          </>
        )}
      </button>

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}