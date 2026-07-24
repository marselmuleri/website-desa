import { NextResponse } from "next/server";
import { sortEvents, type VillageEvent } from "@/lib/village-data";

const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_EVENTS_URL ?? "";

export async function GET() {
  if (!APPS_SCRIPT_URL) {
    return NextResponse.json({ events: [] }, { status: 200 });
  }

  try {
    const response = await fetch(APPS_SCRIPT_URL, {
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json({ events: [] }, { status: 200 });
    }

    const data = (await response.json()) as VillageEvent[];

    if (!Array.isArray(data)) {
      return NextResponse.json({ events: [] }, { status: 200 });
    }

    return NextResponse.json({ events: sortEvents(data) }, { status: 200 });
  } catch {
    return NextResponse.json({ events: [] }, { status: 200 });
  }
}