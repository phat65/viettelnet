import { sql, type MigrateDownArgs, type MigrateUpArgs } from '@payloadcms/db-postgres'

const oldNote = 'Hai mức giá dành cho nội thành Hà Nội và ngoại thành Hà Nội/các tỉnh thành. Ranh giới khu vực tính cước được xác nhận theo địa chỉ lắp đặt.'
const newNote = 'Hà Nội và TP.HCM áp dụng chung một mức giá. Các tỉnh khác áp dụng mức giá thấp hơn. Giá và khả năng cung cấp được xác nhận theo địa chỉ lắp đặt.'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  // Replace only the imported wording; preserve prices, IDs and administrator edits.
  await db.execute(sql`
    UPDATE packages
    SET conditions = replace(conditions, ${oldNote}, ${newNote}),
        detail_content = replace(detail_content::text, ${oldNote}, ${newNote})::jsonb,
        updated_at = now()
    WHERE source_url = 'https://viettelhome.com.vn/'
      AND (strpos(conditions, ${oldNote}) > 0 OR strpos(detail_content::text, ${oldNote}) > 0)
  `)
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  throw new Error('Use a forward migration to preserve administrator edits to package content.')
}
