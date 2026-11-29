import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET() {
  const rows = await sql(
    `SELECT p.*, 
      json_agg(DISTINCT jsonb_build_object('id', pi.id, 'item_name', pi.item_name, 'quantity', pi.quantity, 'sort_order', pi.sort_order) ORDER BY (jsonb_build_object('sort_order', pi.sort_order))) FILTER (WHERE pi.id IS NOT NULL) AS items,
      json_agg(DISTINCT jsonb_build_object('id', pf.id, 'feature', pf.feature, 'is_included', pf.is_included, 'sort_order', pf.sort_order) ORDER BY (jsonb_build_object('sort_order', pf.sort_order))) FILTER (WHERE pf.id IS NOT NULL) AS features
     FROM packages p
     LEFT JOIN package_items pi ON pi.package_id = p.id
     LEFT JOIN package_features pf ON pf.package_id = p.id
     GROUP BY p.id ORDER BY p.sort_order ASC`
  );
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
