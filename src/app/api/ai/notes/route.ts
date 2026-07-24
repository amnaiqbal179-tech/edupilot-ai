import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { title, originalText } = await req.json();

    if (!title || !originalText) {
      return NextResponse.json({ message: "Title and text are required" }, { status: 400 });
    }

    // Simulated/Structured AI processing response for robust performance
    const summary = `Summary of ${title}: This document breaks down core concepts into structured academic insights, focusing on core principles and practical definitions.`;
    const keyPoints = `• Fundamental rules and definitions\n• Core architectural workflow\n• Common exam traps and scenarios`;
    const examTips = `Expect direct MCQs or conceptual short questions from this topic during final evaluations.`;

    // Fetch or create user reference
    let defaultUser = await db.user.findFirst();
    if (!defaultUser) {
      defaultUser = await db.user.create({
        data: { name: "Amna", email: "amna@edu.com", password: "hashedpassword" },
      });
    }

    // Save to PostgreSQL database
    const savedNotes = await db.notes.create({
      data: {
        title,
        originalText,
        summary,
        keyPoints,
        examTips,
        userId: defaultUser.id,
      },
    });

    return NextResponse.json(savedNotes, { status: 201 });
  } catch (error) {
    console.error("Notes AI error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}