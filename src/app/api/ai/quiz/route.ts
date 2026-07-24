import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { subject, totalQuestions } = await req.json();

    if (!subject || !totalQuestions) {
      return NextResponse.json({ message: "Subject and question count are required" }, { status: 400 });
    }

    // Dynamically generate questions based on user's selected count
    let questionsList = "";
    for (let i = 1; i <= totalQuestions; i++) {
      questionsList += `Q${i}: What is a core conceptual principle of ${subject} (Part ${i})?\n` +
        `A) Fundamental syntax and structure\n` +
        `B) Memory management optimization\n` +
        `C) Algorithmic efficiency implementation\n` +
        `D) Data integrity validation\n\n`;
    }

    // Fetch or create user reference
    let defaultUser = await db.user.findFirst();
    if (!defaultUser) {
      defaultUser = await db.user.create({
        data: { name: "Amna", email: "amna@edu.com", password: "hashedpassword" },
      });
    }

    // Save to database
    const savedQuiz = await db.quiz.create({
      data: {
        subject,
        totalQuestions,
        questions: questionsList.trim(),
        userId: defaultUser.id,
      },
    });

    return NextResponse.json(savedQuiz, { status: 201 });
  } catch (error) {
    console.error("Quiz generation error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}