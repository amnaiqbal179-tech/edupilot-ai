"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Assignment {
  id: string;
  title: string;
  subject: string;
  deadline: string;
  priority: string;
  status: string;
  description?: string;
}

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch assignments on load
  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const res = await fetch("/api/assignments");
      const data = await res.json();
      if (res.ok) {
        setAssignments(data);
      }
    } catch (error) {
      console.error("Error fetching assignments:", error);
    }
  };

  const handleAddAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, subject, deadline, priority, description }),
      });

      if (res.ok) {
        setTitle("");
        setSubject("");
        setDeadline("");
        setPriority("Medium");
        setDescription("");
        fetchAssignments(); // Refresh list
      }
    } catch (error) {
      console.error("Error adding assignment:", error);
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
            <Link href="/dashboard/assignments" className="block px-4 py-2.5 rounded-lg bg-blue-600 text-white font-medium shadow-lg shadow-blue-500/20">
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
        <h1 className="text-3xl font-bold mb-2">Assignment Manager 📝</h1>
        <p className="text-slate-400 text-sm mb-8">Add and track your university tasks with AI prioritization.</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Assignment Form */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 h-fit">
            <h2 className="text-lg font-bold mb-4">Add New Assignment</h2>
            <form onSubmit={handleAddAssignment} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Database Lab 5"
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm outline-none focus:border-blue-500 text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Database Systems"
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm outline-none focus:border-blue-500 text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Deadline</label>
                <input
                  type="date"
                  required
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm outline-none focus:border-blue-500 text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm outline-none focus:border-blue-500 text-white"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Description (Optional)</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Details about assignment..."
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm outline-none focus:border-blue-500 text-white h-20 resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-sm font-semibold rounded-lg transition shadow-lg shadow-blue-500/20"
              >
                {loading ? "Saving..." : "Save Assignment"}
              </button>
            </form>
          </div>

          {/* Assignments List */}
          <div className="lg:col-span-2 bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <h2 className="text-lg font-bold mb-4">Your Assignments</h2>
            {assignments.length === 0 ? (
              <p className="text-slate-400 text-sm">No assignments added yet. Create your first one!</p>
            ) : (
              <div className="space-y-3">
                {assignments.map((item) => (
                  <div key={item.id} className="p-4 bg-slate-900 rounded-xl border border-slate-700/50 flex justify-between items-start">
                    <div>
                      <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">{item.subject}</span>
                      <h3 className="font-bold text-base mt-0.5">{item.title}</h3>
                      <p className="text-xs text-slate-400 mt-1">Deadline: {new Date(item.deadline).toLocaleDateString()}</p>
                      {item.description && <p className="text-xs text-slate-300 mt-2">{item.description}</p>}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`px-2.5 py-1 text-xs rounded-full border ${item.priority === 'High' ? 'bg-red-500/10 text-red-400 border-red-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>
                        {item.priority}
                      </span>
                      <span className="px-2.5 py-1 text-xs rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}