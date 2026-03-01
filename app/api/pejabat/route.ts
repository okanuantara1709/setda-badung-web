import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { pejabat } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const all = searchParams.get("all") === "true";

  const data = await db
    .select()
    .from(pejabat)
    .where(all ? undefined : eq(pejabat.isActive, true))
    .orderBy(asc(pejabat.urutan));

  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const [created] = await db.insert(pejabat).values(body).returning();
  return NextResponse.json(created, { status: 201 });
}
