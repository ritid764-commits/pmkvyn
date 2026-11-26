
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Assessment from "@/models/Assessment";

export async function POST(request) {
  try {
    await connectDB();

    const { userId, email, answers } = await request.json();

    if (!userId || !email || !answers) {
      return NextResponse.json(
        { success: false, message: "Missing assessment details" },
        { status: 400 }
      );
    }

    if (Object.keys(answers).length !== 5) {
      return NextResponse.json(
        { success: false, message: "Please answer all questions" },
        { status: 400 }
      );
    }

    const assessment = await Assessment.create({
      userId,
      email,
      answers,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Assessment saved successfully!",
        assessmentId: assessment._id,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Assessment error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to save assessment" },
      { status: 500 }
    );
  }
}
