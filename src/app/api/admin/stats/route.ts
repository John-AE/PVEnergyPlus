import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

// Quick stats endpoint for admin dashboard
export async function GET() {
  try {
    const [enquiriesCount] = await sql("SELECT COUNT(*) as count FROM enquiries");
    const [newEnquiries] = await sql("SELECT COUNT(*) as count FROM enquiries WHERE status = 'new'");
    const [packagesCount] = await sql("SELECT COUNT(*) as count FROM packages WHERE is_active = TRUE");
    const [blogCount] = await sql("SELECT COUNT(*) as count FROM blog_posts WHERE is_published = TRUE");
    const recentEnquiries = await sql(
      "SELECT id, full_name, email, phone, package_interest, status, created_at FROM enquiries ORDER BY created_at DESC LIMIT 5"
    );

    return NextResponse.json({
      totalEnquiries: parseInt(enquiriesCount.count),
      newEnquiries: parseInt(newEnquiries.count),
      activePackages: parseInt(packagesCount.count),
      publishedPosts: parseInt(blogCount.count),
      recentEnquiries,
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
