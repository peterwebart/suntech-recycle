import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_submissions_form" AS ENUM('collection', 'contact');
  CREATE TYPE "public"."enum_submissions_status" AS ENUM('new', 'in-progress', 'closed');
  CREATE TYPE "public"."enum_submissions_locale" AS ENUM('en', 'fr');
  CREATE TYPE "public"."enum_submissions_email_status" AS ENUM('pending', 'sent', 'not-sent', 'failed');
  CREATE TYPE "public"."enum_faqs_placement" AS ENUM('hub:selling-electronic-scrap', 'hub:electronics-recycling', 'hub:commercial-collection', 'hub:data-destruction', 'hub:certifications', 'page:home', 'page:about', 'page:contact', 'page:collection', 'page:certifications', 'service:electronics-recycling', 'service:computer-recycling', 'service:laptop-recycling', 'service:server-recycling', 'service:networking-equipment-recycling', 'service:it-equipment-disposal', 'service:secure-data-destruction', 'service:hard-drive-shredding', 'service:itad', 'service:data-center-decommissioning', 'service:commercial-electronics-collection', 'service:bulk-electronic-scrap-collection', 'service:electronic-scrap-buying', 'service:material-recovery', 'material:scrap-motherboards', 'material:scrap-ram', 'material:scrap-cpus', 'material:computer-circuit-boards', 'material:expansion-cards', 'material:server-scrap', 'material:networking-equipment-scrap', 'material:telecom-electronic-scrap', 'material:hard-drive-ssd-scrap', 'material:laptop-electronic-scrap', 'material:computer-power-supplies', 'material:computer-cables', 'material:other-electronic-scrap', 'industry:businesses', 'industry:data-centres', 'industry:manufacturers', 'industry:schools', 'industry:healthcare', 'industry:government', 'industry:it-companies', 'industry:repair-shops-wholesalers', 'location:canada', 'location:united-states', 'location:quebec', 'location:ontario', 'location:alberta', 'location:saskatchewan', 'location:british-columbia', 'location:montreal', 'location:longueuil', 'location:laval', 'location:brossard', 'location:boucherville', 'location:saint-hubert', 'location:terrebonne', 'location:pointe-claire', 'location:south-shore', 'location:north-shore', 'location:quebec-city', 'location:sherbrooke', 'location:gatineau', 'location:calgary', 'location:edmonton', 'location:red-deer', 'location:lethbridge', 'location:airdrie', 'location:st-albert', 'location:sherwood-park', 'location:leduc', 'location:nisku', 'location:beaumont', 'location:saskatoon', 'location:regina', 'location:moose-jaw', 'location:prince-albert', 'location:vancouver', 'location:surrey', 'location:burnaby', 'location:richmond', 'location:coquitlam', 'location:maple-ridge', 'location:langley', 'location:abbotsford', 'location:victoria', 'location:toronto', 'location:mississauga', 'location:brampton', 'location:markham', 'location:vaughan', 'location:ottawa', 'location:hamilton', 'location:london-ontario');
  CREATE TYPE "public"."enum_faqs_category" AS ENUM('general', 'selling', 'boards', 'memory', 'processors', 'servers', 'networking', 'drives', 'cables', 'collection', 'certifications', 'quebec', 'canada');
  CREATE TYPE "public"."enum_faqs_status" AS ENUM('published', 'draft');
  CREATE TYPE "public"."enum_faqs_verification" AS ENUM('verified', 'needs-confirmation');
  CREATE TYPE "public"."enum_faqs_intent" AS ENUM('transactional', 'commercial', 'informational', 'local');
  CREATE TYPE "public"."enum_guides_status" AS ENUM('published', 'draft');
  CREATE TYPE "public"."enum_guides_verification" AS ENUM('verified', 'needs-confirmation');
  CREATE TYPE "public"."enum_guides_category" AS ENUM('general', 'selling', 'boards', 'memory', 'processors', 'servers', 'networking', 'drives', 'cables', 'collection', 'certifications', 'quebec', 'canada');
  CREATE TYPE "public"."enum_guides_en_keywords_intent" AS ENUM('transactional', 'commercial', 'informational', 'local');
  CREATE TYPE "public"."enum_guides_fr_keywords_intent" AS ENUM('transactional', 'commercial', 'informational', 'local');
  CREATE TYPE "public"."enum_services_en_keywords_intent" AS ENUM('transactional', 'commercial', 'informational', 'local');
  CREATE TYPE "public"."enum_services_fr_keywords_intent" AS ENUM('transactional', 'commercial', 'informational', 'local');
  CREATE TYPE "public"."enum_materials_en_keywords_intent" AS ENUM('transactional', 'commercial', 'informational', 'local');
  CREATE TYPE "public"."enum_materials_fr_keywords_intent" AS ENUM('transactional', 'commercial', 'informational', 'local');
  CREATE TYPE "public"."enum_industries_en_keywords_intent" AS ENUM('transactional', 'commercial', 'informational', 'local');
  CREATE TYPE "public"."enum_industries_fr_keywords_intent" AS ENUM('transactional', 'commercial', 'informational', 'local');
  CREATE TYPE "public"."enum_cities_en_keywords_intent" AS ENUM('transactional', 'commercial', 'informational', 'local');
  CREATE TYPE "public"."enum_cities_fr_keywords_intent" AS ENUM('transactional', 'commercial', 'informational', 'local');
  CREATE TYPE "public"."enum_regions_en_keywords_intent" AS ENUM('transactional', 'commercial', 'informational', 'local');
  CREATE TYPE "public"."enum_regions_fr_keywords_intent" AS ENUM('transactional', 'commercial', 'informational', 'local');
  CREATE TABLE "submissions_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "submissions_attachments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"reference" varchar NOT NULL,
  	"form" "enum_submissions_form" NOT NULL,
  	"status" "enum_submissions_status" DEFAULT 'new',
  	"name" varchar,
  	"company" varchar,
  	"email" varchar,
  	"phone" varchar,
  	"service" varchar,
  	"internal_notes" varchar,
  	"locale" "enum_submissions_locale",
  	"email_status" "enum_submissions_email_status" DEFAULT 'pending',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "faqs_en_secondary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "faqs_fr_secondary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "faqs_related" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "faqs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"key" varchar,
  	"placement" "enum_faqs_placement" NOT NULL,
  	"category" "enum_faqs_category" NOT NULL,
  	"order" numeric DEFAULT 500,
  	"status" "enum_faqs_status" DEFAULT 'draft' NOT NULL,
  	"verification" "enum_faqs_verification" DEFAULT 'needs-confirmation' NOT NULL,
  	"intent" "enum_faqs_intent",
  	"last_reviewed" timestamp(3) with time zone,
  	"bank" varchar,
  	"en_q" varchar NOT NULL,
  	"en_a" varchar NOT NULL,
  	"en_primary" varchar,
  	"fr_q" varchar NOT NULL,
  	"fr_a" varchar NOT NULL,
  	"fr_primary" varchar,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "guides_en_keywords_secondary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "guides_fr_keywords_secondary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "guides_related" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "guides" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar NOT NULL,
  	"fr_slug" varchar NOT NULL,
  	"status" "enum_guides_status" DEFAULT 'draft' NOT NULL,
  	"verification" "enum_guides_verification" DEFAULT 'needs-confirmation' NOT NULL,
  	"category" "enum_guides_category",
  	"published_on" timestamp(3) with time zone,
  	"last_reviewed" timestamp(3) with time zone,
  	"en_title" varchar NOT NULL,
  	"en_summary" varchar NOT NULL,
  	"en_body" varchar NOT NULL,
  	"en_seo_title" varchar NOT NULL,
  	"en_seo_description" varchar NOT NULL,
  	"en_keywords_primary" varchar,
  	"en_keywords_intent" "enum_guides_en_keywords_intent",
  	"fr_title" varchar NOT NULL,
  	"fr_summary" varchar NOT NULL,
  	"fr_body" varchar NOT NULL,
  	"fr_seo_title" varchar NOT NULL,
  	"fr_seo_description" varchar NOT NULL,
  	"fr_keywords_primary" varchar,
  	"fr_keywords_intent" "enum_guides_fr_keywords_intent",
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "services_en_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "services_en_audience" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "services_en_equipment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "services_en_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "services_en_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "services_en_keywords_secondary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "services_fr_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "services_fr_audience" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "services_fr_equipment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "services_fr_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "services_fr_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "services_fr_keywords_secondary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar NOT NULL,
  	"en_h1" varchar,
  	"en_summary" varchar,
  	"en_equipment_title" varchar,
  	"en_availability" varchar,
  	"en_seo_title" varchar,
  	"en_seo_description" varchar,
  	"en_keywords_primary" varchar,
  	"en_keywords_intent" "enum_services_en_keywords_intent",
  	"en_image_alt" varchar,
  	"fr_h1" varchar,
  	"fr_summary" varchar,
  	"fr_equipment_title" varchar,
  	"fr_availability" varchar,
  	"fr_seo_title" varchar,
  	"fr_seo_description" varchar,
  	"fr_keywords_primary" varchar,
  	"fr_keywords_intent" "enum_services_fr_keywords_intent",
  	"fr_image_alt" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "materials_en_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "materials_en_types" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "materials_en_preparation" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "materials_en_suppliers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "materials_en_keywords_secondary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "materials_fr_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "materials_fr_types" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "materials_fr_preparation" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "materials_fr_suppliers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "materials_fr_keywords_secondary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "materials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar NOT NULL,
  	"en_h1" varchar,
  	"en_summary" varchar,
  	"en_condition" varchar,
  	"en_valuation" varchar,
  	"en_logistics" varchar,
  	"en_seo_title" varchar,
  	"en_seo_description" varchar,
  	"en_keywords_primary" varchar,
  	"en_keywords_intent" "enum_materials_en_keywords_intent",
  	"en_cta_primary" varchar,
  	"en_confirmation_note" varchar,
  	"fr_h1" varchar,
  	"fr_summary" varchar,
  	"fr_condition" varchar,
  	"fr_valuation" varchar,
  	"fr_logistics" varchar,
  	"fr_seo_title" varchar,
  	"fr_seo_description" varchar,
  	"fr_keywords_primary" varchar,
  	"fr_keywords_intent" "enum_materials_fr_keywords_intent",
  	"fr_cta_primary" varchar,
  	"fr_confirmation_note" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "industries_en_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "industries_en_challenges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "industries_en_equipment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "industries_en_approach" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "industries_en_keywords_secondary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "industries_fr_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "industries_fr_challenges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "industries_fr_equipment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "industries_fr_approach" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "industries_fr_keywords_secondary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "industries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar NOT NULL,
  	"en_h1" varchar,
  	"en_summary" varchar,
  	"en_seo_title" varchar,
  	"en_seo_description" varchar,
  	"en_keywords_primary" varchar,
  	"en_keywords_intent" "enum_industries_en_keywords_intent",
  	"fr_h1" varchar,
  	"fr_summary" varchar,
  	"fr_seo_title" varchar,
  	"fr_seo_description" varchar,
  	"fr_keywords_primary" varchar,
  	"fr_keywords_intent" "enum_industries_fr_keywords_intent",
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "cities_en_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "cities_en_keywords_secondary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "cities_fr_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "cities_fr_keywords_secondary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "cities" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar NOT NULL,
  	"en_h1" varchar,
  	"en_context_title" varchar,
  	"en_context_body" varchar,
  	"en_seo_title" varchar,
  	"en_seo_description" varchar,
  	"en_keywords_primary" varchar,
  	"en_keywords_intent" "enum_cities_en_keywords_intent",
  	"fr_h1" varchar,
  	"fr_context_title" varchar,
  	"fr_context_body" varchar,
  	"fr_seo_title" varchar,
  	"fr_seo_description" varchar,
  	"fr_keywords_primary" varchar,
  	"fr_keywords_intent" "enum_cities_fr_keywords_intent",
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "regions_en_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "regions_en_keywords_secondary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "regions_fr_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "regions_fr_keywords_secondary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "regions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar NOT NULL,
  	"en_h1" varchar,
  	"en_program_title" varchar,
  	"en_program_body" varchar,
  	"en_service_model" varchar,
  	"en_seo_title" varchar,
  	"en_seo_description" varchar,
  	"en_keywords_primary" varchar,
  	"en_keywords_intent" "enum_regions_en_keywords_intent",
  	"fr_h1" varchar,
  	"fr_program_title" varchar,
  	"fr_program_body" varchar,
  	"fr_service_model" varchar,
  	"fr_seo_title" varchar,
  	"fr_seo_description" varchar,
  	"fr_keywords_primary" varchar,
  	"fr_keywords_intent" "enum_regions_fr_keywords_intent",
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"submissions_id" integer,
  	"faqs_id" integer,
  	"guides_id" integer,
  	"services_id" integer,
  	"materials_id" integer,
  	"industries_id" integer,
  	"cities_id" integer,
  	"regions_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "home_en_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "home_fr_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"en_meta_title" varchar,
  	"en_meta_description" varchar,
  	"en_hero_title" varchar,
  	"en_hero_body" varchar,
  	"en_hero_primary" varchar,
  	"en_hero_secondary" varchar,
  	"en_services_title" varchar,
  	"en_services_intro" varchar,
  	"en_core_services_electronics_recycling" varchar,
  	"en_core_services_itad" varchar,
  	"en_core_services_secure_data_destruction" varchar,
  	"en_core_services_material_recovery" varchar,
  	"en_scrap_title" varchar,
  	"en_scrap_body" varchar,
  	"en_scrap_cta" varchar,
  	"en_locations_title" varchar,
  	"en_locations_intro" varchar,
  	"en_locations_note" varchar,
  	"en_cert_cta" varchar,
  	"en_why_title" varchar,
  	"en_why_intro" varchar,
  	"en_community_title" varchar,
  	"en_community_body" varchar,
  	"en_community_cta" varchar,
  	"en_final_title" varchar,
  	"en_final_body" varchar,
  	"en_final_cta" varchar,
  	"fr_meta_title" varchar,
  	"fr_meta_description" varchar,
  	"fr_hero_title" varchar,
  	"fr_hero_body" varchar,
  	"fr_hero_primary" varchar,
  	"fr_hero_secondary" varchar,
  	"fr_services_title" varchar,
  	"fr_services_intro" varchar,
  	"fr_core_services_electronics_recycling" varchar,
  	"fr_core_services_itad" varchar,
  	"fr_core_services_secure_data_destruction" varchar,
  	"fr_core_services_material_recovery" varchar,
  	"fr_scrap_title" varchar,
  	"fr_scrap_body" varchar,
  	"fr_scrap_cta" varchar,
  	"fr_locations_title" varchar,
  	"fr_locations_intro" varchar,
  	"fr_locations_note" varchar,
  	"fr_cert_cta" varchar,
  	"fr_why_title" varchar,
  	"fr_why_intro" varchar,
  	"fr_community_title" varchar,
  	"fr_community_body" varchar,
  	"fr_community_cta" varchar,
  	"fr_final_title" varchar,
  	"fr_final_body" varchar,
  	"fr_final_cta" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "about_en_activities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "about_en_facility_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "about_en_approach" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "about_fr_activities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "about_fr_facility_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "about_fr_approach" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "about" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"en_seo_title" varchar,
  	"en_seo_description" varchar,
  	"en_h1" varchar,
  	"en_intro" varchar,
  	"en_activities_title" varchar,
  	"en_facility_title" varchar,
  	"en_approach_title" varchar,
  	"en_cert_title" varchar,
  	"en_cert_body" varchar,
  	"en_area_title" varchar,
  	"en_area_body" varchar,
  	"en_community_title" varchar,
  	"en_community_body" varchar,
  	"en_cta_title" varchar,
  	"en_cta_body" varchar,
  	"fr_seo_title" varchar,
  	"fr_seo_description" varchar,
  	"fr_h1" varchar,
  	"fr_intro" varchar,
  	"fr_activities_title" varchar,
  	"fr_facility_title" varchar,
  	"fr_approach_title" varchar,
  	"fr_cert_title" varchar,
  	"fr_cert_body" varchar,
  	"fr_area_title" varchar,
  	"fr_area_body" varchar,
  	"fr_community_title" varchar,
  	"fr_community_body" varchar,
  	"fr_cta_title" varchar,
  	"fr_cta_body" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contact" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"en_seo_title" varchar,
  	"en_seo_description" varchar,
  	"en_h1" varchar,
  	"en_intro" varchar,
  	"en_details_title" varchar,
  	"en_collection_prompt" varchar,
  	"fr_seo_title" varchar,
  	"fr_seo_description" varchar,
  	"fr_h1" varchar,
  	"fr_intro" varchar,
  	"fr_details_title" varchar,
  	"fr_collection_prompt" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "collection_page_en_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "collection_page_en_next" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "collection_page_fr_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "collection_page_fr_next" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "collection_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"en_seo_title" varchar,
  	"en_seo_description" varchar,
  	"en_h1" varchar,
  	"en_intro" varchar,
  	"en_next_title" varchar,
  	"fr_seo_title" varchar,
  	"fr_seo_description" varchar,
  	"fr_h1" varchar,
  	"fr_intro" varchar,
  	"fr_next_title" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "community_en_story_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "community_en_recycling_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "community_fr_story_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "community_fr_recycling_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "community" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"en_seo_title" varchar,
  	"en_seo_description" varchar,
  	"en_h1" varchar,
  	"en_intro" varchar,
  	"en_story_title" varchar,
  	"en_letter_note" varchar,
  	"en_recycling_title" varchar,
  	"en_cta_title" varchar,
  	"en_cta_body" varchar,
  	"fr_seo_title" varchar,
  	"fr_seo_description" varchar,
  	"fr_h1" varchar,
  	"fr_intro" varchar,
  	"fr_story_title" varchar,
  	"fr_letter_note" varchar,
  	"fr_recycling_title" varchar,
  	"fr_cta_title" varchar,
  	"fr_cta_body" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "certifications_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"en_seo_title" varchar,
  	"en_seo_description" varchar,
  	"en_h1" varchar,
  	"en_details_title" varchar,
  	"en_details_note" varchar,
  	"fr_seo_title" varchar,
  	"fr_seo_description" varchar,
  	"fr_h1" varchar,
  	"fr_details_title" varchar,
  	"fr_details_note" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "certifications_section" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"en_title" varchar,
  	"en_subtitle" varchar,
  	"en_intro" varchar,
  	"en_closing_title" varchar,
  	"en_closing_line" varchar,
  	"en_closing_body" varchar,
  	"en_closing_link" varchar,
  	"fr_title" varchar,
  	"fr_subtitle" varchar,
  	"fr_intro" varchar,
  	"fr_closing_title" varchar,
  	"fr_closing_line" varchar,
  	"fr_closing_body" varchar,
  	"fr_closing_link" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "certificates_r2v3_en_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "certificates_r2v3_en_relevance" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "certificates_r2v3_fr_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "certificates_r2v3_fr_relevance" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "certificates_iso14001_en_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "certificates_iso14001_en_relevance" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "certificates_iso14001_fr_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "certificates_iso14001_fr_relevance" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "certificates_iso45001_en_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "certificates_iso45001_en_relevance" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "certificates_iso45001_fr_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "certificates_iso45001_fr_relevance" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "certificates" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"r2v3_details_certificate_number" varchar,
  	"r2v3_details_legal_entity" varchar,
  	"r2v3_details_facility" varchar,
  	"r2v3_details_issued" varchar,
  	"r2v3_details_valid_until" varchar,
  	"r2v3_details_scope_en" varchar,
  	"r2v3_details_scope_fr" varchar,
  	"r2v3_details_r2_appendices" varchar,
  	"r2v3_en_name" varchar,
  	"r2v3_en_short" varchar,
  	"r2v3_en_subtitle" varchar,
  	"r2v3_en_issuer" varchar,
  	"r2v3_en_summary" varchar,
  	"r2v3_en_relevance_title" varchar,
  	"r2v3_fr_name" varchar,
  	"r2v3_fr_short" varchar,
  	"r2v3_fr_subtitle" varchar,
  	"r2v3_fr_issuer" varchar,
  	"r2v3_fr_summary" varchar,
  	"r2v3_fr_relevance_title" varchar,
  	"iso14001_details_certificate_number" varchar,
  	"iso14001_details_legal_entity" varchar,
  	"iso14001_details_facility" varchar,
  	"iso14001_details_issued" varchar,
  	"iso14001_details_valid_until" varchar,
  	"iso14001_details_scope_en" varchar,
  	"iso14001_details_scope_fr" varchar,
  	"iso14001_details_r2_appendices" varchar,
  	"iso14001_en_name" varchar,
  	"iso14001_en_short" varchar,
  	"iso14001_en_subtitle" varchar,
  	"iso14001_en_issuer" varchar,
  	"iso14001_en_summary" varchar,
  	"iso14001_en_relevance_title" varchar,
  	"iso14001_fr_name" varchar,
  	"iso14001_fr_short" varchar,
  	"iso14001_fr_subtitle" varchar,
  	"iso14001_fr_issuer" varchar,
  	"iso14001_fr_summary" varchar,
  	"iso14001_fr_relevance_title" varchar,
  	"iso45001_details_certificate_number" varchar,
  	"iso45001_details_legal_entity" varchar,
  	"iso45001_details_facility" varchar,
  	"iso45001_details_issued" varchar,
  	"iso45001_details_valid_until" varchar,
  	"iso45001_details_scope_en" varchar,
  	"iso45001_details_scope_fr" varchar,
  	"iso45001_details_r2_appendices" varchar,
  	"iso45001_en_name" varchar,
  	"iso45001_en_short" varchar,
  	"iso45001_en_subtitle" varchar,
  	"iso45001_en_issuer" varchar,
  	"iso45001_en_summary" varchar,
  	"iso45001_en_relevance_title" varchar,
  	"iso45001_fr_name" varchar,
  	"iso45001_fr_short" varchar,
  	"iso45001_fr_subtitle" varchar,
  	"iso45001_fr_issuer" varchar,
  	"iso45001_fr_summary" varchar,
  	"iso45001_fr_relevance_title" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "cms_state" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seeded" jsonb,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "submissions_fields" ADD CONSTRAINT "submissions_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "submissions_attachments" ADD CONSTRAINT "submissions_attachments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs_en_secondary" ADD CONSTRAINT "faqs_en_secondary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs_fr_secondary" ADD CONSTRAINT "faqs_fr_secondary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs_related" ADD CONSTRAINT "faqs_related_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_en_keywords_secondary" ADD CONSTRAINT "guides_en_keywords_secondary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_fr_keywords_secondary" ADD CONSTRAINT "guides_fr_keywords_secondary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_related" ADD CONSTRAINT "guides_related_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_en_intro" ADD CONSTRAINT "services_en_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_en_audience" ADD CONSTRAINT "services_en_audience_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_en_equipment" ADD CONSTRAINT "services_en_equipment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_en_process" ADD CONSTRAINT "services_en_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_en_benefits" ADD CONSTRAINT "services_en_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_en_keywords_secondary" ADD CONSTRAINT "services_en_keywords_secondary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_fr_intro" ADD CONSTRAINT "services_fr_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_fr_audience" ADD CONSTRAINT "services_fr_audience_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_fr_equipment" ADD CONSTRAINT "services_fr_equipment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_fr_process" ADD CONSTRAINT "services_fr_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_fr_benefits" ADD CONSTRAINT "services_fr_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_fr_keywords_secondary" ADD CONSTRAINT "services_fr_keywords_secondary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "materials_en_intro" ADD CONSTRAINT "materials_en_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."materials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "materials_en_types" ADD CONSTRAINT "materials_en_types_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."materials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "materials_en_preparation" ADD CONSTRAINT "materials_en_preparation_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."materials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "materials_en_suppliers" ADD CONSTRAINT "materials_en_suppliers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."materials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "materials_en_keywords_secondary" ADD CONSTRAINT "materials_en_keywords_secondary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."materials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "materials_fr_intro" ADD CONSTRAINT "materials_fr_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."materials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "materials_fr_types" ADD CONSTRAINT "materials_fr_types_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."materials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "materials_fr_preparation" ADD CONSTRAINT "materials_fr_preparation_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."materials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "materials_fr_suppliers" ADD CONSTRAINT "materials_fr_suppliers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."materials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "materials_fr_keywords_secondary" ADD CONSTRAINT "materials_fr_keywords_secondary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."materials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_en_intro" ADD CONSTRAINT "industries_en_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_en_challenges" ADD CONSTRAINT "industries_en_challenges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_en_equipment" ADD CONSTRAINT "industries_en_equipment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_en_approach" ADD CONSTRAINT "industries_en_approach_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_en_keywords_secondary" ADD CONSTRAINT "industries_en_keywords_secondary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_fr_intro" ADD CONSTRAINT "industries_fr_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_fr_challenges" ADD CONSTRAINT "industries_fr_challenges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_fr_equipment" ADD CONSTRAINT "industries_fr_equipment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_fr_approach" ADD CONSTRAINT "industries_fr_approach_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_fr_keywords_secondary" ADD CONSTRAINT "industries_fr_keywords_secondary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cities_en_intro" ADD CONSTRAINT "cities_en_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cities_en_keywords_secondary" ADD CONSTRAINT "cities_en_keywords_secondary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cities_fr_intro" ADD CONSTRAINT "cities_fr_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cities_fr_keywords_secondary" ADD CONSTRAINT "cities_fr_keywords_secondary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regions_en_intro" ADD CONSTRAINT "regions_en_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regions_en_keywords_secondary" ADD CONSTRAINT "regions_en_keywords_secondary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regions_fr_intro" ADD CONSTRAINT "regions_fr_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regions_fr_keywords_secondary" ADD CONSTRAINT "regions_fr_keywords_secondary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_submissions_fk" FOREIGN KEY ("submissions_id") REFERENCES "public"."submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_materials_fk" FOREIGN KEY ("materials_id") REFERENCES "public"."materials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_cities_fk" FOREIGN KEY ("cities_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_regions_fk" FOREIGN KEY ("regions_id") REFERENCES "public"."regions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_en_why" ADD CONSTRAINT "home_en_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_fr_why" ADD CONSTRAINT "home_fr_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_en_activities" ADD CONSTRAINT "about_en_activities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_en_facility_body" ADD CONSTRAINT "about_en_facility_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_en_approach" ADD CONSTRAINT "about_en_approach_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_fr_activities" ADD CONSTRAINT "about_fr_activities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_fr_facility_body" ADD CONSTRAINT "about_fr_facility_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_fr_approach" ADD CONSTRAINT "about_fr_approach_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "collection_page_en_points" ADD CONSTRAINT "collection_page_en_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."collection_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "collection_page_en_next" ADD CONSTRAINT "collection_page_en_next_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."collection_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "collection_page_fr_points" ADD CONSTRAINT "collection_page_fr_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."collection_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "collection_page_fr_next" ADD CONSTRAINT "collection_page_fr_next_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."collection_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "community_en_story_body" ADD CONSTRAINT "community_en_story_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."community"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "community_en_recycling_body" ADD CONSTRAINT "community_en_recycling_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."community"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "community_fr_story_body" ADD CONSTRAINT "community_fr_story_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."community"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "community_fr_recycling_body" ADD CONSTRAINT "community_fr_recycling_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."community"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certificates_r2v3_en_body" ADD CONSTRAINT "certificates_r2v3_en_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certificates_r2v3_en_relevance" ADD CONSTRAINT "certificates_r2v3_en_relevance_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certificates_r2v3_fr_body" ADD CONSTRAINT "certificates_r2v3_fr_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certificates_r2v3_fr_relevance" ADD CONSTRAINT "certificates_r2v3_fr_relevance_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certificates_iso14001_en_body" ADD CONSTRAINT "certificates_iso14001_en_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certificates_iso14001_en_relevance" ADD CONSTRAINT "certificates_iso14001_en_relevance_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certificates_iso14001_fr_body" ADD CONSTRAINT "certificates_iso14001_fr_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certificates_iso14001_fr_relevance" ADD CONSTRAINT "certificates_iso14001_fr_relevance_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certificates_iso45001_en_body" ADD CONSTRAINT "certificates_iso45001_en_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certificates_iso45001_en_relevance" ADD CONSTRAINT "certificates_iso45001_en_relevance_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certificates_iso45001_fr_body" ADD CONSTRAINT "certificates_iso45001_fr_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certificates_iso45001_fr_relevance" ADD CONSTRAINT "certificates_iso45001_fr_relevance_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "submissions_fields_order_idx" ON "submissions_fields" USING btree ("_order");
  CREATE INDEX "submissions_fields_parent_id_idx" ON "submissions_fields" USING btree ("_parent_id");
  CREATE INDEX "submissions_attachments_order_idx" ON "submissions_attachments" USING btree ("_order");
  CREATE INDEX "submissions_attachments_parent_id_idx" ON "submissions_attachments" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "submissions_reference_idx" ON "submissions" USING btree ("reference");
  CREATE INDEX "submissions_updated_at_idx" ON "submissions" USING btree ("updated_at");
  CREATE INDEX "submissions_created_at_idx" ON "submissions" USING btree ("created_at");
  CREATE INDEX "faqs_en_secondary_order_idx" ON "faqs_en_secondary" USING btree ("_order");
  CREATE INDEX "faqs_en_secondary_parent_id_idx" ON "faqs_en_secondary" USING btree ("_parent_id");
  CREATE INDEX "faqs_fr_secondary_order_idx" ON "faqs_fr_secondary" USING btree ("_order");
  CREATE INDEX "faqs_fr_secondary_parent_id_idx" ON "faqs_fr_secondary" USING btree ("_parent_id");
  CREATE INDEX "faqs_related_order_idx" ON "faqs_related" USING btree ("_order");
  CREATE INDEX "faqs_related_parent_id_idx" ON "faqs_related" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "faqs_key_idx" ON "faqs" USING btree ("key");
  CREATE INDEX "faqs_updated_at_idx" ON "faqs" USING btree ("updated_at");
  CREATE INDEX "faqs_created_at_idx" ON "faqs" USING btree ("created_at");
  CREATE INDEX "guides_en_keywords_secondary_order_idx" ON "guides_en_keywords_secondary" USING btree ("_order");
  CREATE INDEX "guides_en_keywords_secondary_parent_id_idx" ON "guides_en_keywords_secondary" USING btree ("_parent_id");
  CREATE INDEX "guides_fr_keywords_secondary_order_idx" ON "guides_fr_keywords_secondary" USING btree ("_order");
  CREATE INDEX "guides_fr_keywords_secondary_parent_id_idx" ON "guides_fr_keywords_secondary" USING btree ("_parent_id");
  CREATE INDEX "guides_related_order_idx" ON "guides_related" USING btree ("_order");
  CREATE INDEX "guides_related_parent_id_idx" ON "guides_related" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "guides_slug_idx" ON "guides" USING btree ("slug");
  CREATE UNIQUE INDEX "guides_fr_slug_idx" ON "guides" USING btree ("fr_slug");
  CREATE INDEX "guides_updated_at_idx" ON "guides" USING btree ("updated_at");
  CREATE INDEX "guides_created_at_idx" ON "guides" USING btree ("created_at");
  CREATE INDEX "services_en_intro_order_idx" ON "services_en_intro" USING btree ("_order");
  CREATE INDEX "services_en_intro_parent_id_idx" ON "services_en_intro" USING btree ("_parent_id");
  CREATE INDEX "services_en_audience_order_idx" ON "services_en_audience" USING btree ("_order");
  CREATE INDEX "services_en_audience_parent_id_idx" ON "services_en_audience" USING btree ("_parent_id");
  CREATE INDEX "services_en_equipment_order_idx" ON "services_en_equipment" USING btree ("_order");
  CREATE INDEX "services_en_equipment_parent_id_idx" ON "services_en_equipment" USING btree ("_parent_id");
  CREATE INDEX "services_en_process_order_idx" ON "services_en_process" USING btree ("_order");
  CREATE INDEX "services_en_process_parent_id_idx" ON "services_en_process" USING btree ("_parent_id");
  CREATE INDEX "services_en_benefits_order_idx" ON "services_en_benefits" USING btree ("_order");
  CREATE INDEX "services_en_benefits_parent_id_idx" ON "services_en_benefits" USING btree ("_parent_id");
  CREATE INDEX "services_en_keywords_secondary_order_idx" ON "services_en_keywords_secondary" USING btree ("_order");
  CREATE INDEX "services_en_keywords_secondary_parent_id_idx" ON "services_en_keywords_secondary" USING btree ("_parent_id");
  CREATE INDEX "services_fr_intro_order_idx" ON "services_fr_intro" USING btree ("_order");
  CREATE INDEX "services_fr_intro_parent_id_idx" ON "services_fr_intro" USING btree ("_parent_id");
  CREATE INDEX "services_fr_audience_order_idx" ON "services_fr_audience" USING btree ("_order");
  CREATE INDEX "services_fr_audience_parent_id_idx" ON "services_fr_audience" USING btree ("_parent_id");
  CREATE INDEX "services_fr_equipment_order_idx" ON "services_fr_equipment" USING btree ("_order");
  CREATE INDEX "services_fr_equipment_parent_id_idx" ON "services_fr_equipment" USING btree ("_parent_id");
  CREATE INDEX "services_fr_process_order_idx" ON "services_fr_process" USING btree ("_order");
  CREATE INDEX "services_fr_process_parent_id_idx" ON "services_fr_process" USING btree ("_parent_id");
  CREATE INDEX "services_fr_benefits_order_idx" ON "services_fr_benefits" USING btree ("_order");
  CREATE INDEX "services_fr_benefits_parent_id_idx" ON "services_fr_benefits" USING btree ("_parent_id");
  CREATE INDEX "services_fr_keywords_secondary_order_idx" ON "services_fr_keywords_secondary" USING btree ("_order");
  CREATE INDEX "services_fr_keywords_secondary_parent_id_idx" ON "services_fr_keywords_secondary" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_slug_idx" ON "services" USING btree ("slug");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE INDEX "materials_en_intro_order_idx" ON "materials_en_intro" USING btree ("_order");
  CREATE INDEX "materials_en_intro_parent_id_idx" ON "materials_en_intro" USING btree ("_parent_id");
  CREATE INDEX "materials_en_types_order_idx" ON "materials_en_types" USING btree ("_order");
  CREATE INDEX "materials_en_types_parent_id_idx" ON "materials_en_types" USING btree ("_parent_id");
  CREATE INDEX "materials_en_preparation_order_idx" ON "materials_en_preparation" USING btree ("_order");
  CREATE INDEX "materials_en_preparation_parent_id_idx" ON "materials_en_preparation" USING btree ("_parent_id");
  CREATE INDEX "materials_en_suppliers_order_idx" ON "materials_en_suppliers" USING btree ("_order");
  CREATE INDEX "materials_en_suppliers_parent_id_idx" ON "materials_en_suppliers" USING btree ("_parent_id");
  CREATE INDEX "materials_en_keywords_secondary_order_idx" ON "materials_en_keywords_secondary" USING btree ("_order");
  CREATE INDEX "materials_en_keywords_secondary_parent_id_idx" ON "materials_en_keywords_secondary" USING btree ("_parent_id");
  CREATE INDEX "materials_fr_intro_order_idx" ON "materials_fr_intro" USING btree ("_order");
  CREATE INDEX "materials_fr_intro_parent_id_idx" ON "materials_fr_intro" USING btree ("_parent_id");
  CREATE INDEX "materials_fr_types_order_idx" ON "materials_fr_types" USING btree ("_order");
  CREATE INDEX "materials_fr_types_parent_id_idx" ON "materials_fr_types" USING btree ("_parent_id");
  CREATE INDEX "materials_fr_preparation_order_idx" ON "materials_fr_preparation" USING btree ("_order");
  CREATE INDEX "materials_fr_preparation_parent_id_idx" ON "materials_fr_preparation" USING btree ("_parent_id");
  CREATE INDEX "materials_fr_suppliers_order_idx" ON "materials_fr_suppliers" USING btree ("_order");
  CREATE INDEX "materials_fr_suppliers_parent_id_idx" ON "materials_fr_suppliers" USING btree ("_parent_id");
  CREATE INDEX "materials_fr_keywords_secondary_order_idx" ON "materials_fr_keywords_secondary" USING btree ("_order");
  CREATE INDEX "materials_fr_keywords_secondary_parent_id_idx" ON "materials_fr_keywords_secondary" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "materials_slug_idx" ON "materials" USING btree ("slug");
  CREATE INDEX "materials_updated_at_idx" ON "materials" USING btree ("updated_at");
  CREATE INDEX "materials_created_at_idx" ON "materials" USING btree ("created_at");
  CREATE INDEX "industries_en_intro_order_idx" ON "industries_en_intro" USING btree ("_order");
  CREATE INDEX "industries_en_intro_parent_id_idx" ON "industries_en_intro" USING btree ("_parent_id");
  CREATE INDEX "industries_en_challenges_order_idx" ON "industries_en_challenges" USING btree ("_order");
  CREATE INDEX "industries_en_challenges_parent_id_idx" ON "industries_en_challenges" USING btree ("_parent_id");
  CREATE INDEX "industries_en_equipment_order_idx" ON "industries_en_equipment" USING btree ("_order");
  CREATE INDEX "industries_en_equipment_parent_id_idx" ON "industries_en_equipment" USING btree ("_parent_id");
  CREATE INDEX "industries_en_approach_order_idx" ON "industries_en_approach" USING btree ("_order");
  CREATE INDEX "industries_en_approach_parent_id_idx" ON "industries_en_approach" USING btree ("_parent_id");
  CREATE INDEX "industries_en_keywords_secondary_order_idx" ON "industries_en_keywords_secondary" USING btree ("_order");
  CREATE INDEX "industries_en_keywords_secondary_parent_id_idx" ON "industries_en_keywords_secondary" USING btree ("_parent_id");
  CREATE INDEX "industries_fr_intro_order_idx" ON "industries_fr_intro" USING btree ("_order");
  CREATE INDEX "industries_fr_intro_parent_id_idx" ON "industries_fr_intro" USING btree ("_parent_id");
  CREATE INDEX "industries_fr_challenges_order_idx" ON "industries_fr_challenges" USING btree ("_order");
  CREATE INDEX "industries_fr_challenges_parent_id_idx" ON "industries_fr_challenges" USING btree ("_parent_id");
  CREATE INDEX "industries_fr_equipment_order_idx" ON "industries_fr_equipment" USING btree ("_order");
  CREATE INDEX "industries_fr_equipment_parent_id_idx" ON "industries_fr_equipment" USING btree ("_parent_id");
  CREATE INDEX "industries_fr_approach_order_idx" ON "industries_fr_approach" USING btree ("_order");
  CREATE INDEX "industries_fr_approach_parent_id_idx" ON "industries_fr_approach" USING btree ("_parent_id");
  CREATE INDEX "industries_fr_keywords_secondary_order_idx" ON "industries_fr_keywords_secondary" USING btree ("_order");
  CREATE INDEX "industries_fr_keywords_secondary_parent_id_idx" ON "industries_fr_keywords_secondary" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "industries_slug_idx" ON "industries" USING btree ("slug");
  CREATE INDEX "industries_updated_at_idx" ON "industries" USING btree ("updated_at");
  CREATE INDEX "industries_created_at_idx" ON "industries" USING btree ("created_at");
  CREATE INDEX "cities_en_intro_order_idx" ON "cities_en_intro" USING btree ("_order");
  CREATE INDEX "cities_en_intro_parent_id_idx" ON "cities_en_intro" USING btree ("_parent_id");
  CREATE INDEX "cities_en_keywords_secondary_order_idx" ON "cities_en_keywords_secondary" USING btree ("_order");
  CREATE INDEX "cities_en_keywords_secondary_parent_id_idx" ON "cities_en_keywords_secondary" USING btree ("_parent_id");
  CREATE INDEX "cities_fr_intro_order_idx" ON "cities_fr_intro" USING btree ("_order");
  CREATE INDEX "cities_fr_intro_parent_id_idx" ON "cities_fr_intro" USING btree ("_parent_id");
  CREATE INDEX "cities_fr_keywords_secondary_order_idx" ON "cities_fr_keywords_secondary" USING btree ("_order");
  CREATE INDEX "cities_fr_keywords_secondary_parent_id_idx" ON "cities_fr_keywords_secondary" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cities_slug_idx" ON "cities" USING btree ("slug");
  CREATE INDEX "cities_updated_at_idx" ON "cities" USING btree ("updated_at");
  CREATE INDEX "cities_created_at_idx" ON "cities" USING btree ("created_at");
  CREATE INDEX "regions_en_intro_order_idx" ON "regions_en_intro" USING btree ("_order");
  CREATE INDEX "regions_en_intro_parent_id_idx" ON "regions_en_intro" USING btree ("_parent_id");
  CREATE INDEX "regions_en_keywords_secondary_order_idx" ON "regions_en_keywords_secondary" USING btree ("_order");
  CREATE INDEX "regions_en_keywords_secondary_parent_id_idx" ON "regions_en_keywords_secondary" USING btree ("_parent_id");
  CREATE INDEX "regions_fr_intro_order_idx" ON "regions_fr_intro" USING btree ("_order");
  CREATE INDEX "regions_fr_intro_parent_id_idx" ON "regions_fr_intro" USING btree ("_parent_id");
  CREATE INDEX "regions_fr_keywords_secondary_order_idx" ON "regions_fr_keywords_secondary" USING btree ("_order");
  CREATE INDEX "regions_fr_keywords_secondary_parent_id_idx" ON "regions_fr_keywords_secondary" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "regions_slug_idx" ON "regions" USING btree ("slug");
  CREATE INDEX "regions_updated_at_idx" ON "regions" USING btree ("updated_at");
  CREATE INDEX "regions_created_at_idx" ON "regions" USING btree ("created_at");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("submissions_id");
  CREATE INDEX "payload_locked_documents_rels_faqs_id_idx" ON "payload_locked_documents_rels" USING btree ("faqs_id");
  CREATE INDEX "payload_locked_documents_rels_guides_id_idx" ON "payload_locked_documents_rels" USING btree ("guides_id");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_materials_id_idx" ON "payload_locked_documents_rels" USING btree ("materials_id");
  CREATE INDEX "payload_locked_documents_rels_industries_id_idx" ON "payload_locked_documents_rels" USING btree ("industries_id");
  CREATE INDEX "payload_locked_documents_rels_cities_id_idx" ON "payload_locked_documents_rels" USING btree ("cities_id");
  CREATE INDEX "payload_locked_documents_rels_regions_id_idx" ON "payload_locked_documents_rels" USING btree ("regions_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "home_en_why_order_idx" ON "home_en_why" USING btree ("_order");
  CREATE INDEX "home_en_why_parent_id_idx" ON "home_en_why" USING btree ("_parent_id");
  CREATE INDEX "home_fr_why_order_idx" ON "home_fr_why" USING btree ("_order");
  CREATE INDEX "home_fr_why_parent_id_idx" ON "home_fr_why" USING btree ("_parent_id");
  CREATE INDEX "about_en_activities_order_idx" ON "about_en_activities" USING btree ("_order");
  CREATE INDEX "about_en_activities_parent_id_idx" ON "about_en_activities" USING btree ("_parent_id");
  CREATE INDEX "about_en_facility_body_order_idx" ON "about_en_facility_body" USING btree ("_order");
  CREATE INDEX "about_en_facility_body_parent_id_idx" ON "about_en_facility_body" USING btree ("_parent_id");
  CREATE INDEX "about_en_approach_order_idx" ON "about_en_approach" USING btree ("_order");
  CREATE INDEX "about_en_approach_parent_id_idx" ON "about_en_approach" USING btree ("_parent_id");
  CREATE INDEX "about_fr_activities_order_idx" ON "about_fr_activities" USING btree ("_order");
  CREATE INDEX "about_fr_activities_parent_id_idx" ON "about_fr_activities" USING btree ("_parent_id");
  CREATE INDEX "about_fr_facility_body_order_idx" ON "about_fr_facility_body" USING btree ("_order");
  CREATE INDEX "about_fr_facility_body_parent_id_idx" ON "about_fr_facility_body" USING btree ("_parent_id");
  CREATE INDEX "about_fr_approach_order_idx" ON "about_fr_approach" USING btree ("_order");
  CREATE INDEX "about_fr_approach_parent_id_idx" ON "about_fr_approach" USING btree ("_parent_id");
  CREATE INDEX "collection_page_en_points_order_idx" ON "collection_page_en_points" USING btree ("_order");
  CREATE INDEX "collection_page_en_points_parent_id_idx" ON "collection_page_en_points" USING btree ("_parent_id");
  CREATE INDEX "collection_page_en_next_order_idx" ON "collection_page_en_next" USING btree ("_order");
  CREATE INDEX "collection_page_en_next_parent_id_idx" ON "collection_page_en_next" USING btree ("_parent_id");
  CREATE INDEX "collection_page_fr_points_order_idx" ON "collection_page_fr_points" USING btree ("_order");
  CREATE INDEX "collection_page_fr_points_parent_id_idx" ON "collection_page_fr_points" USING btree ("_parent_id");
  CREATE INDEX "collection_page_fr_next_order_idx" ON "collection_page_fr_next" USING btree ("_order");
  CREATE INDEX "collection_page_fr_next_parent_id_idx" ON "collection_page_fr_next" USING btree ("_parent_id");
  CREATE INDEX "community_en_story_body_order_idx" ON "community_en_story_body" USING btree ("_order");
  CREATE INDEX "community_en_story_body_parent_id_idx" ON "community_en_story_body" USING btree ("_parent_id");
  CREATE INDEX "community_en_recycling_body_order_idx" ON "community_en_recycling_body" USING btree ("_order");
  CREATE INDEX "community_en_recycling_body_parent_id_idx" ON "community_en_recycling_body" USING btree ("_parent_id");
  CREATE INDEX "community_fr_story_body_order_idx" ON "community_fr_story_body" USING btree ("_order");
  CREATE INDEX "community_fr_story_body_parent_id_idx" ON "community_fr_story_body" USING btree ("_parent_id");
  CREATE INDEX "community_fr_recycling_body_order_idx" ON "community_fr_recycling_body" USING btree ("_order");
  CREATE INDEX "community_fr_recycling_body_parent_id_idx" ON "community_fr_recycling_body" USING btree ("_parent_id");
  CREATE INDEX "certificates_r2v3_en_body_order_idx" ON "certificates_r2v3_en_body" USING btree ("_order");
  CREATE INDEX "certificates_r2v3_en_body_parent_id_idx" ON "certificates_r2v3_en_body" USING btree ("_parent_id");
  CREATE INDEX "certificates_r2v3_en_relevance_order_idx" ON "certificates_r2v3_en_relevance" USING btree ("_order");
  CREATE INDEX "certificates_r2v3_en_relevance_parent_id_idx" ON "certificates_r2v3_en_relevance" USING btree ("_parent_id");
  CREATE INDEX "certificates_r2v3_fr_body_order_idx" ON "certificates_r2v3_fr_body" USING btree ("_order");
  CREATE INDEX "certificates_r2v3_fr_body_parent_id_idx" ON "certificates_r2v3_fr_body" USING btree ("_parent_id");
  CREATE INDEX "certificates_r2v3_fr_relevance_order_idx" ON "certificates_r2v3_fr_relevance" USING btree ("_order");
  CREATE INDEX "certificates_r2v3_fr_relevance_parent_id_idx" ON "certificates_r2v3_fr_relevance" USING btree ("_parent_id");
  CREATE INDEX "certificates_iso14001_en_body_order_idx" ON "certificates_iso14001_en_body" USING btree ("_order");
  CREATE INDEX "certificates_iso14001_en_body_parent_id_idx" ON "certificates_iso14001_en_body" USING btree ("_parent_id");
  CREATE INDEX "certificates_iso14001_en_relevance_order_idx" ON "certificates_iso14001_en_relevance" USING btree ("_order");
  CREATE INDEX "certificates_iso14001_en_relevance_parent_id_idx" ON "certificates_iso14001_en_relevance" USING btree ("_parent_id");
  CREATE INDEX "certificates_iso14001_fr_body_order_idx" ON "certificates_iso14001_fr_body" USING btree ("_order");
  CREATE INDEX "certificates_iso14001_fr_body_parent_id_idx" ON "certificates_iso14001_fr_body" USING btree ("_parent_id");
  CREATE INDEX "certificates_iso14001_fr_relevance_order_idx" ON "certificates_iso14001_fr_relevance" USING btree ("_order");
  CREATE INDEX "certificates_iso14001_fr_relevance_parent_id_idx" ON "certificates_iso14001_fr_relevance" USING btree ("_parent_id");
  CREATE INDEX "certificates_iso45001_en_body_order_idx" ON "certificates_iso45001_en_body" USING btree ("_order");
  CREATE INDEX "certificates_iso45001_en_body_parent_id_idx" ON "certificates_iso45001_en_body" USING btree ("_parent_id");
  CREATE INDEX "certificates_iso45001_en_relevance_order_idx" ON "certificates_iso45001_en_relevance" USING btree ("_order");
  CREATE INDEX "certificates_iso45001_en_relevance_parent_id_idx" ON "certificates_iso45001_en_relevance" USING btree ("_parent_id");
  CREATE INDEX "certificates_iso45001_fr_body_order_idx" ON "certificates_iso45001_fr_body" USING btree ("_order");
  CREATE INDEX "certificates_iso45001_fr_body_parent_id_idx" ON "certificates_iso45001_fr_body" USING btree ("_parent_id");
  CREATE INDEX "certificates_iso45001_fr_relevance_order_idx" ON "certificates_iso45001_fr_relevance" USING btree ("_order");
  CREATE INDEX "certificates_iso45001_fr_relevance_parent_id_idx" ON "certificates_iso45001_fr_relevance" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "submissions_fields" CASCADE;
  DROP TABLE "submissions_attachments" CASCADE;
  DROP TABLE "submissions" CASCADE;
  DROP TABLE "faqs_en_secondary" CASCADE;
  DROP TABLE "faqs_fr_secondary" CASCADE;
  DROP TABLE "faqs_related" CASCADE;
  DROP TABLE "faqs" CASCADE;
  DROP TABLE "guides_en_keywords_secondary" CASCADE;
  DROP TABLE "guides_fr_keywords_secondary" CASCADE;
  DROP TABLE "guides_related" CASCADE;
  DROP TABLE "guides" CASCADE;
  DROP TABLE "services_en_intro" CASCADE;
  DROP TABLE "services_en_audience" CASCADE;
  DROP TABLE "services_en_equipment" CASCADE;
  DROP TABLE "services_en_process" CASCADE;
  DROP TABLE "services_en_benefits" CASCADE;
  DROP TABLE "services_en_keywords_secondary" CASCADE;
  DROP TABLE "services_fr_intro" CASCADE;
  DROP TABLE "services_fr_audience" CASCADE;
  DROP TABLE "services_fr_equipment" CASCADE;
  DROP TABLE "services_fr_process" CASCADE;
  DROP TABLE "services_fr_benefits" CASCADE;
  DROP TABLE "services_fr_keywords_secondary" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "materials_en_intro" CASCADE;
  DROP TABLE "materials_en_types" CASCADE;
  DROP TABLE "materials_en_preparation" CASCADE;
  DROP TABLE "materials_en_suppliers" CASCADE;
  DROP TABLE "materials_en_keywords_secondary" CASCADE;
  DROP TABLE "materials_fr_intro" CASCADE;
  DROP TABLE "materials_fr_types" CASCADE;
  DROP TABLE "materials_fr_preparation" CASCADE;
  DROP TABLE "materials_fr_suppliers" CASCADE;
  DROP TABLE "materials_fr_keywords_secondary" CASCADE;
  DROP TABLE "materials" CASCADE;
  DROP TABLE "industries_en_intro" CASCADE;
  DROP TABLE "industries_en_challenges" CASCADE;
  DROP TABLE "industries_en_equipment" CASCADE;
  DROP TABLE "industries_en_approach" CASCADE;
  DROP TABLE "industries_en_keywords_secondary" CASCADE;
  DROP TABLE "industries_fr_intro" CASCADE;
  DROP TABLE "industries_fr_challenges" CASCADE;
  DROP TABLE "industries_fr_equipment" CASCADE;
  DROP TABLE "industries_fr_approach" CASCADE;
  DROP TABLE "industries_fr_keywords_secondary" CASCADE;
  DROP TABLE "industries" CASCADE;
  DROP TABLE "cities_en_intro" CASCADE;
  DROP TABLE "cities_en_keywords_secondary" CASCADE;
  DROP TABLE "cities_fr_intro" CASCADE;
  DROP TABLE "cities_fr_keywords_secondary" CASCADE;
  DROP TABLE "cities" CASCADE;
  DROP TABLE "regions_en_intro" CASCADE;
  DROP TABLE "regions_en_keywords_secondary" CASCADE;
  DROP TABLE "regions_fr_intro" CASCADE;
  DROP TABLE "regions_fr_keywords_secondary" CASCADE;
  DROP TABLE "regions" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "home_en_why" CASCADE;
  DROP TABLE "home_fr_why" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TABLE "about_en_activities" CASCADE;
  DROP TABLE "about_en_facility_body" CASCADE;
  DROP TABLE "about_en_approach" CASCADE;
  DROP TABLE "about_fr_activities" CASCADE;
  DROP TABLE "about_fr_facility_body" CASCADE;
  DROP TABLE "about_fr_approach" CASCADE;
  DROP TABLE "about" CASCADE;
  DROP TABLE "contact" CASCADE;
  DROP TABLE "collection_page_en_points" CASCADE;
  DROP TABLE "collection_page_en_next" CASCADE;
  DROP TABLE "collection_page_fr_points" CASCADE;
  DROP TABLE "collection_page_fr_next" CASCADE;
  DROP TABLE "collection_page" CASCADE;
  DROP TABLE "community_en_story_body" CASCADE;
  DROP TABLE "community_en_recycling_body" CASCADE;
  DROP TABLE "community_fr_story_body" CASCADE;
  DROP TABLE "community_fr_recycling_body" CASCADE;
  DROP TABLE "community" CASCADE;
  DROP TABLE "certifications_page" CASCADE;
  DROP TABLE "certifications_section" CASCADE;
  DROP TABLE "certificates_r2v3_en_body" CASCADE;
  DROP TABLE "certificates_r2v3_en_relevance" CASCADE;
  DROP TABLE "certificates_r2v3_fr_body" CASCADE;
  DROP TABLE "certificates_r2v3_fr_relevance" CASCADE;
  DROP TABLE "certificates_iso14001_en_body" CASCADE;
  DROP TABLE "certificates_iso14001_en_relevance" CASCADE;
  DROP TABLE "certificates_iso14001_fr_body" CASCADE;
  DROP TABLE "certificates_iso14001_fr_relevance" CASCADE;
  DROP TABLE "certificates_iso45001_en_body" CASCADE;
  DROP TABLE "certificates_iso45001_en_relevance" CASCADE;
  DROP TABLE "certificates_iso45001_fr_body" CASCADE;
  DROP TABLE "certificates_iso45001_fr_relevance" CASCADE;
  DROP TABLE "certificates" CASCADE;
  DROP TABLE "cms_state" CASCADE;
  DROP TYPE "public"."enum_submissions_form";
  DROP TYPE "public"."enum_submissions_status";
  DROP TYPE "public"."enum_submissions_locale";
  DROP TYPE "public"."enum_submissions_email_status";
  DROP TYPE "public"."enum_faqs_placement";
  DROP TYPE "public"."enum_faqs_category";
  DROP TYPE "public"."enum_faqs_status";
  DROP TYPE "public"."enum_faqs_verification";
  DROP TYPE "public"."enum_faqs_intent";
  DROP TYPE "public"."enum_guides_status";
  DROP TYPE "public"."enum_guides_verification";
  DROP TYPE "public"."enum_guides_category";
  DROP TYPE "public"."enum_guides_en_keywords_intent";
  DROP TYPE "public"."enum_guides_fr_keywords_intent";
  DROP TYPE "public"."enum_services_en_keywords_intent";
  DROP TYPE "public"."enum_services_fr_keywords_intent";
  DROP TYPE "public"."enum_materials_en_keywords_intent";
  DROP TYPE "public"."enum_materials_fr_keywords_intent";
  DROP TYPE "public"."enum_industries_en_keywords_intent";
  DROP TYPE "public"."enum_industries_fr_keywords_intent";
  DROP TYPE "public"."enum_cities_en_keywords_intent";
  DROP TYPE "public"."enum_cities_fr_keywords_intent";
  DROP TYPE "public"."enum_regions_en_keywords_intent";
  DROP TYPE "public"."enum_regions_fr_keywords_intent";`)
}
