"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  useForm,
  SubmitHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  FileText,
  Loader2,
  Sparkles,
} from "lucide-react";

const analyzeSchema = z.object({
  resumeText: z
    .string()
    .trim()
    .min(
      100,
      "Please enter at least 100 characters of your resume."
    ),

  jobTitle: z
    .string()
    .trim()
    .min(2, "Please enter the job title."),

  company: z
    .string()
    .trim()
    .optional(),

  jobDescription: z
    .string()
    .trim()
    .min(
      100,
      "Please enter at least 100 characters of the job description."
    ),
});

type AnalyzeFormData = z.infer<
  typeof analyzeSchema
>;

interface AnalyzeFormProps {
  onSubmit?: (data: AnalyzeFormData) => void;
}

export default function AnalyzeForm({
  onSubmit,
}: AnalyzeFormProps) {
  const router = useRouter();

  const [serverError, setServerError] =
    useState("");

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<AnalyzeFormData>({
    resolver: zodResolver(analyzeSchema),

    defaultValues: {
      resumeText: "",
      jobTitle: "",
      company: "",
      jobDescription: "",
    },
  });

  const onFormSubmit: SubmitHandler<
    AnalyzeFormData
  > = async (data) => {
    setServerError("");

    try {
      const response = await fetch(
        "/api/analyze",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      if (
        !response.ok ||
        !result.success
      ) {
        throw new Error(
          result.error ||
            "Something went wrong while analyzing your resume."
        );
      }

      /*
       * Temporary storage.
       *
       * We will replace this with PostgreSQL
       * when we build the database phase.
       */
      const analysisId =
        crypto.randomUUID();

      sessionStorage.setItem(
        `analysis-${analysisId}`,
        JSON.stringify({
          id: analysisId,

          resumeText:
            data.resumeText,

          jobDescription:
            data.jobDescription,

          jobTitle:
            data.jobTitle,

          company:
            data.company || "",

          analysis:
            result.data,
        })
      );

      onSubmit?.(data);

      router.push(
        `/analysis/${analysisId}`
      );
    } catch (error) {
      console.error(
        "Analysis error:",
        error
      );

      setServerError(
        error instanceof Error
          ? error.message
          : "Unable to analyze your resume. Please try again."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(
        onFormSubmit
      )}
      className="space-y-8"
    >
      {/* =========================
          Resume
      ========================== */}

      <section className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
        <div className="mb-6 flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100">
            <FileText size={20} />
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              Your Resume
            </h2>

            <p className="mt-1 text-sm text-neutral-500">
              Paste the text from your current
              resume.
            </p>
          </div>
        </div>

        <textarea
          {...register("resumeText")}
          placeholder={`Paste your resume here...

Example:

Frontend Developer

Experience
Frontend Developer — ABC Company
• Built responsive applications using React
• Integrated REST APIs
• Improved website performance

Skills
React, Next.js, JavaScript, Node.js, PostgreSQL`}
          rows={14}
          className="w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-4 text-sm leading-6 outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white"
        />

        {errors.resumeText && (
          <p className="mt-2 text-sm text-red-500">
            {errors.resumeText.message}
          </p>
        )}
      </section>

      {/* =========================
          Job
      ========================== */}

      <section className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
        <div className="mb-6 flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100">
            <Sparkles size={20} />
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              Target Job
            </h2>

            <p className="mt-1 text-sm text-neutral-500">
              Tell us about the position you
              want to apply for.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Job Title */}

          <div>
            <label
              htmlFor="jobTitle"
              className="mb-2 block text-sm font-medium"
            >
              Job Title
            </label>

            <input
              id="jobTitle"
              {...register("jobTitle")}
              placeholder="e.g. Software Engineer"
              className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white"
            />

            {errors.jobTitle && (
              <p className="mt-2 text-sm text-red-500">
                {errors.jobTitle.message}
              </p>
            )}
          </div>

          {/* Company */}

          <div>
            <label
              htmlFor="company"
              className="mb-2 block text-sm font-medium"
            >
              Company

              <span className="ml-2 text-neutral-400">
                Optional
              </span>
            </label>

            <input
              id="company"
              {...register("company")}
              placeholder="e.g. Google"
              className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white"
            />
          </div>
        </div>

        {/* Job Description */}

        <div className="mt-5">
          <label
            htmlFor="jobDescription"
            className="mb-2 block text-sm font-medium"
          >
            Job Description
          </label>

          <textarea
            id="jobDescription"
            {...register(
              "jobDescription"
            )}
            placeholder={`Paste the complete job description here...

Include:
• Responsibilities
• Required skills
• Preferred qualifications
• Experience requirements
• Education requirements`}
            rows={14}
            className="w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-4 text-sm leading-6 outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white"
          />

          {errors.jobDescription && (
            <p className="mt-2 text-sm text-red-500">
              {
                errors.jobDescription
                  .message
              }
            </p>
          )}
        </div>
      </section>

      {/* =========================
          Server Error
      ========================== */}

      {serverError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {serverError}
        </div>
      )}

      {/* =========================
          Submit
      ========================== */}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-xl bg-black px-6 py-3 font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2
                size={18}
                className="animate-spin"
              />

              Analyzing Resume...
            </>
          ) : (
            <>
              Analyze Resume

              <Sparkles size={18} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}