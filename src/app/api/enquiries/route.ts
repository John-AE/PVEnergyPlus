import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { z } from "zod";

const schema = z.object({
  full_name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  location: z.string().optional().default(""),
  package_interest: z.string().optional().default(""),
  current_power_spend: z.string().optional().default(""),
  property_type: z.string().optional().default(""),
  message: z.string().optional().default(""),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = schema.parse(body);

    await sql(
      `INSERT INTO enquiries 
        (full_name, email, phone, location, package_interest, current_power_spend, property_type, message)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [
        data.full_name, data.email, data.phone, data.location,
        data.package_interest, data.current_power_spend, data.property_type, data.message,
      ]
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Validation error", details: error.errors }, { status: 400 });
    }
    console.error("Enquiry submission error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  
  try {
    let query = "SELECT * FROM enquiries";
    const params: string[] = [];
    if (status) {
      query += " WHERE status = $1";
      params.push(status);
    }
    query += " ORDER BY created_at DESC";
    
    const rows = await sql(query, params);
    return NextResponse.json(rows);
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
