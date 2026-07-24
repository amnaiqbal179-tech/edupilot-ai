"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    assignmentsCount: 0,
    notesCount: 0,
    plansCount: 0,
    quizzesCount: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard/stats")
      .then((res) => res.json())
      .then((data) => {
        if (data) setStats(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Dashboard stats error:", err);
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
            <Link href="/dashboard" className="block px-4 py-2.5 rounded-lg bg-blue-600 text-white font-medium shadow-lg shadow-blue-500/25">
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
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Welcome Back! 👋</h1>
            <p className="text-slate-400 text-sm mt-1">Here is the overview of your AI-powered study workspace.</p>
          </div>
          <div className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs font-medium text-blue-400">
            Active Workspace 🚀
          </div>
        </header>

        {/* Quick Stats Grid */}
        {loading ? (
          <div className="text-slate-400">Loading workspace overview...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-sm">
              <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Assignments</h3>
              <p className="text-3xl font-bold text-blue-400">{stats.assignmentsCount}</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-sm">
              <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Notes Summarized</h3>
              <p className="text-3xl font-bold text-emerald-400">{stats.notesCount}</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-sm">
              <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Study Roadmaps</h3>
              <p className="text-3xl font-bold text-amber-400">{stats.plansCount}</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-sm">
              <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Generated Quizzes</h3>
              <p className="text-3xl font-bold text-purple-400">{stats.quizzesCount}</p>
            </div>
          </div>
        )}

        {/* Quick Action Cards */}
        <h2 className="text-xl font-bold mb-4">Quick AI Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/dashboard/notes" className="p-6 bg-slate-800 border border-slate-700 rounded-2xl hover:border-blue-500 transition group">
            <span className="text-2xl mb-3 block">💡</span>
            <h3 className="font-bold text-white group-hover:text-blue-400 transition mb-1">Notes AI</h3>
            <p className="text-slate-400 text-xs">Summarize long lectures and generate instant flashcards.</p>
          </Link>
          <Link href="/dashboard/planner" className="p-6 bg-slate-800 border border-slate-700 rounded-2xl hover:border-blue-500 transition group">
            <span className="text-2xl mb-3 block">🤖</span>
            <h3 className="font-bold text-white group-hover:text-blue-400 transition mb-1">AI Study Planner</h3>
            <p className="text-slate-400 text-xs">Build customized step-by-step revision timelines.</p>
          </Link>
          <Link href="/dashboard/quiz" className="p-6 bg-slate-800 border border-slate-700 rounded-2xl hover:border-blue-500 transition group">
            <span className="text-2xl mb-3 block">🎯</span>
            <h3 className="font-bold text-white group-hover:text-blue-400 transition mb-1">Quiz Generator</h3>
            <p className="text-slate-400 text-xs">Test subject knowledge with interactive multiple-choice questions.</p>
          </Link>
        </div>
      </main>
    </div>
  );
}