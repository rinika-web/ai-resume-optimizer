import { z } from "zod";

export const analysisSchema = z.object({
  categoryScores: z.array(
    z.object({
      name: z.string(),
      score: z.number().min(0).max(100),
    })
  ),

  matchedSkills: z.array(z.string()),

  missingSkills: z.array(
    z.object({
      name: z.string(),
      importance: z.enum([
        "required",
        "preferred",
      ]),
      reason: z.string(),
    })
  ),

  keywordAnalysis: z.object({
    matched: z.array(
      z.object({
        name: z.string(),
      })
    ),

    missing: z.array(
      z.object({
        name: z.string(),
        reason: z.string(),
      })
    ),

    underrepresented: z.array(
      z.object({
        name: z.string(),
        reason: z.string(),
      })
    ),
  }),

  recommendations: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
      priority: z.enum([
        "high",
        "medium",
        "low",
      ]),
    })
  ),
});

export type AnalysisResult =
  z.infer<typeof analysisSchema> & {
    overallScore: number;
  };