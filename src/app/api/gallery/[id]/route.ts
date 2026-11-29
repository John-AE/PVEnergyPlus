import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const { title, image_url, location, description, package_name, is_active, sort_order } = body;
  await sql(
    `UPDATE gallery_items SET title=$1, image_url=$2, location=$3, description=$4, package_name=$5, is_active=$6, sort_order=$7 WHERE id=$8`,
    [title, image_url, location, description, package_name, is_active, sort_order, id]
  );
  return NextResponse.json({ success: true });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await sql("DELETE FROM gallery_items WHERE id = $1", [id]);
  return NextResponse.json({ success: true });
}
