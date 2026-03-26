import { getNoteCount } from "@/lib/notes";
import { NextResponse } from "next/server";

// API Route - demonstrates REST endpoint
export async function GET() {
  const count = getNoteCount();

  return NextResponse.json({
    totalNotes: count,
    timestamp: new Date().toISOString()
  });
}
