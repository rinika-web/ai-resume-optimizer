import { GoogleGenAI } from "@google/genai";

import {
  analysisResultSchema,
  type AnalysisResult,
} from "./schema";

import { buildAnalysisPrompt } from "./prompt";

interface AnalyzeResumeInput {
  resumeText: string;
  jobDescription: string;
  jobTitle?: string;
  company?: string;
}

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is not configured.");
}

const ai = new GoogleGenAI({
  apiKey,
});

export async function analyzeResume({
  resumeText,
  jobDescription,
  jobTitle,
  company,
}: AnalyzeResumeInput): Promise<AnalysisResult> {
  if (!resumeText.trim()) {
    throw new Error("Resume text is required.");
  }

  if (!jobDescription.trim()) {
    throw new Error("Job description is required.");
  }

  const prompt = buildAnalysisPrompt({
    resumeText,
    jobDescription,
    jobTitle,
    company,
  });

  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      temperature: 0.2,
    },
  });

  const text = response.text;

  if (!text) {
    throw new Error("Gemini returned an empty response.");
  }

  let parsedResponse: unknown;

  try {
    parsedResponse = JSON.parse(text);
  } catch {
    throw new Error(
      "Gemini returned invalid JSON."
    );
  }

  const result =
    analysisResultSchema.safeParse(
      parsedResponse
    );

  if (!result.success) {
    console.error(
      "Invalid Gemini response:",
      result.error.flatten()
    );

    throw new Error(
      "Gemini returned data in an unexpected format."
    );
  }

  return result.data;
}