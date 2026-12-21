CREATE TABLE "categories" (
	"id" text PRIMARY KEY,
	"name" text NOT NULL UNIQUE,
	"description" text
);
--> statement-breakpoint
CREATE TABLE "patterns" (
	"id" text PRIMARY KEY,
	"name" text NOT NULL,
	"craft_type" text NOT NULL,
	"category" text NOT NULL,
	"difficulty" text NOT NULL,
	"yarn_type" text NOT NULL,
	"tools" text[] DEFAULT '{}'::text[] NOT NULL,
	"estimated_hours" double precision NOT NULL,
	"description" text,
	"image" text,
	"tool_size" double precision,
	"yarn_quantity" double precision NOT NULL
);
--> statement-breakpoint
CREATE TABLE "yarns" (
	"id" text PRIMARY KEY,
	"name" text NOT NULL UNIQUE,
	"material" text,
	"description" text,
	"price_per_50g" double precision NOT NULL
);
