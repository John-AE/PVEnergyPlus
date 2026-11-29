import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const published = searchParams.get("published");
  
  let query = "SELECT * FROM blog_posts";
  if (published === "true") query += " WHERE is_published = TRUE";
  query += " ORDER BY created_at DESC";
  
  const rows = await sql(query);
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { title, slug, excerpt, content, cover_image_url, author_name, tags, is_published } = body;

  const publishedAt = is_published ? new Date().toISOString() : null;
  const [post] = await sql(
    `INSERT INTO blog_posts (title, slug, excerpt, content, cover_image_url, author_name, tags, is_published, published_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
    [title, slug, excerpt, content, cover_image_url, author_name, tags, is_published, publishedAt]
  );
  return NextResponse.json(post);
}
