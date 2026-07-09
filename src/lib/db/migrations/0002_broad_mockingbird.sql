CREATE TABLE "carton_sizes" (
	"id" serial PRIMARY KEY NOT NULL,
	"capacity_kg" integer NOT NULL,
	"price_cents" integer NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "delivery_settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"hub_fee_cents" integer DEFAULT 0 NOT NULL,
	"home_fee_cents" integer DEFAULT 0 NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payment_accounts" (
	"id" serial PRIMARY KEY NOT NULL,
	"method" text NOT NULL,
	"receive_number" text,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "payment_accounts_method_unique" UNIQUE("method")
);
--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "delivery_method" text DEFAULT 'home' NOT NULL;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "packaging_fee_cents" integer DEFAULT 0 NOT NULL;