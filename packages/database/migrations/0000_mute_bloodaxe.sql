CREATE TABLE `categories` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`slug` text NOT NULL,
	`type` text NOT NULL,
	`description` text,
	`display_order` integer DEFAULT 0 NOT NULL,
	`created_at` text DEFAULT (datetime('now')) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `categories_slug_unique` ON `categories` (`slug`);--> statement-breakpoint
CREATE TABLE `clothing_products` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`slug` text NOT NULL,
	`status` text DEFAULT 'draft' NOT NULL,
	`name` text NOT NULL,
	`description` text DEFAULT '' NOT NULL,
	`category_id` integer,
	`collection_label` text DEFAULT '' NOT NULL,
	`fabric` text DEFAULT '' NOT NULL,
	`origin` text DEFAULT '' NOT NULL,
	`colours` text DEFAULT '[]' NOT NULL,
	`hero_image` text,
	`main_image` text,
	`photo_gallery` text DEFAULT '[]' NOT NULL,
	`material_gallery` text DEFAULT '[]' NOT NULL,
	`specs` text DEFAULT '[]' NOT NULL,
	`editorial_image` text,
	`editorial_heading` text DEFAULT '' NOT NULL,
	`editorial_body` text DEFAULT '' NOT NULL,
	`editorial_link` text DEFAULT '' NOT NULL,
	`craft_image` text,
	`craft_label` text DEFAULT '' NOT NULL,
	`craft_heading` text DEFAULT '' NOT NULL,
	`craft_body` text DEFAULT '' NOT NULL,
	`craft_cta` text DEFAULT '' NOT NULL,
	`related_ids` text DEFAULT '[]' NOT NULL,
	`created_at` text DEFAULT (datetime('now')) NOT NULL,
	`updated_at` text DEFAULT (datetime('now')) NOT NULL,
	FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `clothing_products_slug_unique` ON `clothing_products` (`slug`);--> statement-breakpoint
CREATE TABLE `furniture_products` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`slug` text NOT NULL,
	`status` text DEFAULT 'draft' NOT NULL,
	`name` text NOT NULL,
	`description` text DEFAULT '' NOT NULL,
	`category_id` integer,
	`collection_label` text DEFAULT '' NOT NULL,
	`material` text DEFAULT '' NOT NULL,
	`dimensions` text DEFAULT '' NOT NULL,
	`weight` text DEFAULT '' NOT NULL,
	`finish` text DEFAULT '' NOT NULL,
	`hero_image` text,
	`main_image` text,
	`photo_gallery` text DEFAULT '[]' NOT NULL,
	`material_gallery` text DEFAULT '[]' NOT NULL,
	`specs` text DEFAULT '[]' NOT NULL,
	`editorial_image` text,
	`editorial_heading` text DEFAULT '' NOT NULL,
	`editorial_body` text DEFAULT '' NOT NULL,
	`editorial_link` text DEFAULT '' NOT NULL,
	`craft_image` text,
	`craft_label` text DEFAULT '' NOT NULL,
	`craft_heading` text DEFAULT '' NOT NULL,
	`craft_body` text DEFAULT '' NOT NULL,
	`craft_cta` text DEFAULT '' NOT NULL,
	`related_ids` text DEFAULT '[]' NOT NULL,
	`created_at` text DEFAULT (datetime('now')) NOT NULL,
	`updated_at` text DEFAULT (datetime('now')) NOT NULL,
	FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `furniture_products_slug_unique` ON `furniture_products` (`slug`);--> statement-breakpoint
CREATE TABLE `media` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`filename` text NOT NULL,
	`b2_key` text NOT NULL,
	`b2_url` text NOT NULL,
	`size` integer NOT NULL,
	`mime_type` text NOT NULL,
	`uploaded_at` text DEFAULT (datetime('now')) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `media_b2_key_unique` ON `media` (`b2_key`);--> statement-breakpoint
CREATE TABLE `admin_users` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`email` text NOT NULL,
	`password_hash` text NOT NULL,
	`created_at` text DEFAULT (datetime('now')) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `admin_users_email_unique` ON `admin_users` (`email`);