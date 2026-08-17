"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Sparkles,
} from "lucide-react";

interface OptimizedResume {
  summary: string;

  skills: string[];

  experience: {
    company: string;
    role: string;
    duration: string;
    bullets: string[];
  }[];

  projects: {
    name: string;
    description: string;
    technologies: string[];
  }[];

  sectionSuggestions: {
    section: string;
    current: string;
    suggested: string;
    reason: string;
    priority: "high" | "medium" | "low";
  }[];
}

export default function OptimizePage() {
  const params = useParams();
  const router = useRouter();

  const id = params.id as string;

  const [resume, setResume] =
    useState<OptimizedResume | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    try {
      const storedData =
        sessionStorage.getItem(
          `optimization-${id}`
        );

      if (!storedData) {
        setError(
          "Optimized resume could not be found. Please optimize your resume again."
        );

        return;
      }

      const parsedData =
        JSON.parse(storedData);

      setResume(
        parsedData.optimizedResume
      );
    } catch (error) {
      console.error(
        "Failed to load optimized resume:",
        error
      );

      setError(
        "Unable to load the optimized resume."
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-neutral-50 px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="flex min-h-[60vh] items-center justify-center">
            <div className="text-center">
              <Sparkles
                size={32}
                className="mx-auto animate-pulse"
              />

              <h1 className="mt-4 text-xl font-semibold">
                Preparing your optimized resume...
              </h1>

              <p className="mt-2 text-sm text-neutral-500">
                Loading your personalized recommendations.
              </p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (error || !resume) {
    return (
      <main className="min-h-screen bg-neutral-50 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-2xl border border-red-200 bg-white p-8 text-center">
            <h1 className="text-xl font-semibold">
              Unable to load optimization
            </h1>

            <p className="mt-2 text-sm text-neutral-500">
              {error}
            </p>

            <button
              type="button"
              onClick={() =>
                router.push(
                  `/analysis/${id}`
                )
              }
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-medium text-white hover:bg-neutral-800"
            >
              <ArrowLeft size={16} />
              Back to Analysis
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <header className="mb-10">
          <button
            type="button"
            onClick={() =>
              router.push(
                `/analysis/${id}`
              )
            }
            className="mb-6 inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-black"
          >
            <ArrowLeft size={16} />
            Back to Analysis
          </button>

          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-black text-white">
              <Sparkles size={22} />
            </div>

            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-neutral-500">
                Resume Optimization
              </p>

              <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                Your optimized resume
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-500">
                Your resume has been tailored to better
                align with the target job while preserving
                your actual experience.
              </p>
            </div>
          </div>
        </header>

        {/* Summary */}
        <section className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <FileText size={20} />

            <h2 className="text-xl font-semibold">
              Professional Summary
            </h2>
          </div>

          <p className="mt-5 text-sm leading-7 text-neutral-700">
            {resume.summary}
          </p>
        </section>

        {/* Skills */}
        <section className="mt-6 rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-semibold">
            Skills
          </h2>

          <div className="mt-5 flex flex-wrap gap-2">
            {resume.skills.map(
              (skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm text-neutral-700"
                >
                  {skill}
                </span>
              )
            )}
          </div>
        </section>

        {/* Experience */}
        <section className="mt-6 rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-semibold">
            Experience
          </h2>

          <div className="mt-6 space-y-8">
            {resume.experience.map(
              (experience, index) => (
                <div
                  key={`${experience.company}-${index}`}
                >
                  <div className="flex flex-col justify-between gap-1 sm:flex-row">
                    <div>
                      <h3 className="font-semibold">
                        {experience.role}
                      </h3>

                      <p className="text-sm text-neutral-500">
                        {experience.company}
                      </p>
                    </div>

                    <span className="text-sm text-neutral-500">
                      {experience.duration}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-3">
                    {experience.bullets.map(
                      (bullet, bulletIndex) => (
                        <li
                          key={bulletIndex}
                          className="flex gap-3 text-sm leading-6 text-neutral-700"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black" />

                          <span>
                            {bullet}
                          </span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              )
            )}
          </div>
        </section>

        {/* Projects */}
        <section className="mt-6 rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-semibold">
            Projects
          </h2>

          <div className="mt-6 space-y-8">
            {resume.projects.map(
              (project, index) => (
                <div key={`${project.name}-${index}`}>
                  <h3 className="font-semibold">
                    {project.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-neutral-700">
                    {project.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map(
                      (technology) => (
                        <span
                          key={technology}
                          className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs text-neutral-600"
                        >
                          {technology}
                        </span>
                      )
                    )}
                  </div>
                </div>
              )
            )}
          </div>
        </section>

        {/* Suggestions */}
        <section className="mt-6 rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <CheckCircle2 size={20} />

            <h2 className="text-xl font-semibold">
              Optimization Suggestions
            </h2>
          </div>

          <div className="mt-6 space-y-6">
            {resume.sectionSuggestions.map(
              (suggestion, index) => (
                <div
                  key={`${suggestion.section}-${index}`}
                  className="rounded-xl border border-neutral-200 p-5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-semibold">
                      {suggestion.section}
                    </h3>

                    <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium capitalize">
                      {suggestion.priority}
                    </span>
                  </div>

                  <div className="mt-5 grid gap-5 md:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        Current
                      </p>

                      <p className="mt-2 text-sm leading-6 text-neutral-600">
                        {suggestion.current}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        Suggested
                      </p>

                      <p className="mt-2 text-sm leading-6 text-neutral-800">
                        {suggestion.suggested}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-neutral-100 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Why this change
                    </p>

                    <p className="mt-2 text-sm leading-6 text-neutral-600">
                      {suggestion.reason}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        </section>

      </div>
    </main>
  );
}