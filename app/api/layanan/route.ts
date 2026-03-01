import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { layanan } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const all = searchParams.get("all") === "true";

  const data = await db
    .select()
    .from(layanan)
    .where(all ? undefined : eq(layanan.isActive, true))
    .orderBy(asc(layanan.urutan));

  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const [created] = await db.insert(layanan).values(body).returning();
  return NextResponse.json(created, { status: 201 });
}
