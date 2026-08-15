import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AnalyzeForm from "@/src/components/analyzer/AnalyzeForm";

export default function AnalyzePage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-black"
        >   
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-neutral-500">
            Resume Analysis
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
            How well does your resume fit this job?
          </h1>

          <p className="mt-5 text-lg leading-8 text-neutral-600">
            Paste your current resume and the job description. We&apos;ll
            compare them and identify the skills, experience, keywords, and
            sections that need attention.
          </p>
        </div>

        <AnalyzeForm />
      </div>
    </main>
  );
}