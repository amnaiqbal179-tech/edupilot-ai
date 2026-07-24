import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const assignmentsCount = await db.assignment.count();
    const notesCount = await db.notes.count();
    const plansCount = await db.studyPlan.count();
    const quizzesCount = await db.quiz.count();

    return NextResponse.json({
      assignmentsCount,
      notesCount,
      plansCount,
      quizzesCount,
    }, { status: 200 });
  } catch (error) {
    console.error("Stats fetch error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}