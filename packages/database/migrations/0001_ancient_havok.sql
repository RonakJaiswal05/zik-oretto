CREATE TABLE `nav_menus` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`menu` text NOT NULL,
	`sections` text DEFAULT '[]' NOT NULL,
	`featured_image` text,
	`featured_tag` text,
	`featured_title` text,
	`featured_href` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `nav_menus_menu_unique` ON `nav_menus` (`menu`);--> statement-breakpoint
CREATE TABLE `collection_panels` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`type` text NOT NULL,
	`image` text,
	`heading_main` text,
	`heading_italic` text,
	`button_label` text,
	`href` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `collection_panels_type_unique` ON `collection_panels` (`type`);--> statement-breakpoint
CREATE TABLE `editorial_cards` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`type` text NOT NULL,
	`image` text,
	`heading_plain` text,
	`heading_italic` text,
	`body` text,
	`cta` text,
	`href` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `editorial_cards_type_unique` ON `editorial_cards` (`type`);--> statement-breakpoint
CREATE TABLE `homepage_hero` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`slides` text DEFAULT '[]' NOT NULL,
	`label` text,
	`heading_main` text,
	`heading_italic` text,
	`cta_text` text,
	`cta_href` text
);
--> statement-breakpoint
CREATE TABLE `experience_page` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`heading_main` text DEFAULT 'Design felt, ',
	`heading_italic` text DEFAULT 'not just seen.',
	`description` text DEFAULT 'Step inside the world of Oretto. Every space, session, and material is an invitation to feel what good design actually means.'
);
--> statement-breakpoint
CREATE TABLE `experiences` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`slug` text NOT NULL,
	`title` text NOT NULL,
	`category` text DEFAULT '' NOT NULL,
	`subtitle` text DEFAULT '',
	`image` text DEFAULT '',
	`hotspots` text DEFAULT '[]' NOT NULL,
	`display_order` integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `experiences_slug_unique` ON `experiences` (`slug`);--> statement-breakpoint
ALTER TABLE `clothing_products` ADD `hero_video` text;--> statement-breakpoint
ALTER TABLE `furniture_products` ADD `hero_video` text;