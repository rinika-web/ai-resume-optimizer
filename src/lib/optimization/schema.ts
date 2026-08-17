import { z } from "zod";

export const optimizedResumeSchema = z.object({
  summary: z.string(),

  skills: z.array(
    z.string()
  ),

  experience: z.array(
    z.object({
      company: z.string(),
      role: z.string(),
      duration: z.string(),
      bullets: z.array(
        z.string()
      ),
    })
  ),

  projects: z.array(
    z.object({
      name: z.string(),
      description: z.string(),
      technologies: z.array(
        z.string()
      ),
    })
  ),

  sectionSuggestions: z.array(
    z.object({
      section: z.string(),
      current: z.string(),
      suggested: z.string(),
      reason: z.string(),
      priority: z.enum([
        "high",
        "medium",
        "low",
      ]),
    })
  ),
});

export type OptimizedResume =
  z.infer<
    typeof optimizedResumeSchema
  >;