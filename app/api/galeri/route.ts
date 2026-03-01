import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { galeri } from "@/db/schema";
import { eq, desc, and } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const kategori = searchParams.get("kategori");
  const limit = Number(searchParams.get("limit") ?? 20);
  const offset = Number(searchParams.get("offset") ?? 0);

  const conditions = kategori ? [eq(galeri.kategori, kategori)] : [];

  const data = await db
    .select()
    .from(galeri)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(desc(galeri.createdAt))
    .limit(limit)
    .offset(offset);

  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const [created] = await db.insert(galeri).values(body).returning();
  return NextResponse.json(created, { status: 201 });
}
