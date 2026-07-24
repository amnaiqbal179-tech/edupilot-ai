import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col justify-between">
      {/* Navbar */}
      <header className="max-w-7xl mx-auto w-full px-6 py-6 flex justify-between items-center border-b border-slate-800">
        <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
          EduPilot AI 🚀
        </div>
        <div className="space-x-4">
          <Link href="/login" className="px-4 py-2 text-sm text-slate-300 hover:text-white transition">
            Login
          </Link>
          <Link href="/dashboard" className="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-500 rounded-lg font-medium transition shadow-lg shadow-blue-500/20">
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-4xl mx-auto px-6 text-center py-20">
        <div className="inline-block px-4 py-1.5 mb-6 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-semibold tracking-wide uppercase">
          Your Intelligent Academic Companion
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
          Supercharge Your Studies with <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">EduPilot AI</span>
        </h1>
        <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
          Automate assignments, summarize lecture notes instantly, generate custom study roadmaps, and ace your exams effortlessly.
        </p>
        <div className="flex justify-center space-x-4">
          <Link href="/dashboard" className="px-8 py-3.5 bg-blue-600 hover:bg-blue-500 font-semibold rounded-xl transition shadow-xl shadow-blue-500/25">
            Launch Workspace 🚀
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        © 2026 EduPilot AI. Built for smart academic success.
      </footer>
    </div>
  );
}