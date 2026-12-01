import { sql, type MigrateDownArgs, type MigrateUpArgs } from '@payloadcms/db-postgres'
import { homeCatalog, supersededPackageSlugs } from './data/viettel-home-20261130'

// Runs after the schema migration commits the new PostgreSQL enum values.
// Payload wraps this migration in a transaction. Keep IDs, images, creation dates and lead relations.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  for (const [index, entry] of homeCatalog.entries()) {
    const { rows } = await db.execute<{ id: number }>(sql`
      INSERT INTO packages (slug, name, catalog_group, category, speed, speed_max, price_unit,
        description, detail_content, conditions, seo_title, seo_description, sort_order, status,
        source_url, detail_source_url, source_checked_at, source_notes)
      VALUES (${entry.slug}, ${entry.name}, ${entry.catalogGroup}, ${entry.category}, ${entry.speed}, ${entry.speedMax ?? null}, '/tháng',
        ${entry.description}, ${JSON.stringify(entry.detailContent)}::jsonb, ${entry.conditions},
        ${`${entry.name}: giá cước, thiết bị và đăng ký`}, ${entry.description.slice(0, 180)}, ${index}, 'published',
        ${entry.sourceUrl}, ${entry.detailSourceUrl ?? null}, ${entry.sourceCheckedAt}::timestamptz, ${entry.sourceNotes})
      ON CONFLICT (slug) DO UPDATE SET
        name = EXCLUDED.name, catalog_group = EXCLUDED.catalog_group, category = EXCLUDED.category,
        speed = EXCLUDED.speed, speed_max = EXCLUDED.speed_max, price_unit = EXCLUDED.price_unit,
        description = EXCLUDED.description, detail_content = EXCLUDED.detail_content, conditions = EXCLUDED.conditions,
        seo_title = EXCLUDED.seo_title, seo_description = EXCLUDED.seo_description,
        sort_order = EXCLUDED.sort_order, status = EXCLUDED.status,
        source_url = EXCLUDED.source_url, detail_source_url = EXCLUDED.detail_source_url,
        source_checked_at = EXCLUDED.source_checked_at, source_notes = EXCLUDED.source_notes, updated_at = now()
      RETURNING id
    `)
    const id = rows[0].id
    // Replacement is deliberate: old metro/other prices must not coexist with the new source scopes.
    await db.execute(sql`DELETE FROM packages_prices WHERE _parent_id = ${id}`)
    for (const [order, price] of entry.prices.entries()) {
      await db.execute(sql`
        INSERT INTO packages_prices (_order, _parent_id, id, region, monthly_price, activation_fee, installation_fee)
        VALUES (${order + 1}, ${id}, ${`home-v4-${entry.slug}-${price.region}`}, ${price.region}::enum_packages_prices_region,
          ${price.monthlyPrice}, ${price.activationFee ?? null}, ${price.installationFee ?? null})
      `)
    }
    await db.execute(sql`DELETE FROM packages_equipment WHERE _parent_id = ${id}`)
    for (const [order, name] of entry.equipment.entries()) {
      await db.execute(sql`
        INSERT INTO packages_equipment (_order, _parent_id, id, name)
        VALUES (${order + 1}, ${id}, ${`home-v4-${entry.slug}-${order}`}, ${name})
      `)
    }
  }
  for (const slug of supersededPackageSlugs) {
    await db.execute(sql`UPDATE packages SET status = 'draft', updated_at = now() WHERE slug = ${slug} AND status <> 'draft'`)
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  throw new Error('Restore the pre-import backup or apply a forward migration. Catalog records can have customer registrations and administrator edits.')
}
