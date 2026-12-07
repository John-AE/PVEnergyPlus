import { NextResponse } from "next/server";
import { sql, fetchPackages } from "@/lib/db";

export async function GET() {
  const rows = await fetchPackages(false);
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name, slug, tagline, price, badge, badge_color, is_featured, sort_order, items, features } = body;

  const [pkg] = await sql(
    `INSERT INTO packages (name, slug, tagline, price, badge, badge_color, is_featured, sort_order)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
    [name, slug, tagline, price, badge, badge_color, is_featured, sort_order]
  );

  if (items?.length) {
    for (const item of items) {
      await sql(
        "INSERT INTO package_items (package_id, item_name, quantity, sort_order) VALUES ($1, $2, $3, $4)",
        [pkg.id, item.item_name, item.quantity, item.sort_order]
      );
    }
  }
  if (features?.length) {
    for (const feature of features) {
      await sql(
        "INSERT INTO package_features (package_id, feature, is_included, sort_order) VALUES ($1, $2, $3, $4)",
        [pkg.id, feature.feature, feature.is_included, feature.sort_order]
      );
    }
  }

  return NextResponse.json(pkg);
}
