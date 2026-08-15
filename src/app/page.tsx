import Navbar from "@/src/components/landing/Navbar";
import Hero from "@/src/components/landing/Hero";
import Features from "@/src/components/landing/Features";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Features />
      </main>

      <footer className="border-t border-neutral-200">
        <div className="mx-auto max-w-7xl px-6 py-8 text-sm text-neutral-500">
          © {new Date().getFullYear()} AI Resume Optimizer
        </div>
      </footer>
    </>
  );
}