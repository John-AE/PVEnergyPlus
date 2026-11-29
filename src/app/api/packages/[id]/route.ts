import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const { name, slug, tagline, price, badge, badge_color, is_featured, is_active, sort_order, items, features } = body;

  await sql(
    `UPDATE packages SET name=$1, slug=$2, tagline=$3, price=$4, badge=$5, badge_color=$6,
     is_featured=$7, is_active=$8, sort_order=$9, updated_at=NOW() WHERE id=$10`,
    [name, slug, tagline, price, badge, badge_color, is_featured, is_active, sort_order, id]
  );

  if (items) {
    await sql("DELETE FROM package_items WHERE package_id = $1", [id]);
    for (const item of items) {
      await sql(
        "INSERT INTO package_items (package_id, item_name, quantity, sort_order) VALUES ($1, $2, $3, $4)",
        [id, item.item_name, item.quantity, item.sort_order]
      );
    }
  }
  if (features) {
    await sql("DELETE FROM package_features WHERE package_id = $1", [id]);
    for (const feature of features) {
      await sql(
        "INSERT INTO package_features (package_id, feature, is_included, sort_order) VALUES ($1, $2, $3, $4)",
        [id, feature.feature, feature.is_included, feature.sort_order]
      );
    }
  }

  return NextResponse.json({ success: true });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await sql("DELETE FROM packages WHERE id = $1", [id]);
  return NextResponse.json({ success: true });
}
