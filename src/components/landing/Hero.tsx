import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="border-b border-neutral-200">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-sm text-neutral-600">
            <Sparkles size={16} />
            <span>AI-powered job-specific resume optimization</span>
          </div>

          <h1 className="text-5xl font-semibold tracking-tight text-neutral-950 sm:text-6xl lg:text-7xl">
            Optimize your resume
            <span className="block text-neutral-500">
              for the job you actually want.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-neutral-600">
            Analyze your resume against a specific job description, discover
            what is missing, and create a stronger resume tailored to that
            opportunity.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/analyze"
              className="inline-flex items-center gap-2 rounded-lg bg-black px-6 py-3 font-medium text-white transition hover:bg-neutral-800"
            >
              Analyze My Resume
              <ArrowRight size={18} />
            </Link>

            <Link
              href="#how-it-works"
              className="rounded-lg border border-neutral-300 px-6 py-3 font-medium text-neutral-700 transition hover:bg-neutral-50"
            >
              See How It Works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}