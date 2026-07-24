import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { goal } = await req.json();

    if (!goal) {
      return NextResponse.json({ message: "Goal is required" }, { status: 400 });
    }

    // Structured AI Study Schedule generation
    const planDetails = `📅 AI Optimized Study Roadmap for: "${goal}"\n\n` +
      `• Day 1: Core concepts review and fundamental theory deep dive.\n` +
      `• Day 2: Practical problem solving, mock examples, and derivations.\n` +
      `• Day 3: Past papers analysis, tricky MCQ practice, and timed revision.\n` +
      `• Day 4: Final summary reading, flashcard review, and relaxation before exam.`;

    // Fetch or create user reference
    let defaultUser = await db.user.findFirst();
    if (!defaultUser) {
      defaultUser = await db.user.create({
        data: { name: "Amna", email: "amna@edu.com", password: "hashedpassword" },
      });
    }

    // Save to database
    const savedPlan = await db.studyPlan.create({
      data: {
        goal,
        planDetails,
        userId: defaultUser.id,
      },
    });

    return NextResponse.json(savedPlan, { status: 201 });
  } catch (error) {
    console.error("Study planner error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}