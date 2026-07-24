"use client";

import { useState } from "react";
import Link from "next/link";

export default function StudyPlannerPage() {
  const [goal, setGoal] = useState("");
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<string | null>(null);

  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/ai/planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal }),
      });

      const data = await res.json();
      if (res.ok) {
        setPlan(data.planDetails);
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (error) {
      console.error("Planner error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800 border-r border-slate-700 hidden md:flex flex-col justify-between p-6">
        <div>
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent mb-10">
            EduPilot AI 🚀
          </div>
          <nav className="space-y-2">
            <Link href="/dashboard" className="block px-4 py-2.5 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition">
              📊 Dashboard
            </Link>
            <Link href="/dashboard/assignments" className="block px-4 py-2.5 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition">
              📝 Assignments
            </Link>
            <Link href="/dashboard/notes" className="block px-4 py-2.5 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition">
              💡 Notes AI
            </Link>
            <Link href="/dashboard/planner" className="block px-4 py-2.5 rounded-lg bg-blue-600 text-white font-medium shadow-lg shadow-blue-500/20">
              🤖 AI Study Planner
            </Link>
            <Link href="/dashboard/quiz" className="block px-4 py-2.5 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition">
              🎯 Quiz Generator
            </Link>
            <Link href="/dashboard/analytics" className="block px-4 py-2.5 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition">
              📈 Analytics
            </Link>
          </nav>
        </div>
        <div>
          <Link href="/login" className="block px-4 py-2.5 rounded-lg text-red-400 hover:bg-red-500/10 transition">
            🚪 Logout
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-3xl font-bold mb-2">AI Study Planner 🤖</h1>
        <p className="text-slate-400 text-sm mb-8">Enter your exam target or timeline, and AI will build a day-by-day roadmap for you.</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 h-fit">
            <h2 className="text-lg font-bold mb-4">Set Your Study Goal</h2>
            <form onSubmit={handleGeneratePlan} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Goal / Description</label>
                <input
                  type="text"
                  required
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="e.g. Exam after 5 days, 3 hours daily preparation"
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm outline-none focus:border-blue-500 text-white"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-sm font-semibold rounded-lg transition shadow-lg shadow-blue-500/20"
              >
                {loading ? "Generating Roadmap..." : "Generate Study Plan ⚡"}
              </button>
            </form>
          </div>

          {/* Output Plan Display */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-bold mb-4">Your AI Roadmap</h2>
              {plan ? (
                <div className="p-4 bg-slate-900 rounded-xl border border-slate-700/50 text-slate-300 text-sm whitespace-pre-line leading-relaxed">
                  {plan}
                </div>
              ) : (
                <div className="h-64 flex flex-col items-center justify-center text-slate-500 text-center border border-dashed border-slate-700 rounded-xl">
                  <p>No study plan generated yet.</p>
                  <p className="text-xs mt-1">Enter your goal on the left to build a custom roadmap.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}