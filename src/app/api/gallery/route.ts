import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET() {
  const rows = await sql("SELECT * FROM gallery_items WHERE is_active = TRUE ORDER BY sort_order ASC");
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { title, image_url, location, description, package_name, installation_date, is_active, sort_order } = body;
  const [row] = await sql(
    `INSERT INTO gallery_items (title, image_url, location, description, package_name, installation_date, is_active, sort_order)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
    [title, image_url, location, description || "", package_name, installation_date || null, is_active, sort_order]
  );
  return NextResponse.json(row);
}
