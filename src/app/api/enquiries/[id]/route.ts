import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { status } = await request.json();
  await sql("UPDATE enquiries SET status = $1, updated_at = NOW() WHERE id = $2", [status, id]);
  return NextResponse.json({ success: true });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await sql("DELETE FROM enquiries WHERE id = $1", [id]);
  return NextResponse.json({ success: true });
}
