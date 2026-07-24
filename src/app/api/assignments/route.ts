import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all assignments
export async function GET() {
  try {
    const assignments = await db.assignment.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(assignments, { status: 200 });
  } catch (error) {
    console.error("Fetch assignments error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

// POST new assignment
export async function POST(req: Request) {
  try {
    const { title, subject, deadline, priority, description } = await req.json();

    if (!title || !subject || !deadline || !priority) {
      return NextResponse.json({ message: "Required fields are missing" }, { status: 400 });
    }

    // Temporary default user ID setup for testing flow (we can hook session user ID later)
    let defaultUser = await db.user.findFirst();
    if (!defaultUser) {
      defaultUser = await db.user.create({
        data: { name: "Amna", email: "amna@edu.com", password: "hashedpassword" },
      });
    }

    const newAssignment = await db.assignment.create({
      data: {
        title,
        subject,
        deadline: new Date(deadline),
        priority,
        description,
        userId: defaultUser.id,
      },
    });

    return NextResponse.json(newAssignment, { status: 201 });
  } catch (error) {
    console.error("Create assignment error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}