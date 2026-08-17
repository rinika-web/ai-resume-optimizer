import { NextResponse } from "next/server";

import { optimizeResume } from "@/src/lib/optimization/optimizeResume";
import type { AnalysisResult } from "@/src/lib/analysis/schema";

interface OptimizeRequestBody {
  resumeText: string;
  jobDescription: string;
  jobTitle?: string;
  company?: string;
  analysis: AnalysisResult;
}

export async function POST(
  request: Request
) {
  try {
    /*
     * Read request body.
     */
    const body =
      (await request.json()) as OptimizeRequestBody;

    const {
      resumeText,
      jobDescription,
      jobTitle,
      company,
      analysis,
    } = body;

    /*
     * Validate required fields.
     */
    if (
      !resumeText ||
      !resumeText.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Resume text is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !jobDescription ||
      !jobDescription.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Job description is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!analysis) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Resume analysis is required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Generate optimized resume.
     */
    const optimizedResume =
      await optimizeResume({
        resumeText,
        jobDescription,
        jobTitle,
        company,
        analysis,
      });

    /*
     * Return successful response.
     */
    return NextResponse.json(
      {
        success: true,
        data: optimizedResume,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "Resume optimization error:",
      error
    );

    /*
     * Handle known errors.
     */
    if (error instanceof Error) {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
        },
        {
          status: 500,
        }
      );
    }

    /*
     * Fallback error.
     */
    return NextResponse.json(
      {
        success: false,
        error:
          "Failed to optimize the resume.",
      },
      {
        status: 500,
      }
    );
  }
}