CREATE TABLE "bookings" (
	"id" text PRIMARY KEY,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"phone" text NOT NULL,
	"room_type" text DEFAULT 'pool-villa' NOT NULL,
	"arrival_date" text NOT NULL,
	"departure_date" text NOT NULL,
	"guests" text DEFAULT '2' NOT NULL,
	"message" text DEFAULT '' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "subscribers" (
	"id" serial PRIMARY KEY,
	"email" text NOT NULL UNIQUE,
	"subscribed_at" timestamp DEFAULT now() NOT NULL
);
