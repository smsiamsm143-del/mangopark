ALTER TABLE "products" ADD COLUMN "delivery_fee" text DEFAULT 'paid' NOT NULL;--> statement-breakpoint
ALTER TABLE "products" ADD COLUMN "packaging_fee" text DEFAULT 'paid' NOT NULL;--> statement-breakpoint
ALTER TABLE "products" ADD COLUMN "min_order_qty" integer DEFAULT 1 NOT NULL;--> statement-breakpoint
ALTER TABLE "products" ADD COLUMN "quality" text DEFAULT 'standard' NOT NULL;--> statement-breakpoint
ALTER TABLE "products" ADD COLUMN "gallery_image_urls" jsonb DEFAULT '[]'::jsonb NOT NULL;