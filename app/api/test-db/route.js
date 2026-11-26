

import dns from "node:dns";
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  try {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);

    await connectDB();

    return NextResponse.json({
      success: true,
      message: "MongoDB connected successfully!",
    });
  } catch (error) {
    console.error("Database connection failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}
