import { loadExternalEvents } from "@/lib/events-source";
import { NextResponse } from "next/server";

export async function GET() {
  const events = await loadExternalEvents();
  return NextResponse.json({ events });
}
