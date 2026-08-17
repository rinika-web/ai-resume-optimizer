import { GoogleGenAI } from "@google/genai";

import {
  analysisSchema,
  type AnalysisResult,
} from "./schema";

import { buildAnalysisPrompt } from "./prompt";

interface AnalyzeResumeInput {
  resumeText: string;
  jobDescription: string;
  jobTitle?: string;
  company?: string;
}

/*
 * Each category contributes differently
 * to the final resume-job match score.
 */
const CATEGORY_WEIGHTS: Record<
  string,
  number
> = {
  "Technical Skills": 0.3,
  Experience: 0.25,
  Projects: 0.15,
  Keywords: 0.15,
  "Resume Structure": 0.15,
};

function calculateOverallScore(
  categoryScores: {
    name: string;
    score: number;
  }[]
) {
  let weightedScore = 0;

  for (const category of categoryScores) {
    const weight =
      CATEGORY_WEIGHTS[category.name] ?? 0;

    weightedScore +=
      category.score * weight;
  }

  return Math.round(weightedScore);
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


async function generateAnalysis(
  prompt: string
) {
  const maxRetries = 3;

  for (
    let attempt = 1;
    attempt <= maxRetries;
    attempt++
  ) {
    try {
      return await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });
    } catch (error) {
      console.error(
        `Gemini attempt ${attempt} failed:`,
        error
      );

      if (attempt === maxRetries) {
        throw error;
      }

      /*
       * Exponential backoff:
       *
       * attempt 1 → wait 2 seconds
       * attempt 2 → wait 4 seconds
       */
      const delay =
        2000 * Math.pow(2, attempt - 1);

      await new Promise((resolve) =>
        setTimeout(resolve, delay)
      );
    }
  }

  throw new Error(
    "Unable to generate resume analysis."
  );
}



export async function analyzeResume({
  resumeText,
  jobDescription,
  jobTitle,
  company,
}: AnalyzeResumeInput): Promise<AnalysisResult> {
  /*
   * Basic server-side validation.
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
   * Build the prompt that will be sent to Gemini.
   */
  const prompt = buildAnalysisPrompt({
    resumeText,
    jobDescription,
    jobTitle,
    company,
  });

  /*
   * Ask Gemini for structured JSON.
   */
  /*const response =
    await ai.models.generateContent({
      model: "gemini-3.6-flash",

      contents: prompt,

      config: {
        responseMimeType: "application/json",
        //temperature: 0.2,
      },
    });*/

    const response =
  await generateAnalysis(prompt);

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
    parsedResponse = JSON.parse(text);
  } catch {
    throw new Error(
      "Gemini returned invalid JSON."
    );
  }

  /*
   * Validate Gemini's output with Zod.
   */
  const result =
    analysisSchema.safeParse(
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

  /*
   * Gemini only evaluates the categories.
   *
   * We calculate the overall score ourselves
   * so the final score is deterministic.
   */
  const overallScore =
    calculateOverallScore(
      result.data.categoryScores
    );

  /*
   * Return the final application-level
   * AnalysisResult.
   */
  return {
    ...result.data,
    overallScore,
  };
}