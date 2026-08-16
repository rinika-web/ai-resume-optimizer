import { z } from "zod";

/**
 * Category score
 *
 * Represents how well the resume aligns
 * with a specific area of the job.
 */
export const categoryScoreSchema = z.object({
  name: z.string(),
  score: z.number().min(0).max(100),
});

/**
 * Missing skill / requirement
 */
export const missingSkillSchema = z.object({
  name: z.string(),

  importance: z.enum([
    "required",
    "preferred",
  ]),

  reason: z.string(),
});

/**
 * Keyword
 */
export const keywordSchema = z.object({
  name: z.string(),
  reason: z.string().optional(),
});

/**
 * Keyword analysis
 */
export const keywordAnalysisSchema = z.object({
  matched: z.array(keywordSchema),

  missing: z.array(keywordSchema),

  underrepresented: z.array(keywordSchema),
});

/**
 * Recommendation
 */
export const recommendationSchema = z.object({
  title: z.string(),

  description: z.string(),

  priority: z.enum([
    "high",
    "medium",
    "low",
  ]),
});

/**
 * Complete AI resume analysis result
 */
export const analysisResultSchema = z.object({
  overallScore: z
    .number()
    .min(0)
    .max(100),

  categoryScores: z.array(
    categoryScoreSchema
  ),

  matchedSkills: z.array(
    z.string()
  ),

  missingSkills: z.array(
    missingSkillSchema
  ),

  keywordAnalysis: keywordAnalysisSchema,

  recommendations: z.array(
    recommendationSchema
  ),
});

/**
 * TypeScript type inferred directly
 * from the Zod schema.
 */
export type AnalysisResult = z.infer<
  typeof analysisResultSchema
>;