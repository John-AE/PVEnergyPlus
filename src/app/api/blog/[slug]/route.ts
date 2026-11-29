import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const [post] = await sql("SELECT * FROM blog_posts WHERE slug = $1", [slug]);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(post);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug: targetSlug } = await params;
  const body = await request.json();
  const { title, slug, excerpt, content, cover_image_url, author_name, tags, is_published } = body;
  const publishedAt = is_published ? new Date().toISOString() : null;

  await sql(
    `UPDATE blog_posts SET title=$1, slug=$2, excerpt=$3, content=$4, cover_image_url=$5,
     author_name=$6, tags=$7, is_published=$8, published_at=$9, updated_at=NOW() WHERE slug=$10`,
    [title, slug, excerpt, content, cover_image_url, author_name, tags, is_published, publishedAt, targetSlug]
  );
  return NextResponse.json({ success: true });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  await sql("DELETE FROM blog_posts WHERE slug = $1", [slug]);
  return NextResponse.json({ success: true });
}
