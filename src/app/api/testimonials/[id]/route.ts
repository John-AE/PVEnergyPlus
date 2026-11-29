import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const { customer_name, location, rating, review, package_purchased, avatar_url, is_active, sort_order } = body;
  await sql(
    `UPDATE testimonials SET customer_name=$1, location=$2, rating=$3, review=$4,
     package_purchased=$5, avatar_url=$6, is_active=$7, sort_order=$8 WHERE id=$9`,
    [customer_name, location, rating, review, package_purchased, avatar_url, is_active, sort_order, id]
  );
  return NextResponse.json({ success: true });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await sql("DELETE FROM testimonials WHERE id = $1", [id]);
  return NextResponse.json({ success: true });
}
