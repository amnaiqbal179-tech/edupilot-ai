"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AnalyticsPage() {
  const [stats, setStats] = useState({
    assignmentsCount: 0,
    notesCount: 0,
    plansCount: 0,
    quizzesCount: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch dashboard counts or analytics data
    fetch("/api/dashboard/stats")
      .then((res) => res.json())
      .then((data) => {
        if (data) setStats(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Analytics fetch error:", err);
        setLoading(false);
      });
  }, []);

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
            <Link href="/dashboard/planner" className="block px-4 py-2.5 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition">
              🤖 AI Study Planner
            </Link>
            <Link href="/dashboard/quiz" className="block px-4 py-2.5 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition">
              🎯 Quiz Generator
            </Link>
            <Link href="/dashboard/analytics" className="block px-4 py-2.5 rounded-lg bg-blue-600 text-white font-medium shadow-lg shadow-blue-500/20">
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
        <h1 className="text-3xl font-bold mb-2">Performance Analytics 📈</h1>
        <p className="text-slate-400 text-sm mb-8">Track your overall academic progress and AI module utilization.</p>

        {loading ? (
          <div className="text-slate-400">Loading analytics...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
              <h3 className="text-slate-400 text-sm font-medium mb-2">Total Assignments</h3>
              <p className="text-3xl font-bold text-blue-400">{stats.assignmentsCount}</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
              <h3 className="text-slate-400 text-sm font-medium mb-2">Processed Notes</h3>
              <p className="text-3xl font-bold text-emerald-400">{stats.notesCount}</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
              <h3 className="text-slate-400 text-sm font-medium mb-2">Study Roadmaps</h3>
              <p className="text-3xl font-bold text-amber-400">{stats.plansCount}</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
              <h3 className="text-slate-400 text-sm font-medium mb-2">Generated Quizzes</h3>
              <p className="text-3xl font-bold text-purple-400">{stats.quizzesCount}</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}