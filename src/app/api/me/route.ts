import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const u = await currentUser();
  return NextResponse.json(
    { user: u ? { name: u.name, role: u.role } : null },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
