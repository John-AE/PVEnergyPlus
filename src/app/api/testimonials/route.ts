import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET() {
  const rows = await sql("SELECT * FROM testimonials ORDER BY sort_order ASC");
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { customer_name, location, rating, review, package_purchased, avatar_url, is_active, sort_order } = body;
  const [row] = await sql(
    `INSERT INTO testimonials (customer_name, location, rating, review, package_purchased, avatar_url, is_active, sort_order)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
    [customer_name, location, rating, review, package_purchased, avatar_url, is_active, sort_order]
  );
  return NextResponse.json(row);
}
