import { z } from "zod";
import { NextResponse } from "next/server";

import { analyzeResume } from "@/src/lib/analysis/analyzeResume";

const analyzeRequestSchema = z.object({
  resumeText: z
    .string()
    .trim()
    .min(50, "Resume text is too short."),

  jobDescription: z
    .string()
    .trim()
    .min(50, "Job description is too short."),

  jobTitle: z
    .string()
    .trim()
    .optional(),

  company: z
    .string()
    .trim()
    .optional(),
});

export async function POST(
  request: Request
) {
  try {
    const body = await request.json();

    const validation =
      analyzeRequestSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid request.",
          details: validation.error.flatten(),
        },
        {
          status: 400,
        }
      );
    }

    const {
      resumeText,
      jobDescription,
      jobTitle,
      company,
    } = validation.data;

    const analysis = await analyzeResume({
      resumeText,
      jobDescription,
      jobTitle,
      company,
    });

    return NextResponse.json({
      success: true,
      data: analysis,
    });
  } catch (error) {
  console.error(
    "Resume analysis error:",
    error
  );

  const status =
    (error as { status?: number }).status;

  if (status === 503) {
    return NextResponse.json(
      {
        success: false,
        error:
          "The AI service is temporarily busy. Please try again in a moment.",
      },
      {
        status: 503,
      }
    );
  }

  if (status === 429) {
    return NextResponse.json(
      {
        success: false,
        error:
          "Too many AI requests. Please wait a moment and try again.",
      },
      {
        status: 429,
      }
    );
  }

  return NextResponse.json(
    {
      success: false,
      error:
        "Failed to analyze the resume. Please try again.",
    },
    {
      status: 500,
    }
  );
}
}