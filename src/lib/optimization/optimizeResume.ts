import { GoogleGenAI } from "@google/genai";

import {
  optimizedResumeSchema,
  type OptimizedResume,
} from "./schema";

import { buildOptimizationPrompt } from "./prompt";

import type { AnalysisResult } from "../analysis/schema";

interface OptimizeResumeInput {
  resumeText: string;
  jobDescription: string;
  jobTitle?: string;
  company?: string;
  analysis: AnalysisResult;
}

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error(
    "GEMINI_API_KEY is not configured."
  );
}

const ai = new GoogleGenAI({
  apiKey,
});

export async function optimizeResume({
  resumeText,
  jobDescription,
  jobTitle,
  company,
  analysis,
}: OptimizeResumeInput): Promise<OptimizedResume> {
  /*
   * Basic validation
   */
  if (!resumeText.trim()) {
    throw new Error(
      "Resume text is required."
    );
  }

  if (!jobDescription.trim()) {
    throw new Error(
      "Job description is required."
    );
  }

  /*
   * Build the optimization prompt.
   */
  const prompt =
    buildOptimizationPrompt({
      resumeText,
      jobDescription,
      jobTitle,
      company,
      analysis,
    });

  /*
   * Ask Gemini to generate the
   * optimized resume.
   */
  const response =
    await ai.models.generateContent({
      model: "gemini-3.6-flash",

      contents: prompt,

      config: {
        responseMimeType:
          "application/json",

        temperature: 0.2,
      },
    });

  /*
   * Gemini should return JSON because
   * responseMimeType is application/json.
   */
  const text = response.text;

  if (!text) {
    throw new Error(
      "Gemini returned an empty response."
    );
  }

  /*
   * Convert Gemini's JSON string
   * into a JavaScript object.
   */
  let parsedResponse: unknown;

  try {
    parsedResponse =
      JSON.parse(text);
  } catch {
    throw new Error(
      "Gemini returned invalid JSON."
    );
  }

  /*
   * Validate the generated object
   * against our Zod schema.
   */
  const result =
    optimizedResumeSchema.safeParse(
      parsedResponse
    );

  if (!result.success) {
    console.error(
      "Invalid Gemini optimization response:",
      result.error.flatten()
    );

    throw new Error(
      "Gemini returned optimization data in an unexpected format."
    );
  }

  /*
   * Return validated optimization data.
   */
  return result.data;
}