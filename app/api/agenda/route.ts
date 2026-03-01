import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { agenda } from "@/db/schema";
import { asc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const limit = Number(searchParams.get("limit") ?? 10);
  const offset = Number(searchParams.get("offset") ?? 0);

  const data = await db
    .select()
    .from(agenda)
    .orderBy(asc(agenda.tanggal))
    .limit(limit)
    .offset(offset);

  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const [created] = await db.insert(agenda).values(body).returning();
  return NextResponse.json(created, { status: 201 });
}
