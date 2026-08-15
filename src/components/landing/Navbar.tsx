import Link from "next/link";
import { FileText } from "lucide-react";

export default function Navbar() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold tracking-tight"
        >
          <FileText size={22} />
          <span>AI Resume Optimizer</span>
        </Link>

        <nav className="flex items-center gap-8 text-sm text-neutral-600">
          <Link
            href="#how-it-works"
            className="transition hover:text-black"
          >
            How it works
          </Link>

          <Link
            href="#features"
            className="transition hover:text-black"
          >
            Features
          </Link>

          <Link
            href="/analyze"
            className="rounded-lg bg-black px-4 py-2 font-medium text-white transition hover:bg-neutral-800"
          >
            Analyze Resume
          </Link>
        </nav>
      </div>
    </header>
  );
}