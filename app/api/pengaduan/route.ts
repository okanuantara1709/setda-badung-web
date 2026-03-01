import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { pengaduan } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const limit = Number(searchParams.get("limit") ?? 20);
  const offset = Number(searchParams.get("offset") ?? 0);

  const data = await db
    .select()
    .from(pengaduan)
    .orderBy(desc(pengaduan.createdAt))
    .limit(limit)
    .offset(offset);

  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const [created] = await db.insert(pengaduan).values(body).returning();
  return NextResponse.json(created, { status: 201 });
}
