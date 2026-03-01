import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { pengumuman } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [item] = await db.select().from(pengumuman).where(eq(pengumuman.id, Number(id)));
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(item);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  const [updated] = await db.update(pengumuman).set({ ...body, updatedAt: new Date() }).where(eq(pengumuman.id, Number(id))).returning();
  return NextResponse.json(updated);
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await db.delete(pengumuman).where(eq(pengumuman.id, Number(id)));
  return NextResponse.json({ success: true });
}
