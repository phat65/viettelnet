import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_packages_prices_region" ADD VALUE 'hanoi_inner';
  ALTER TYPE "public"."enum_packages_prices_region" ADD VALUE 'hanoi_outer_provinces';
  ALTER TYPE "public"."enum_packages_catalog_group" ADD VALUE 'business';
  ALTER TYPE "public"."enum_packages_catalog_group" ADD VALUE 'boarding';
  CREATE TABLE "catalog_content_business_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "catalog_content_boarding_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  ALTER TABLE "packages" ADD COLUMN "speed_max" numeric;
  ALTER TABLE "packages" ADD COLUMN "source_url" varchar;
  ALTER TABLE "packages" ADD COLUMN "detail_source_url" varchar;
  ALTER TABLE "packages" ADD COLUMN "source_checked_at" timestamp(3) with time zone;
  ALTER TABLE "packages" ADD COLUMN "source_notes" varchar;
  ALTER TABLE "catalog_content" ADD COLUMN "business_heading" varchar DEFAULT 'Gói Internet Viettel cho doanh nghiệp';
  ALTER TABLE "catalog_content" ADD COLUMN "business_intro" varchar DEFAULT 'So sánh các gói VIP theo băng thông và chi phí. Thông số cam kết, loại IP và phương án thiết bị được xác nhận khi khảo sát.';
  ALTER TABLE "catalog_content" ADD COLUMN "business_advice" jsonb;
  ALTER TABLE "catalog_content" ADD COLUMN "business_seo_title" varchar;
  ALTER TABLE "catalog_content" ADD COLUMN "business_seo_description" varchar;
  ALTER TABLE "catalog_content" ADD COLUMN "boarding_heading" varchar DEFAULT 'Gói Internet Viettel cho nhà trọ, nhà nghỉ';
  ALTER TABLE "catalog_content" ADD COLUMN "boarding_intro" varchar DEFAULT 'Chọn PUB 25 hoặc PUB 50 theo số phòng. Cần khảo sát mặt bằng để xác định số điểm phát và vị trí lắp đặt.';
  ALTER TABLE "catalog_content" ADD COLUMN "boarding_advice" jsonb;
  ALTER TABLE "catalog_content" ADD COLUMN "boarding_seo_title" varchar;
  ALTER TABLE "catalog_content" ADD COLUMN "boarding_seo_description" varchar;
  ALTER TABLE "catalog_content_business_faq" ADD CONSTRAINT "catalog_content_business_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."catalog_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "catalog_content_boarding_faq" ADD CONSTRAINT "catalog_content_boarding_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."catalog_content"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "catalog_content_business_faq_order_idx" ON "catalog_content_business_faq" USING btree ("_order");
  CREATE INDEX "catalog_content_business_faq_parent_id_idx" ON "catalog_content_business_faq" USING btree ("_parent_id");
  CREATE INDEX "catalog_content_boarding_faq_order_idx" ON "catalog_content_boarding_faq" USING btree ("_order");
  CREATE INDEX "catalog_content_boarding_faq_parent_id_idx" ON "catalog_content_boarding_faq" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "catalog_content_business_faq" CASCADE;
  DROP TABLE "catalog_content_boarding_faq" CASCADE;
  ALTER TABLE "packages_prices" ALTER COLUMN "region" SET DATA TYPE text;
  DROP TYPE "public"."enum_packages_prices_region";
  CREATE TYPE "public"."enum_packages_prices_region" AS ENUM('reference', 'metro', 'other');
  ALTER TABLE "packages_prices" ALTER COLUMN "region" SET DATA TYPE "public"."enum_packages_prices_region" USING "region"::"public"."enum_packages_prices_region";
  ALTER TABLE "packages" ALTER COLUMN "catalog_group" SET DATA TYPE text;
  ALTER TABLE "packages" ALTER COLUMN "catalog_group" SET DEFAULT 'individual'::text;
  DROP TYPE "public"."enum_packages_catalog_group";
  CREATE TYPE "public"."enum_packages_catalog_group" AS ENUM('offers', 'individual', 'entertainment', 'camera', 'mesh', 'ultra');
  ALTER TABLE "packages" ALTER COLUMN "catalog_group" SET DEFAULT 'individual'::"public"."enum_packages_catalog_group";
  ALTER TABLE "packages" ALTER COLUMN "catalog_group" SET DATA TYPE "public"."enum_packages_catalog_group" USING "catalog_group"::"public"."enum_packages_catalog_group";
  ALTER TABLE "packages" DROP COLUMN "speed_max";
  ALTER TABLE "packages" DROP COLUMN "source_url";
  ALTER TABLE "packages" DROP COLUMN "detail_source_url";
  ALTER TABLE "packages" DROP COLUMN "source_checked_at";
  ALTER TABLE "packages" DROP COLUMN "source_notes";
  ALTER TABLE "catalog_content" DROP COLUMN "business_heading";
  ALTER TABLE "catalog_content" DROP COLUMN "business_intro";
  ALTER TABLE "catalog_content" DROP COLUMN "business_advice";
  ALTER TABLE "catalog_content" DROP COLUMN "business_seo_title";
  ALTER TABLE "catalog_content" DROP COLUMN "business_seo_description";
  ALTER TABLE "catalog_content" DROP COLUMN "boarding_heading";
  ALTER TABLE "catalog_content" DROP COLUMN "boarding_intro";
  ALTER TABLE "catalog_content" DROP COLUMN "boarding_advice";
  ALTER TABLE "catalog_content" DROP COLUMN "boarding_seo_title";
  ALTER TABLE "catalog_content" DROP COLUMN "boarding_seo_description";`)
}
